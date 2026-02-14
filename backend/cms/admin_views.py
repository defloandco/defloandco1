"""Custom Django admin hub views for content, automation, and settings."""

from django.contrib import admin
from django.contrib.admin.views.decorators import staff_member_required
from django.shortcuts import render
from django.urls import reverse

from blog.models import BlogPost
from cms.models import Asset
from projects.models import Project


def _admin_context(request, title: str) -> dict:
    """Build shared template context for custom admin hub pages."""

    context = admin.site.each_context(request)
    context["title"] = title
    return context


@staff_member_required
def content_hub(request):
    """Render the content hub with entry points for core content entities."""

    context = _admin_context(request, "Frontend Content")
    context["content_cards"] = [
        {
            "name": "Blog Posts",
            "count": BlogPost.objects.count(),
            "description": "Manage article pages, publication metadata, and featured status.",
            "view_url": reverse("admin:blog_blogpost_changelist"),
            "add_url": reverse("admin:blog_blogpost_add"),
        },
        {
            "name": "Projects",
            "count": Project.objects.count(),
            "description": "Manage portfolio projects, publishing, order, and navigation flow.",
            "view_url": reverse("admin:projects_project_changelist"),
            "add_url": reverse("admin:projects_project_add"),
        },
        {
            "name": "Assets",
            "count": Asset.objects.count(),
            "description": "Manage all static assets (images, video, docs) in one library.",
            "view_url": reverse("admin:cms_asset_changelist"),
            "add_url": reverse("admin:cms_asset_add"),
        },
    ]
    return render(request, "admin/content_hub.html", context)


@staff_member_required
def automation_hub(request):
    """Render the automation hub placeholder for batch tooling workflows."""

    context = _admin_context(request, "Automation Tools")
    context["automation_items"] = [
        "Reserved area for internal scripts and batch tooling.",
        "Future import/export jobs can be linked here.",
        "Future AI-assisted content workflows can be launched here.",
    ]
    return render(request, "admin/automation_hub.html", context)


@staff_member_required
def settings_hub(request):
    """Render the settings hub with common administrative actions."""

    context = _admin_context(request, "Settings")
    context["settings_links"] = [
        {"label": "Change Password", "url": reverse("admin:password_change")},
        {"label": "Users", "url": reverse("admin:auth_user_changelist")},
        {"label": "Groups", "url": reverse("admin:auth_group_changelist")},
        {"label": "Content Hub", "url": reverse("admin_content_hub")},
        {"label": "Automation Hub", "url": reverse("admin_automation_hub")},
        {"label": "Logout", "url": reverse("admin:logout"), "method": "post"},
    ]
    return render(request, "admin/settings_hub.html", context)
