"""Blog domain models for editorial content."""

from django.db import models


class BlogPost(models.Model):
    """Editorial post entity backing both admin authoring and blog APIs."""

    slug = models.SlugField(max_length=160, unique=True)
    title = models.CharField(max_length=255)
    subtitle = models.CharField(max_length=255, blank=True)

    hero_src = models.URLField(max_length=1000, blank=True)
    hero_file = models.ImageField(upload_to="blog/heroes/", blank=True)
    hero_alt = models.CharField(max_length=255, blank=True)

    excerpt = models.TextField(blank=True)
    content_sections = models.JSONField(default=list, blank=True)
    gallery = models.JSONField(default=list, blank=True)

    published_date = models.DateField(null=True, blank=True)
    published_label = models.CharField(max_length=120, blank=True)
    category = models.CharField(max_length=200, blank=True)
    author = models.CharField(max_length=120, blank=True)

    is_featured = models.BooleanField(default=False)
    is_published = models.BooleanField(default=True)
    display_order = models.PositiveIntegerField(default=0)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        """Default editorial ordering used by admin and API list endpoints."""

        ordering = ["display_order", "-published_date", "title"]

    def __str__(self) -> str:
        """Readable identifier shown throughout Django admin."""

        return f"{self.title} ({self.slug})"

    @property
    def resolved_hero_src(self) -> str:
        """Preferred hero URL, favoring uploaded files over external source URLs."""

        if self.hero_file:
            return self.hero_file.url
        return self.hero_src
