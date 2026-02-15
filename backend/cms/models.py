"""CMS domain models for shared media assets."""

import re

from django.contrib.auth.models import User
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


class WebmasterSettings(models.Model):
    """Webmaster configuration and API credentials for integrations."""

    user = models.OneToOneField(
        User,
        on_delete=models.CASCADE,
        related_name='webmaster_settings',
        help_text="The webmaster user account"
    )
    
    # API Keys and credentials (flexible for future integrations)
    api_key_1 = models.CharField(
        max_length=500,
        blank=True,
        verbose_name="API Key 1",
        help_text="Reserved for future integrations"
    )
    api_key_2 = models.CharField(
        max_length=500,
        blank=True,
        verbose_name="API Key 2",
        help_text="Reserved for future integrations"
    )
    api_key_3 = models.CharField(
        max_length=500,
        blank=True,
        verbose_name="API Key 3",
        help_text="Reserved for future integrations"
    )
    
    # Metadata
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = "Webmaster Settings"
        verbose_name_plural = "Webmaster Settings"

    def __str__(self) -> str:
        """Human-readable label for admin interface."""
        return f"Settings for {self.user.get_full_name() or self.user.username}"


class Contact(models.Model):
    """User-submitted contact form entry captured from the public site."""

    first_name = models.CharField(max_length=100)
    last_name = models.CharField(max_length=100)
    email = models.EmailField(max_length=254)
    referral_source = models.CharField(max_length=255, blank=True)
    message = models.TextField()
    submitted_from = models.GenericIPAddressField(blank=True, null=True)
    user_agent = models.CharField(max_length=512, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at", "-id"]

    def __str__(self) -> str:
        full_name = f"{self.first_name} {self.last_name}".strip()
        return f"{full_name or 'Contact'} <{self.email}>"
