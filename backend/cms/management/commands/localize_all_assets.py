from __future__ import annotations

import mimetypes
import os
import posixpath
import re
import shutil
import subprocess
import time
import urllib.error
import urllib.parse
import urllib.request
from typing import Optional

from django.conf import settings
from django.core.files.base import ContentFile
from django.core.files.storage import default_storage
from django.core.management.base import BaseCommand

from blog.models import BlogPost
from projects.models import Project, ProjectAsset


def _safe_slug(value: str, fallback: str) -> str:
    slug = re.sub(r"[^a-zA-Z0-9_-]+", "-", value).strip("-").lower()
    return slug or fallback


def _infer_extension(url: str, content_type: str | None) -> str:
    parsed = urllib.parse.urlparse(url)
    path_ext = os.path.splitext(parsed.path)[1].lower()
    if path_ext in {".jpg", ".jpeg", ".png", ".webp", ".gif", ".avif"}:
        return ".jpg" if path_ext == ".jpeg" else path_ext
    if content_type:
        ext = mimetypes.guess_extension(content_type.split(";")[0].strip())
        if ext:
            return ".jpg" if ext == ".jpe" else ext
    return ".jpg"


def _candidate_urls(source_url: str) -> list[str]:
    candidates = [source_url]
    parsed = urllib.parse.urlparse(source_url)
    normalized_path = posixpath.normpath(parsed.path)
    normalized_url = urllib.parse.urlunparse(parsed._replace(path=normalized_path))
    if normalized_url not in candidates:
        candidates.append(normalized_url)

    marker_a = "/wp-content/themes/Deflo-Theme/../Projects-Deflo/images/"
    marker_b = "/wp-content/themes/Deflo-Theme/Projects-Deflo/images/"
    if marker_a in source_url or marker_b in source_url:
        basename = posixpath.basename(parsed.path)
        upload_guess = f"{parsed.scheme}://{parsed.netloc}/wp-content/uploads/2025/07/{basename}"
        if upload_guess not in candidates:
            candidates.append(upload_guess)
    return candidates


def _download_with_curl(source_url: str, timeout: int) -> tuple[bytes, str | None]:
    curl_path = shutil.which("curl")
    if not curl_path:
        raise RuntimeError("curl not available")
    cmd = [
        curl_path,
        "-fsSL",
        "--max-time",
        str(timeout),
        "-A",
        (
            "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) "
            "AppleWebKit/537.36 (KHTML, like Gecko) "
            "Chrome/124.0.0.0 Safari/537.36"
        ),
        "-e",
        "https://defloandco.com/",
        source_url,
    ]
    completed = subprocess.run(cmd, capture_output=True, check=False)
    if completed.returncode != 0:
        stderr = completed.stderr.decode(errors="replace").strip()
        raise RuntimeError(stderr or f"curl exit code {completed.returncode}")
    return completed.stdout, None


def _download_url(source_url: str, timeout: int) -> tuple[str, bytes, Optional[str]]:
    last_error: Optional[str] = None
    has_curl = shutil.which("curl") is not None
    for candidate_url in _candidate_urls(source_url):
        for attempt in range(4):
            # Prefer curl — urllib gets blocked by many WordPress security plugins.
            if has_curl:
                try:
                    content, content_type = _download_with_curl(candidate_url, timeout)
                    time.sleep(3)
                    return candidate_url, content, content_type
                except RuntimeError as exc:
                    err_str = str(exc)
                    if "429" in err_str and attempt < 3:
                        time.sleep(90)
                        continue
                    last_error = f"curl failed: {exc}"
                    break  # try next candidate URL
            else:
                request = urllib.request.Request(
                    candidate_url,
                    headers={
                        "User-Agent": (
                            "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) "
                            "AppleWebKit/537.36 (KHTML, like Gecko) "
                            "Chrome/124.0.0.0 Safari/537.36"
                        ),
                        "Referer": "https://defloandco.com/",
                    },
                )
                try:
                    with urllib.request.urlopen(request, timeout=timeout) as response:
                        content = response.read()
                        time.sleep(3)
                        return candidate_url, content, response.headers.get("Content-Type")
                except (urllib.error.URLError, ValueError, TimeoutError) as exc:
                    if isinstance(exc, urllib.error.HTTPError) and exc.code == 429 and attempt < 3:
                        retry_after = exc.headers.get("Retry-After") if hasattr(exc, "headers") else None
                        try:
                            wait_seconds = int(retry_after) if retry_after else 90
                        except ValueError:
                            wait_seconds = 90
                        time.sleep(max(wait_seconds, 5))
                        continue
                    last_error = str(exc)
                    break  # try next candidate URL
    raise RuntimeError(last_error or "download failed")


class Command(BaseCommand):
    help = (
        "Localize all external content assets into local media: project hero/project assets and "
        "blog hero/gallery/content-section src fields."
    )

    def add_arguments(self, parser):
        parser.add_argument("--timeout", type=int, default=20)
        parser.add_argument("--dry-run", action="store_true")
        parser.add_argument("--overwrite", action="store_true")

    def handle(self, *args, **options):
        timeout: int = options["timeout"]
        dry_run: bool = options["dry_run"]
        overwrite: bool = options["overwrite"]

        summary = {
            "project_hero_ok": 0,
            "project_hero_fail": 0,
            "project_asset_ok": 0,
            "project_asset_fail": 0,
            "blog_hero_ok": 0,
            "blog_hero_fail": 0,
            "blog_json_ok": 0,
            "blog_json_fail": 0,
            "skip": 0,
        }

        self._localize_project_heroes(timeout, dry_run, overwrite, summary)
        self._localize_project_assets(timeout, dry_run, overwrite, summary)
        self._localize_blog_heroes(timeout, dry_run, overwrite, summary)
        self._localize_blog_json(timeout, dry_run, overwrite, summary)

        self.stdout.write("")
        self.stdout.write(self.style.SUCCESS("Localization complete"))
        for key in sorted(summary):
            self.stdout.write(f"  {key}: {summary[key]}")

    def _localize_project_heroes(self, timeout: int, dry_run: bool, overwrite: bool, summary: dict):
        for project in Project.objects.order_by("id"):
            if not project.hero_src:
                summary["skip"] += 1
                continue
            if project.hero_file and not overwrite:
                summary["skip"] += 1
                continue
            self.stdout.write(f"[project-hero:{project.slug}] {project.hero_src}")
            try:
                selected_url, content, content_type = _download_url(project.hero_src, timeout)
            except Exception as exc:
                summary["project_hero_fail"] += 1
                self.stdout.write(self.style.ERROR(f"  fail: {exc}"))
                continue

            if dry_run:
                summary["project_hero_ok"] += 1
                continue

            ext = _infer_extension(selected_url, content_type)
            filename = f"{_safe_slug(project.slug, f'project-{project.id}')}-hero{ext}"
            project.hero_file.save(filename, ContentFile(content), save=False)
            project.hero_src = ""
            project.save(update_fields=["hero_file", "hero_src"])
            summary["project_hero_ok"] += 1
            self.stdout.write(self.style.SUCCESS(f"  ok -> {project.hero_file.name}"))

    def _localize_project_assets(self, timeout: int, dry_run: bool, overwrite: bool, summary: dict):
        for project_asset in ProjectAsset.objects.select_related("project", "asset").order_by("id"):
            if not project_asset.asset_id:
                summary["skip"] += 1
                continue

            asset = project_asset.asset
            if asset.asset_type != "image":
                summary["skip"] += 1
                continue
            if not asset.src:
                summary["skip"] += 1
                continue
            if asset.file and not overwrite:
                summary["skip"] += 1
                continue
            self.stdout.write(f"[project-asset:{project_asset.id}] {asset.src}")
            try:
                selected_url, content, content_type = _download_url(asset.src, timeout)
            except Exception as exc:
                summary["project_asset_fail"] += 1
                self.stdout.write(self.style.ERROR(f"  fail: {exc}"))
                continue

            if dry_run:
                summary["project_asset_ok"] += 1
                continue

            ext = _infer_extension(selected_url, content_type)
            project_slug = _safe_slug(project_asset.project.slug, f"project-{project_asset.project_id}")
            filename = f"{project_slug}-{project_asset.id}{ext}"
            asset.file.save(filename, ContentFile(content), save=False)
            asset.src = ""
            asset.save(update_fields=["file", "src"])
            summary["project_asset_ok"] += 1
            self.stdout.write(self.style.SUCCESS(f"  ok -> {asset.file.name}"))

    def _localize_blog_heroes(self, timeout: int, dry_run: bool, overwrite: bool, summary: dict):
        for post in BlogPost.objects.order_by("id"):
            if not post.hero_src:
                summary["skip"] += 1
                continue
            if post.hero_file and not overwrite:
                summary["skip"] += 1
                continue
            self.stdout.write(f"[blog-hero:{post.slug}] {post.hero_src}")
            try:
                selected_url, content, content_type = _download_url(post.hero_src, timeout)
            except Exception as exc:
                summary["blog_hero_fail"] += 1
                self.stdout.write(self.style.ERROR(f"  fail: {exc}"))
                continue

            if dry_run:
                summary["blog_hero_ok"] += 1
                continue

            ext = _infer_extension(selected_url, content_type)
            filename = f"{_safe_slug(post.slug, f'post-{post.id}')}-hero{ext}"
            post.hero_file.save(filename, ContentFile(content), save=False)
            post.hero_src = ""
            post.save(update_fields=["hero_file", "hero_src"])
            summary["blog_hero_ok"] += 1
            self.stdout.write(self.style.SUCCESS(f"  ok -> {post.hero_file.name}"))

    def _localize_blog_json(self, timeout: int, dry_run: bool, overwrite: bool, summary: dict):
        del overwrite  # JSON items are always rewritten when src is external.
        for post in BlogPost.objects.order_by("id"):
            counter = [0]
            updated_gallery, g_changed = self._rewrite_json_media(
                post.gallery, post, "gallery", timeout, dry_run, counter, summary
            )
            updated_sections, s_changed = self._rewrite_json_media(
                post.content_sections, post, "section", timeout, dry_run, counter, summary
            )

            if (g_changed or s_changed) and not dry_run:
                post.gallery = updated_gallery
                post.content_sections = updated_sections
                post.save(update_fields=["gallery", "content_sections"])

    def _rewrite_json_media(
        self,
        value,
        post: BlogPost,
        kind: str,
        timeout: int,
        dry_run: bool,
        counter: list[int],
        summary: dict,
    ):
        changed = False

        if isinstance(value, list):
            new_items = []
            for item in value:
                updated, item_changed = self._rewrite_json_media(
                    item, post, kind, timeout, dry_run, counter, summary
                )
                new_items.append(updated)
                changed = changed or item_changed
            return new_items, changed

        if isinstance(value, dict):
            new_value = {}
            for key, item in value.items():
                if key == "src" and isinstance(item, str) and item.startswith("http"):
                    counter[0] += 1
                    self.stdout.write(f"[blog-{kind}:{post.slug}:{counter[0]}] {item}")
                    try:
                        selected_url, content, content_type = _download_url(item, timeout)
                    except Exception as exc:
                        summary["blog_json_fail"] += 1
                        self.stdout.write(self.style.ERROR(f"  fail: {exc}"))
                        new_value[key] = item
                        continue

                    summary["blog_json_ok"] += 1
                    if dry_run:
                        new_value[key] = item
                        continue

                    ext = _infer_extension(selected_url, content_type)
                    path = default_storage.save(
                        f"blog/{kind}/{_safe_slug(post.slug, f'post-{post.id}')}-{counter[0]}{ext}",
                        ContentFile(content),
                    )
                    new_value[key] = settings.MEDIA_URL + path
                    changed = True
                    self.stdout.write(self.style.SUCCESS(f"  ok -> {path}"))
                else:
                    updated, item_changed = self._rewrite_json_media(
                        item, post, kind, timeout, dry_run, counter, summary
                    )
                    new_value[key] = updated
                    changed = changed or item_changed
            return new_value, changed

        return value, changed
