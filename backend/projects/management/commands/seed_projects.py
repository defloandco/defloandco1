import json
from pathlib import Path

from django.core.management.base import BaseCommand, CommandError
from django.db import transaction

from cms.models import Asset
from projects.models import Project, ProjectAsset


class Command(BaseCommand):
    help = "Seed Project and ProjectAsset records from seed_projects.json"

    def add_arguments(self, parser):
        parser.add_argument(
            "--file",
            default="",
            help="Path to seed JSON file (defaults to backend/projects/seed_projects.json)",
        )
        parser.add_argument(
            "--reset",
            action="store_true",
            help="Delete existing project records before importing",
        )

    def handle(self, *args, **options):
        seed_file = self._resolve_seed_file(options.get("file") or "")

        if not seed_file.exists():
            raise CommandError(f"Seed file not found: {seed_file}")

        try:
            payload = json.loads(seed_file.read_text(encoding="utf-8"))
        except json.JSONDecodeError as exc:
            raise CommandError(f"Invalid JSON in {seed_file}: {exc}") from exc

        if not isinstance(payload, dict) or not payload:
            raise CommandError("Seed payload must be a non-empty object keyed by slug")

        with transaction.atomic():
            if options.get("reset"):
                deleted_count, _ = Project.objects.all().delete()
                self.stdout.write(self.style.WARNING(f"Deleted existing records: {deleted_count}"))

            slug_to_record = {}
            slugs_in_order = list(payload.keys())

            for index, (slug, data) in enumerate(payload.items()):
                project = self._upsert_project(slug=slug, data=data, display_order=index)
                slug_to_record[slug] = project

                stale_asset_ids = list(
                    ProjectAsset.objects.filter(project=project).values_list("asset_id", flat=True)
                )
                ProjectAsset.objects.filter(project=project).delete()
                if stale_asset_ids:
                    Asset.objects.filter(id__in=stale_asset_ids, project_links__isnull=True).delete()
                gallery = data.get("gallery") or []
                project_assets = []
                for image_index, item in enumerate(gallery):
                    if not isinstance(item, dict) or not str(item.get("src", "")).strip():
                        continue
                    asset = Asset.objects.create(
                        asset_type=Asset.AssetType.IMAGE,
                        src=str(item.get("src", "")).strip(),
                        alt_text=str(item.get("alt", "")).strip(),
                        title=f"{project.title} gallery {image_index + 1}",
                        tags=f"project:{project.slug}",
                    )
                    project_assets.append(
                        ProjectAsset(
                            project=project,
                            asset=asset,
                            sort_order=image_index,
                            is_full_width=bool(item.get("isFullWidth", False)),
                        )
                    )

                ProjectAsset.objects.bulk_create(
                    [
                        project_asset
                        for project_asset in project_assets
                    ]
                )

            for slug, data in payload.items():
                project = slug_to_record[slug]
                previous_slug = str(data.get("previousSlug", "")).strip()
                next_slug = str(data.get("nextSlug", "")).strip()

                project.previous_project = slug_to_record.get(previous_slug)
                project.next_project = slug_to_record.get(next_slug)
                project.save(update_fields=["previous_project", "next_project", "updated_at"])

            self.stdout.write(
                self.style.SUCCESS(
                    f"Seeded {len(slugs_in_order)} projects from {seed_file}"
                )
            )

    def _resolve_seed_file(self, file_option: str) -> Path:
        if file_option:
            return Path(file_option).expanduser().resolve()

        base_dir = Path(__file__).resolve().parents[2]
        return base_dir / "seed_projects.json"

    def _upsert_project(self, slug: str, data: dict, display_order: int) -> Project:
        if not isinstance(data, dict):
            raise CommandError(f"Project payload for slug '{slug}' must be an object")

        hero = data.get("hero") if isinstance(data.get("hero"), dict) else {}
        overview_paragraphs = data.get("overviewParagraphs") if isinstance(data.get("overviewParagraphs"), list) else []

        details = data.get("details") if isinstance(data.get("details"), list) else []
        details_map: dict[str, str] = {}
        for item in details:
            if not isinstance(item, dict):
                continue
            label = str(item.get("label", "")).strip().lower()
            value = str(item.get("value", "")).strip()
            if label and value:
                details_map[label] = value

        defaults = {
            "title": str(data.get("title", slug)).strip()[:200],
            "subtitle": str(data.get("subtitle", "")).strip()[:200],
            "hero_src": str(hero.get("src", "")).strip(),
            "hero_alt": str(hero.get("alt", "")).strip()[:255],
            "overview_title": str(data.get("overviewTitle", "")).strip()[:200],
            "overview_paragraph_1": str(overview_paragraphs[0]).strip() if len(overview_paragraphs) > 0 else "",
            "overview_paragraph_2": str(overview_paragraphs[1]).strip() if len(overview_paragraphs) > 1 else "",
            "location": details_map.get("location", "")[:255],
            "project_type": details_map.get("project type", "")[:255],
            "built": (details_map.get("built") or details_map.get("completion", ""))[:255],
            "size": details_map.get("size", "")[:255],
            "philosophy_title": str(data.get("philosophyTitle", "")).strip()[:200],
            "philosophy_quote": str(data.get("philosophyQuote", "")).strip(),
            "philosophy_attribution": str(data.get("philosophyAttribution", "")).strip()[:200],
            "is_published": True,
            "display_order": display_order,
        }

        if not defaults["hero_src"]:
            raise CommandError(f"Project '{slug}' is missing required hero.src")

        project, _ = Project.objects.update_or_create(slug=slug, defaults=defaults)
        return project
