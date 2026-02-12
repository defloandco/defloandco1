from django.db import models

from cms.models import Asset


class Project(models.Model):
    slug = models.SlugField(max_length=120, unique=True)
    title = models.CharField(max_length=200)
    subtitle = models.CharField(max_length=200, blank=True)

    hero_src = models.URLField(max_length=1000, blank=True)
    hero_file = models.ImageField(upload_to="projects/heroes/", blank=True)
    hero_alt = models.CharField(max_length=255, blank=True)

    overview_title = models.CharField(max_length=200)
    overview_paragraph_1 = models.TextField(blank=True)
    overview_paragraph_2 = models.TextField(blank=True)
    location = models.CharField(max_length=255, blank=True)
    project_type = models.CharField(max_length=255, blank=True)
    built = models.CharField(max_length=255, blank=True)
    size = models.CharField(max_length=255, blank=True)

    philosophy_title = models.CharField(max_length=200)
    philosophy_quote = models.TextField(blank=True)
    philosophy_attribution = models.CharField(max_length=200, blank=True)

    previous_project = models.ForeignKey(
        "self",
        null=True,
        blank=True,
        on_delete=models.SET_NULL,
        related_name="next_project_set",
    )
    next_project = models.ForeignKey(
        "self",
        null=True,
        blank=True,
        on_delete=models.SET_NULL,
        related_name="previous_project_set",
    )

    is_published = models.BooleanField(default=True)
    display_order = models.PositiveIntegerField(default=0)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["display_order", "title"]

    def __str__(self) -> str:
        return f"{self.title} ({self.slug})"

    @property
    def resolved_hero_src(self) -> str:
        if self.hero_file:
            return self.hero_file.url
        return self.hero_src


class ProjectAsset(models.Model):
    project = models.ForeignKey(Project, on_delete=models.CASCADE, related_name="asset_links")
    asset = models.ForeignKey(Asset, on_delete=models.CASCADE, related_name="project_links")
    sort_order = models.PositiveIntegerField(default=0)
    is_full_width = models.BooleanField(default=False)

    class Meta:
        ordering = ["sort_order", "id"]
        constraints = [
            models.UniqueConstraint(
                fields=["project", "asset"],
                name="unique_project_asset_link",
            ),
        ]

    def __str__(self) -> str:
        return f"{self.project.slug}: {self.asset_id} ({self.sort_order})"

    @property
    def resolved_src(self) -> str:
        return self.asset.resolved_src if self.asset_id else ""

    @property
    def alt(self) -> str:
        return self.asset.alt_text if self.asset_id else ""
