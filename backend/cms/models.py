"""CMS domain models for shared media assets."""

import re

from django.core.exceptions import ValidationError
from django.db import models


class Asset(models.Model):
    """Shared media record used by projects and CMS tooling."""

    class AssetType(models.TextChoices):
        """Normalized media categories used for filtering and validation."""

        IMAGE = "image", "Image"
        VIDEO = "video", "Video"
        DOCUMENT = "document", "Document"
        OTHER = "other", "Other"

    title = models.CharField(max_length=255, blank=True)
    asset_type = models.CharField(
        max_length=20,
        choices=AssetType.choices,
        default=AssetType.IMAGE,
    )
    src = models.URLField(max_length=1000, blank=True)
    file = models.FileField(upload_to="assets/", blank=True)
    alt_text = models.CharField(max_length=255, blank=True)
    caption = models.TextField(blank=True)
    tags = models.CharField(max_length=255, blank=True)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        """Default ordering for admin and API queries."""

        ordering = ["-updated_at", "-id"]

    def clean(self) -> None:
        """Require at least one media source before saving."""

        super().clean()
        if not self.file and not self.src:
            raise ValidationError("Provide either an uploaded file or an external URL.")

    def __str__(self) -> str:
        """Human-readable admin label with title and asset type."""

        label = self.title.strip() or "Untitled Asset"
        return f"{label} ({self.asset_type})"

    @property
    def resolved_src(self) -> str:
        """Preferred URL for this asset, favoring uploaded files over external URLs."""

        if self.file:
            return self.file.url
        return self.src

    @property
    def blog_slugs_from_tags(self) -> list[str]:
        """Extract blog slugs from comma-separated tags formatted as ``blog:<slug>``."""

        if not self.tags:
            return []

        slugs: list[str] = []
        for raw in self.tags.split(","):
            value = raw.strip().lower()
            if value.startswith("blog:"):
                slug = value.split(":", 1)[1].strip()
                if slug and slug not in slugs:
                    slugs.append(slug)
        return slugs

    @property
    def blog_labels_from_tags(self) -> list[str]:
        """Return title-cased labels derived from blog slug tags."""

        labels: list[str] = []
        for slug in self.blog_slugs_from_tags:
            label = re.sub(r"[-_]+", " ", slug).strip().title()
            labels.append(label or slug)
        return labels
