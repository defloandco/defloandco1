"""Custom Django admin hub views for content, automation, and settings."""

import os
import re
from pathlib import Path
from django.contrib import admin
from django.contrib.admin.views.decorators import staff_member_required
from django.shortcuts import render
from django.urls import reverse
from django.utils.safestring import mark_safe

from blog.models import BlogPost
from cms.models import Asset, Contact
from projects.models import Project


def _parse_markdown_to_html(markdown_text: str) -> str:
    """Convert basic markdown to HTML."""
    html = markdown_text
    
    # Headings
    html = re.sub(r'^### (.*?)$', r'<h3>\1</h3>', html, flags=re.MULTILINE)
    html = re.sub(r'^## (.*?)$', r'<h2>\1</h2>', html, flags=re.MULTILINE)
    html = re.sub(r'^# (.*?)$', r'<h1>\1</h1>', html, flags=re.MULTILINE)
    
    # Bold
    html = re.sub(r'\*\*(.*?)\*\*', r'<strong>\1</strong>', html)
    
    # Italic
    html = re.sub(r'\*(.*?)\*', r'<em>\1</em>', html)
    
    # Links
    html = re.sub(r'\[(.*?)\]\((.*?)\)', r'<a href="\2">\1</a>', html)
    
    # Lists
    html = re.sub(r'^\- (.*?)$', r'<li>\1</li>', html, flags=re.MULTILINE)
    html = re.sub(r'(<li>.*?</li>)', r'<ul>\1</ul>', html, flags=re.DOTALL)
    html = html.replace('</ul>\n<ul>', '\n')
    
    # Horizontal rule
    html = re.sub(r'^\-{3,}$', r'<hr>', html, flags=re.MULTILINE)
    
    # Line breaks to paragraphs
    paragraphs = [p.strip() for p in html.split('\n\n') if p.strip()]
    html = ''.join(f'<p>{p}</p>' if not any(tag in p for tag in ['<h', '<ul>', '<hr', '<li>']) else p for p in paragraphs)
    
    return html


def _read_patch_notes() -> str:
    """Read and parse PATCH_NOTES.md from project root."""
    try:
        current_path = Path(__file__).resolve()
        candidate_paths = [
            current_path.parents[1] / "PATCH_NOTES.md",  # /app/PATCH_NOTES.md in Docker
            current_path.parents[2] / "PATCH_NOTES.md",  # repo-root/PATCH_NOTES.md in local dev
        ]
        patch_notes_path = next((path for path in candidate_paths if path.exists()), None)
        if patch_notes_path:
            markdown_content = patch_notes_path.read_text(encoding="utf-8")
            return mark_safe(_parse_markdown_to_html(markdown_content))
    except Exception:
        pass
    return ""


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
        {
            "name": "Contact Submissions",
            "count": Contact.objects.count(),
            "description": "Review messages submitted by visitors from the contact form.",
            "view_url": reverse("admin:cms_contact_changelist"),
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
    
    from django.shortcuts import redirect
    from .models import WebmasterSettings

    # Get or create WebmasterSettings for the current user
    webmaster_settings, _ = WebmasterSettings.objects.get_or_create(user=request.user)
    
    # Handle POST requests to save API keys
    if request.method == "POST":
        webmaster_settings.api_key_1 = request.POST.get("api_key_1", "").strip()
        webmaster_settings.api_key_2 = request.POST.get("api_key_2", "").strip()
        webmaster_settings.api_key_3 = request.POST.get("api_key_3", "").strip()
        webmaster_settings.save()
        # Redirect to GET to avoid form resubmission
        return redirect("admin_settings_hub")

    context = _admin_context(request, "Settings")
    context["settings_links"] = [
        {"label": "Change Password", "url": reverse("admin:password_change")},
        {"label": "Users", "url": reverse("admin:auth_user_changelist")},
        {"label": "Groups", "url": reverse("admin:auth_group_changelist")},
        {"label": "Logout", "url": reverse("admin:logout"), "method": "post"},
    ]
    context["webmaster_settings"] = webmaster_settings
    return render(request, "admin/settings_hub.html", context)
