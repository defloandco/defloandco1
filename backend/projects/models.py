from django.core.exceptions import ValidationError
from django.db import models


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


class ProjectDetail(models.Model):
    project = models.ForeignKey(Project, on_delete=models.CASCADE, related_name="details")
    label = models.CharField(max_length=120)
    value = models.CharField(max_length=255)
    sort_order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["sort_order", "id"]

    def __str__(self) -> str:
        return f"{self.project.slug}: {self.label}"


class ProjectImage(models.Model):
    project = models.ForeignKey(Project, on_delete=models.CASCADE, related_name="images")
    src = models.URLField(max_length=1000, blank=True)
    file = models.ImageField(upload_to="projects/images/", blank=True)
    alt = models.CharField(max_length=255, blank=True)
    sort_order = models.PositiveIntegerField(default=0)
    is_full_width = models.BooleanField(default=False)

    class Meta:
        ordering = ["sort_order", "id"]

    def clean(self) -> None:
        super().clean()
        if not self.src and not self.file:
            raise ValidationError("Provide either an uploaded file or an external image URL.")

    def __str__(self) -> str:
        return f"{self.project.slug}: image {self.sort_order}"

    @property
    def resolved_src(self) -> str:
        if self.file:
            return self.file.url
        return self.src
