from django.contrib import admin

from .models import BlogPost


@admin.register(BlogPost)
class BlogPostAdmin(admin.ModelAdmin):
    list_display = ("title", "slug", "published_date", "is_featured", "is_published", "display_order")
    list_filter = ("is_published", "is_featured")
    search_fields = ("title", "slug", "excerpt", "category", "author")
    prepopulated_fields = {"slug": ("title",)}
    ordering = ("display_order", "-published_date", "title")
