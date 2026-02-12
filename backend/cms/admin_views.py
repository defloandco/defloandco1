from django.contrib import admin
from django.contrib.admin.views.decorators import staff_member_required
from django.shortcuts import render
from django.urls import reverse

from blog.models import BlogPost
from projects.models import Project, ProjectDetail, ProjectImage


def _admin_context(request, title: str) -> dict:
    context = admin.site.each_context(request)
    context["title"] = title
    return context


@staff_member_required
def content_hub(request):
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
            "name": "Project Details",
            "count": ProjectDetail.objects.count(),
            "description": "Edit structured project metadata rows shown in detail pages.",
            "view_url": reverse("admin:projects_projectdetail_changelist"),
            "add_url": reverse("admin:projects_projectdetail_add"),
        },
        {
            "name": "Project Images",
            "count": ProjectImage.objects.count(),
            "description": "Manage project gallery assets, ordering, and full-width flags.",
            "view_url": reverse("admin:projects_projectimage_changelist"),
            "add_url": reverse("admin:projects_projectimage_add"),
        },
    ]
    return render(request, "admin/content_hub.html", context)


@staff_member_required
def automation_hub(request):
    context = _admin_context(request, "Automation Tools")
    context["automation_items"] = [
        "Reserved area for internal scripts and batch tooling.",
        "Future import/export jobs can be linked here.",
        "Future AI-assisted content workflows can be launched here.",
    ]
    return render(request, "admin/automation_hub.html", context)


@staff_member_required
def settings_hub(request):
    context = _admin_context(request, "Settings")
    context["settings_links"] = [
        {"label": "Change Password", "url": reverse("admin:password_change")},
        {"label": "Users", "url": reverse("admin:auth_user_changelist")},
        {"label": "Groups", "url": reverse("admin:auth_group_changelist")},
        {"label": "Content Hub", "url": reverse("admin_content_hub")},
        {"label": "Automation Hub", "url": reverse("admin_automation_hub")},
        {"label": "Logout", "url": reverse("admin:logout")},
    ]
    return render(request, "admin/settings_hub.html", context)
