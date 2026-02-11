from django.contrib import admin

from .models import Project, ProjectDetail, ProjectImage


class ProjectDetailInline(admin.TabularInline):
    model = ProjectDetail
    extra = 1


class ProjectImageInline(admin.TabularInline):
    model = ProjectImage
    extra = 2


@admin.register(Project)
class ProjectAdmin(admin.ModelAdmin):
    list_display = ("title", "slug", "is_published", "display_order", "updated_at")
    list_filter = ("is_published",)
    search_fields = ("title", "slug", "subtitle")
    prepopulated_fields = {"slug": ("title",)}
    ordering = ("display_order", "title")
    inlines = [ProjectDetailInline, ProjectImageInline]
