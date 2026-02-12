from django.contrib import admin
from django.utils.html import format_html

from .models import Asset


@admin.register(Asset)
class AssetAdmin(admin.ModelAdmin):
    change_list_template = "admin/cms/asset/change_list.html"
    list_display = ("preview", "title", "asset_type", "source_type", "tags", "is_active", "updated_at")
    actions = None
    list_filter = ("asset_type", "is_active")
    search_fields = ("title", "alt_text", "caption", "tags", "src")
    ordering = ("-updated_at", "-id")
    readonly_fields = ("preview_large", "created_at", "updated_at")
    fieldsets = (
        (
            "Primary",
            {"fields": ("title", "asset_type", "is_active", "tags")},
        ),
        (
            "Source",
            {"fields": ("file", "src", "preview_large")},
        ),
        (
            "Metadata",
            {"fields": ("alt_text", "caption")},
        ),
        (
            "System",
            {"fields": ("created_at", "updated_at")},
        ),
    )
    list_per_page = 24

    class Media:
        css = {"all": ("cms/admin/asset-browser.css",)}
        js = ("cms/admin/asset-browser.js",)

    @admin.display(description="Preview")
    def preview(self, obj: Asset) -> str:
        resolved_src = obj.resolved_src
        if not resolved_src:
            return "-"
        if obj.asset_type == Asset.AssetType.IMAGE:
            return format_html(
                '<img src="{}" alt="{}" style="width:96px;height:64px;object-fit:cover;border-radius:8px;border:1px solid #334155;" />',
                resolved_src,
                obj.alt_text or obj.title or "Asset preview",
            )
        return format_html('<a href="{}" target="_blank" rel="noopener noreferrer">Open</a>', resolved_src)

    @admin.display(description="Source")
    def source_type(self, obj: Asset) -> str:
        if obj.file:
            return "Upload"
        if obj.src:
            return "URL"
        return "Unset"

    @admin.display(description="Preview")
    def preview_large(self, obj: Asset) -> str:
        resolved_src = obj.resolved_src
        if not resolved_src:
            return "Add file or URL to preview"
        if obj.asset_type != Asset.AssetType.IMAGE:
            return format_html(
                '<a href="{}" target="_blank" rel="noopener noreferrer">Open asset</a>',
                resolved_src,
            )
        return format_html(
            '<img src="{}" alt="{}" style="max-width:480px;max-height:300px;object-fit:contain;border-radius:10px;border:1px solid #334155;background:#020617;padding:8px;" />',
            resolved_src,
            obj.alt_text or obj.title or "Asset preview",
        )
