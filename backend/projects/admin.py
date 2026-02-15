from django.contrib import admin
from django.db.models import Count
from django.utils.html import format_html

from cms.models import Asset

from .models import Project, ProjectAsset


class ProjectAssetInline(admin.TabularInline):
    model = ProjectAsset
    extra = 0
    fields = ("sort_order", "preview", "asset", "asset_type", "is_full_width", "open_source")
    readonly_fields = ("preview", "asset_type", "open_source")
    ordering = ("sort_order", "id")
    classes = ("sn-inline-card", "sn-project-assets-inline")
    autocomplete_fields = ("asset",)
    verbose_name = "Project Asset"
    verbose_name_plural = "Project Assets"

    @admin.display(description="Preview")
    def preview(self, obj: ProjectAsset) -> str:
        if not obj.pk:
            return "Save row to preview"
        resolved_src = obj.resolved_src
        if not resolved_src:
            return "Add/select asset"
        if obj.asset and obj.asset.asset_type != Asset.AssetType.IMAGE:
            return format_html('<a href="{}" target="_blank" rel="noopener noreferrer">Open</a>', resolved_src)
        return format_html(
            '<img src="{}" alt="{}" style="width:140px; height:88px; object-fit:cover; border-radius:8px; border:1px solid #334155;" />',
            resolved_src,
            obj.alt or "Project image preview",
        )

    @admin.display(description="Type")
    def asset_type(self, obj: ProjectAsset) -> str:
        if not obj.asset_id:
            return "-"
        return obj.asset.get_asset_type_display()

    @admin.display(description="Open")
    def open_source(self, obj: ProjectAsset) -> str:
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
    change_list_template = "admin/projects/project/change_list.html"
    list_display = (
        "title",
        "slug",
        "is_published",
        "display_order",
        "assets_count",
        "updated_at",
    )
    list_editable = ("is_published", "display_order")
    list_filter = ("is_published",)
    search_fields = ("title", "slug", "subtitle")
    prepopulated_fields = {"slug": ("title",)}
    ordering = ("display_order", "title")
    readonly_fields = ("created_at", "updated_at")
    autocomplete_fields = ("previous_project", "next_project")
    save_on_top = False
    inlines = [ProjectAssetInline]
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
            "Project Details",
            {"fields": ("location", "project_type", "built", "size")},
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
        return queryset.annotate(_images_count=Count("asset_links"))

    @admin.display(description="Assets")
    def assets_count(self, obj: Project) -> int:
        return obj._images_count

    @admin.action(description="Mark selected projects as published")
    def mark_published(self, request, queryset):
        del request
        queryset.update(is_published=True)

    @admin.action(description="Mark selected projects as unpublished")
    def mark_unpublished(self, request, queryset):
        del request
        queryset.update(is_published=False)

@admin.register(ProjectAsset)
class ProjectAssetAdmin(admin.ModelAdmin):
    list_display = ("project", "asset", "sort_order", "is_full_width", "asset_type", "asset_url")
    list_editable = ("sort_order", "is_full_width")
    list_filter = ("project", "is_full_width", "asset__asset_type")
    search_fields = ("project__title", "project__slug", "asset__title", "asset__src", "asset__alt_text")
    ordering = ("project__display_order", "sort_order", "id")
    autocomplete_fields = ("project", "asset")

    @admin.display(description="Type")
    def asset_type(self, obj: ProjectAsset) -> str:
        if obj.asset_id:
            return obj.asset.get_asset_type_display()
        return "Unset"

    @admin.display(description="URL")
    def asset_url(self, obj: ProjectAsset) -> str:
        if obj.asset_id:
            return obj.asset.resolved_src
        return "Unset"
