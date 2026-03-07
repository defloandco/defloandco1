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

from django.core.files.base import ContentFile
from django.core.management.base import BaseCommand

from projects.models import ProjectAsset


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


def _filename_for_asset(project_asset: ProjectAsset, source_url: str, content_type: str | None) -> str:
    project_slug = _safe_slug(project_asset.project.slug, f"project-{project_asset.project_id}")
    basename = posixpath.basename(urllib.parse.urlparse(source_url).path) or f"asset-{project_asset.id}"
    stem = _safe_slug(os.path.splitext(basename)[0], f"asset-{project_asset.id}")
    ext = _infer_extension(source_url, content_type)
    return f"{project_slug}-{project_asset.id}-{stem}{ext}"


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

    # curl output stream does not give content-type in this mode.
    return completed.stdout, None


class Command(BaseCommand):
    help = (
        "Download external project-asset URLs into local media storage, attach to file field, "
        "and optionally clear src to remove hotlink dependencies."
    )

    def add_arguments(self, parser):
        parser.add_argument(
            "--overwrite",
            action="store_true",
            help="Re-download even when file already exists.",
        )
        parser.add_argument(
            "--keep-src",
            action="store_true",
            help="Keep original src URL after successful localization (default clears src).",
        )
        parser.add_argument(
            "--timeout",
            type=int,
            default=20,
            help="HTTP timeout seconds (default: 20).",
        )
        parser.add_argument(
            "--limit",
            type=int,
            default=0,
            help="Maximum number of images to process (0 = all).",
        )
        parser.add_argument(
            "--dry-run",
            action="store_true",
            help="Show what would be downloaded without writing files or DB updates.",
        )

    def handle(self, *args, **options):
        overwrite: bool = options["overwrite"]
        keep_src: bool = options["keep_src"]
        timeout: int = options["timeout"]
        limit: int = options["limit"]
        dry_run: bool = options["dry_run"]

        queryset = ProjectAsset.objects.select_related("project", "asset").order_by("project_id", "sort_order", "id")

        processed = 0
        downloaded = 0
        skipped = 0
        failed = 0

        for project_asset in queryset:
            if limit and processed >= limit:
                break

            processed += 1

            if not project_asset.asset_id:
                skipped += 1
                self.stdout.write(f"[skip:{project_asset.id}] no linked asset")
                continue

            if project_asset.asset.asset_type != "image":
                skipped += 1
                self.stdout.write(f"[skip:{project_asset.id}] non-image asset")
                continue

            if not project_asset.asset.src:
                skipped += 1
                self.stdout.write(f"[skip:{project_asset.id}] no src URL")
                continue

            if project_asset.asset.file and not overwrite:
                skipped += 1
                self.stdout.write(f"[skip:{project_asset.id}] already has file")
                continue

            source_url = project_asset.asset.src
            self.stdout.write(f"[fetch:{project_asset.id}] {source_url}")

            if dry_run:
                downloaded += 1
                continue

            content = b""
            content_type: Optional[str] = None
            selected_url: Optional[str] = None
            last_error: Optional[str] = None

            for candidate_url in _candidate_urls(source_url):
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
                        content_type = response.headers.get("Content-Type")
                        selected_url = candidate_url
                        time.sleep(1)
                        break
                except (urllib.error.URLError, ValueError, TimeoutError) as exc:
                    if isinstance(exc, urllib.error.HTTPError) and exc.code in {400, 403, 404}:
                        try:
                            content, content_type = _download_with_curl(candidate_url, timeout)
                            selected_url = candidate_url
                            time.sleep(1)
                            break
                        except Exception as curl_exc:
                            last_error = f"urllib {exc.code}; curl fallback failed: {curl_exc}"
                            continue
                    last_error = str(exc)
                    continue

            if selected_url is None:
                failed += 1
                self.stdout.write(self.style.ERROR(f"[fail:{project_asset.id}] {last_error or 'download failed'}"))
                continue

            if not content:
                failed += 1
                self.stdout.write(self.style.ERROR(f"[fail:{project_asset.id}] empty response body"))
                continue

            filename = _filename_for_asset(project_asset, selected_url, content_type)
            project_asset.asset.file.save(filename, ContentFile(content), save=False)
            if not keep_src:
                project_asset.asset.src = ""
            try:
                project_asset.asset.save(update_fields=["file", "src"] if not keep_src else ["file"])
            except Exception as exc:  # pragma: no cover - defensive guard for long-running import
                failed += 1
                self.stdout.write(self.style.ERROR(f"[fail:{project_asset.id}] save error: {exc}"))
                continue

            downloaded += 1
            self.stdout.write(self.style.SUCCESS(f"[ok:{project_asset.id}] saved -> {project_asset.asset.file.name}"))

        self.stdout.write("")
        self.stdout.write(
            self.style.SUCCESS(
                f"Done. processed={processed} downloaded={downloaded} skipped={skipped} failed={failed}"
            )
        )
