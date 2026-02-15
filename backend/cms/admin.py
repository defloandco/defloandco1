from django.contrib import admin
from django.utils.html import format_html

from blog.models import BlogPost
from projects.models import Project

from .models import Asset, Contact, WebmasterSettings


class AssetProjectFilter(admin.SimpleListFilter):
    title = "Project"
    parameter_name = "project"
    template = "admin/cms/dropdown_filter.html"

    def lookups(self, request, model_admin):
        del request, model_admin
        return [(project.slug, project.title) for project in Project.objects.order_by("display_order", "title")]

    def queryset(self, request, queryset):
        del request
        value = self.value()
        if value:
            return queryset.filter(project_links__project__slug=value).distinct()
        return queryset


class AssetBlogPostFilter(admin.SimpleListFilter):
    title = "Blog Post"
    parameter_name = "blog_post"
    template = "admin/cms/dropdown_filter.html"

    def lookups(self, request, model_admin):
        del request, model_admin
        return [(post.slug, post.title) for post in BlogPost.objects.order_by("display_order", "-published_date", "title")]

    def queryset(self, request, queryset):
        del request
        value = self.value()
        if value:
            return queryset.filter(tags__icontains=f"blog:{value}").distinct()
        return queryset


@admin.register(Asset)
class AssetAdmin(admin.ModelAdmin):
    change_list_template = "admin/cms/asset/change_list.html"
    list_display = ("preview", "title", "asset_type", "source_type", "tags", "is_active", "updated_at")
    actions = None
    list_filter = (AssetProjectFilter, AssetBlogPostFilter, "asset_type", "is_active")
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
    show_facets = admin.ShowFacets.ALWAYS

    class Media:
        css = {"all": ("cms/admin/asset-browser.css",)}
        js = ("cms/admin/asset-browser.js",)

    def get_queryset(self, request):
        queryset = super().get_queryset(request)
        return queryset.prefetch_related("project_links__project")

    def changelist_view(self, request, extra_context=None):
        context = {
            "asset_project_options": Project.objects.order_by("display_order", "title"),
            "asset_blog_options": BlogPost.objects.order_by("display_order", "-published_date", "title"),
            "asset_selected_project": request.GET.get("project", ""),
            "asset_selected_blog_post": request.GET.get("blog_post", ""),
        }
        if extra_context:
            context.update(extra_context)
        return super().changelist_view(request, extra_context=context)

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


@admin.register(WebmasterSettings)
class WebmasterSettingsAdmin(admin.ModelAdmin):
    list_display = ("user", "updated_at")
    readonly_fields = ("user", "created_at", "updated_at")
    fields = ("user", "api_key_1", "api_key_2", "api_key_3", "created_at", "updated_at")
    
    def has_add_permission(self, request):
        """Only allow one WebmasterSettings instance."""
        return not WebmasterSettings.objects.exists()
    
    def has_delete_permission(self, request, obj=None):
        """Prevent accidental deletion of settings."""
        return False


@admin.register(Contact)
class ContactAdmin(admin.ModelAdmin):
    change_list_template = "admin/cms/contact/change_list.html"
    list_display = ("first_name", "last_name", "contacted_on", "email", "message")
    list_filter = ("created_at",)
    search_fields = ("first_name", "last_name", "email", "referral_source", "message")
    ordering = ("-created_at", "-id")
    readonly_fields = (
        "first_name",
        "last_name",
        "email",
        "referral_source",
        "message",
        "submitted_from",
        "user_agent",
        "created_at",
    )
    fields = readonly_fields

    class Media:
        css = {"all": ("cms/admin/contact-list.css",)}

    @admin.display(ordering="created_at", description="Contacted On")
    def contacted_on(self, obj: Contact):
        return obj.created_at

    def has_add_permission(self, request):
        del request
        return False
