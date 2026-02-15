import re

from django import forms
from django.contrib import admin

from .models import BlogPost


def _sections_to_editor_text(sections) -> str:
    if not isinstance(sections, list):
        return ""

    chunks = []
    for section in sections:
        if not isinstance(section, dict):
            continue

        heading = str(section.get("heading", "")).strip()
        paragraphs = section.get("paragraphs", [])
        paragraph_list = [str(p).strip() for p in paragraphs if str(p).strip()]

        if heading:
            chunks.append(f"## {heading}")
        chunks.extend(paragraph_list)
        if heading or paragraph_list:
            chunks.append("")

    return "\n".join(chunks).strip()


def _editor_text_to_sections(text: str) -> list[dict]:
    sections: list[dict] = []
    current_heading = ""
    current_paragraph_lines: list[str] = []
    current_paragraphs: list[str] = []

    def flush_paragraph():
        nonlocal current_paragraph_lines, current_paragraphs
        paragraph = "\n".join(line.strip() for line in current_paragraph_lines).strip()
        if paragraph:
            current_paragraphs.append(paragraph)
        current_paragraph_lines = []

    def flush_section():
        nonlocal current_heading, current_paragraphs
        flush_paragraph()
        if current_heading or current_paragraphs:
            sections.append(
                {
                    "heading": current_heading,
                    "paragraphs": current_paragraphs,
                }
            )
        current_heading = ""
        current_paragraphs = []

    heading_pattern = re.compile(r"^\s{0,3}#{1,6}\s+(.+)$")

    for raw_line in text.splitlines():
        line = raw_line.rstrip()
        heading_match = heading_pattern.match(line.strip())

        if heading_match:
            flush_section()
            current_heading = heading_match.group(1).strip()
            continue

        if not line.strip():
            flush_paragraph()
            continue

        current_paragraph_lines.append(line)

    flush_section()
    return sections


class BlogPostAdminForm(forms.ModelForm):
    article_body = forms.CharField(
        required=False,
        label="Article Body",
        help_text=(
            "Type or paste Markdown content here. Use headings (for example '## Heading') to start "
            "sections, and blank lines between paragraphs. Markdown is preserved in paragraph text "
            "and rendered in preview/frontend."
        ),
        widget=forms.Textarea(
            attrs={
                "rows": 22,
                "class": "vLargeTextField",
                "placeholder": (
                    "## Section Heading\n"
                    "First paragraph with **bold**, *italic*, and [link](https://example.com).\n\n"
                    "- List item one\n"
                    "- List item two\n\n"
                    "> Blockquote line\n\n"
                    "## Another Section\n"
                    "More content with `inline code`..."
                ),
            }
        ),
    )

    class Meta:
        model = BlogPost
        fields = "__all__"

    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self.fields["article_body"].initial = _sections_to_editor_text(self.instance.content_sections)

    def clean(self):
        cleaned_data = super().clean()
        article_body = cleaned_data.get("article_body", "")
        cleaned_data["content_sections"] = _editor_text_to_sections(article_body)
        return cleaned_data

    def save(self, commit=True):
        instance = super().save(commit=False)
        # `content_sections` is not rendered in the admin fieldset; persist parsed article body explicitly.
        instance.content_sections = self.cleaned_data.get("content_sections", [])
        if commit:
            instance.save()
            self.save_m2m()
        return instance


@admin.register(BlogPost)
class BlogPostAdmin(admin.ModelAdmin):
    form = BlogPostAdminForm
    change_form_template = "admin/blog/blogpost/change_form.html"
    change_list_template = "admin/blog/blogpost/change_list.html"
    list_display = (
        "title",
        "slug",
        "published_date",
        "category",
        "author",
        "is_featured",
        "is_published",
        "display_order",
        "updated_at",
    )
    list_editable = ("is_featured", "is_published", "display_order")
    list_filter = ("is_published", "is_featured", "category", "author")
    date_hierarchy = "published_date"
    search_fields = ("title", "slug", "excerpt", "category", "author")
    prepopulated_fields = {"slug": ("title",)}
    ordering = ("display_order", "-published_date", "title")
    readonly_fields = ("created_at", "updated_at")
    save_on_top = False
    actions = (
        "mark_published",
        "mark_unpublished",
        "mark_featured",
        "clear_featured",
    )
    fieldsets = (
        (
            "Primary",
            {"fields": ("title", "slug", "subtitle", "is_published", "is_featured", "display_order")},
        ),
        ("Hero", {"fields": ("hero_file", "hero_src", "hero_alt")}),
        ("Article", {"fields": ("excerpt", "article_body")}),
        ("Gallery", {"fields": ("gallery",)}),
        (
            "Publishing Metadata",
            {"fields": ("published_date", "published_label", "category", "author")},
        ),
        ("System", {"fields": ("created_at", "updated_at")}),
    )

    class Media:
        css = {"all": ("cms/admin/blog-editor.css",)}
        js = ("cms/admin/blog-editor.js",)

    @admin.action(description="Mark selected posts as published")
    def mark_published(self, request, queryset):
        del request
        queryset.update(is_published=True)

    @admin.action(description="Mark selected posts as unpublished")
    def mark_unpublished(self, request, queryset):
        del request
        queryset.update(is_published=False)

    @admin.action(description="Mark selected posts as featured")
    def mark_featured(self, request, queryset):
        del request
        queryset.update(is_featured=True)

    @admin.action(description="Clear featured status on selected posts")
    def clear_featured(self, request, queryset):
        del request
        queryset.update(is_featured=False)
