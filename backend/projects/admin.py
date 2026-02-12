from django.contrib import admin
from django.db.models import Count
from django.utils.html import format_html

from .models import Project, ProjectDetail, ProjectImage


class ProjectDetailInline(admin.TabularInline):
    model = ProjectDetail
    extra = 0
    fields = ("sort_order", "label", "value")
    ordering = ("sort_order", "id")
    classes = ("sn-inline-card",)


class ProjectImageInline(admin.TabularInline):
    model = ProjectImage
    extra = 0
    fields = ("sort_order", "preview", "file", "src", "alt", "is_full_width", "open_source")
    readonly_fields = ("preview", "open_source")
    ordering = ("sort_order", "id")
    classes = ("sn-inline-card",)
    verbose_name_plural = "Project Images"

    @admin.display(description="Preview")
    def preview(self, obj: ProjectImage) -> str:
        if not obj.pk:
            return "Save row to preview"
        resolved_src = obj.resolved_src
        if not resolved_src:
            return "Add file or URL"
        return format_html(
            '<img src="{}" alt="{}" style="width:140px; height:88px; object-fit:cover; border-radius:8px; border:1px solid #334155;" />',
            resolved_src,
            obj.alt or "Project image preview",
        )

    @admin.display(description="Open")
    def open_source(self, obj: ProjectImage) -> str:
        if not obj.pk:
            return "-"
        resolved_src = obj.resolved_src
        if not resolved_src:
            return "-"
        return format_html(
            '<a href="{0}" target="_blank" rel="noopener noreferrer">Open</a> · '
            '<a href="{0}" download>Download</a>',
            resolved_src,
        )


@admin.register(Project)
class ProjectAdmin(admin.ModelAdmin):
    change_form_template = "admin/projects/project/change_form.html"
    list_display = (
        "title",
        "slug",
        "is_published",
        "display_order",
        "details_count",
        "images_count",
        "updated_at",
    )
    list_editable = ("is_published", "display_order")
    list_filter = ("is_published",)
    search_fields = ("title", "slug", "subtitle")
    prepopulated_fields = {"slug": ("title",)}
    ordering = ("display_order", "title")
    readonly_fields = ("created_at", "updated_at")
    autocomplete_fields = ("previous_project", "next_project")
    save_on_top = True
    inlines = [ProjectImageInline, ProjectDetailInline]
    actions = ("mark_published", "mark_unpublished")
    fieldsets = (
        (
            "Primary",
            {"fields": ("title", "slug", "subtitle", "is_published", "display_order")},
        ),
        ("Hero", {"fields": ("hero_file", "hero_src", "hero_alt")}),
        (
            "Overview",
            {"fields": ("overview_title", "overview_paragraph_1", "overview_paragraph_2")},
        ),
        (
            "Design Philosophy",
            {"fields": ("philosophy_title", "philosophy_quote", "philosophy_attribution")},
        ),
        ("Navigation", {"fields": ("previous_project", "next_project")}),
        ("System", {"fields": ("created_at", "updated_at")}),
    )

    class Media:
        css = {"all": ("cms/admin/project-editor.css",)}
        js = ("cms/admin/project-editor.js",)

    def get_queryset(self, request):
        queryset = super().get_queryset(request)
        return queryset.annotate(_details_count=Count("details"), _images_count=Count("images"))

    @admin.display(description="Details")
    def details_count(self, obj: Project) -> int:
        return obj._details_count

    @admin.display(description="Images")
    def images_count(self, obj: Project) -> int:
        return obj._images_count

    @admin.action(description="Mark selected projects as published")
    def mark_published(self, request, queryset):
        del request
        queryset.update(is_published=True)

    @admin.action(description="Mark selected projects as unpublished")
    def mark_unpublished(self, request, queryset):
        del request
        queryset.update(is_published=False)


@admin.register(ProjectDetail)
class ProjectDetailAdmin(admin.ModelAdmin):
    list_display = ("project", "sort_order", "label", "value")
    list_editable = ("sort_order",)
    list_filter = ("project",)
    search_fields = ("project__title", "project__slug", "label", "value")
    ordering = ("project__display_order", "sort_order", "id")
    autocomplete_fields = ("project",)


@admin.register(ProjectImage)
class ProjectImageAdmin(admin.ModelAdmin):
    list_display = ("project", "sort_order", "is_full_width", "source_type", "src")
    list_editable = ("sort_order", "is_full_width")
    list_filter = ("project", "is_full_width")
    search_fields = ("project__title", "project__slug", "src", "alt")
    ordering = ("project__display_order", "sort_order", "id")
    autocomplete_fields = ("project",)

    @admin.display(description="Source")
    def source_type(self, obj: ProjectImage) -> str:
        if obj.file:
            return "Upload"
        if obj.src:
            return "URL"
        return "Unset"
