import json
from datetime import date
from pathlib import Path

from django.core.management.base import BaseCommand, CommandError
from django.db import transaction

from blog.models import BlogPost


class Command(BaseCommand):
    help = "Seed blog posts from backend/blog/seed_posts.json"

    def add_arguments(self, parser):
        parser.add_argument(
            "--file",
            default="",
            help="Path to seed JSON file (defaults to backend/blog/seed_posts.json)",
        )
        parser.add_argument(
            "--reset",
            action="store_true",
            help="Delete existing blog posts before seeding",
        )

    def handle(self, *args, **options):
        seed_file = self._resolve_seed_file(options.get("file") or "")
        if not seed_file.exists():
            raise CommandError(f"Seed file not found: {seed_file}")

        try:
            payload = json.loads(seed_file.read_text(encoding="utf-8"))
        except json.JSONDecodeError as exc:
            raise CommandError(f"Invalid JSON in {seed_file}: {exc}") from exc

        posts = payload.get("posts")
        if not isinstance(posts, list) or not posts:
            raise CommandError("Seed payload must include a non-empty 'posts' array")

        with transaction.atomic():
            if options.get("reset"):
                deleted_count, _ = BlogPost.objects.all().delete()
                self.stdout.write(self.style.WARNING(f"Deleted existing records: {deleted_count}"))

            for index, item in enumerate(posts):
                if not isinstance(item, dict):
                    continue

                slug = str(item.get("slug", "")).strip()
                title = str(item.get("title", slug)).strip()
                hero = item.get("hero") if isinstance(item.get("hero"), dict) else {}
                hero_src = str(hero.get("src", "")).strip()

                if not slug:
                    raise CommandError("Encountered a post without a slug")
                if not hero_src:
                    raise CommandError(f"Post '{slug}' is missing required hero.src")

                published_date = None
                published_date_iso = str(item.get("publishedDateIso", "")).strip()
                if published_date_iso:
                    try:
                        published_date = date.fromisoformat(published_date_iso)
                    except ValueError as exc:
                        raise CommandError(
                            f"Post '{slug}' has invalid publishedDateIso: {published_date_iso}"
                        ) from exc

                BlogPost.objects.update_or_create(
                    slug=slug,
                    defaults={
                        "title": title[:255],
                        "subtitle": str(item.get("subtitle", "")).strip()[:255],
                        "hero_src": hero_src,
                        "hero_alt": str(hero.get("alt", title)).strip()[:255],
                        "excerpt": str(item.get("excerpt", "")).strip(),
                        "content_sections": item.get("contentSections", []) if isinstance(item.get("contentSections"), list) else [],
                        "gallery": item.get("gallery", []) if isinstance(item.get("gallery"), list) else [],
                        "published_date": published_date,
                        "published_label": str(item.get("publishedDate", "")).strip()[:120],
                        "category": str(item.get("category", "")).strip()[:200],
                        "author": str(item.get("author", "DeFlo & Co")).strip()[:120],
                        "is_featured": bool(item.get("isFeatured", False)),
                        "is_published": True,
                        "display_order": int(item.get("displayOrder", index)),
                    },
                )

        self.stdout.write(self.style.SUCCESS(f"Seeded {len(posts)} blog posts from {seed_file}"))

    def _resolve_seed_file(self, file_option: str) -> Path:
        if file_option:
            return Path(file_option).expanduser().resolve()

        base_dir = Path(__file__).resolve().parents[2]
        return base_dir / "seed_posts.json"
