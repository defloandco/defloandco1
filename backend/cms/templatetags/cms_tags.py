"""Custom template tags for CMS admin."""

import os
import re
from pathlib import Path
from django import template
from django.utils.safestring import mark_safe

register = template.Library()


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
    
    # Horizontal rule
    html = re.sub(r'^\-{3,}$', r'<hr>', html, flags=re.MULTILINE)
    
    # Lists - handle before paragraphs
    lines = html.split('\n')
    list_html = []
    in_list = False
    
    for line in lines:
        if line.strip().startswith('- '):
            if not in_list:
                list_html.append('<ul>')
                in_list = True
            list_html.append('<li>' + line.strip()[2:] + '</li>')
        else:
            if in_list:
                list_html.append('</ul>')
                in_list = False
            list_html.append(line)
    
    if in_list:
        list_html.append('</ul>')
    
    html = '\n'.join(list_html)
    
    # Paragraphs (wrap text not already in tags)
    lines = html.split('\n')
    processed_lines = []
    in_block = False
    
    for line in lines:
        if any(tag in line for tag in ['<h', '<ul>', '<li>', '<hr', '<p>']):
            processed_lines.append(line)
            in_block = any(tag in line for tag in ['<ul>', '<h'])
        elif line.strip():
            if not in_block:
                processed_lines.append(f'<p>{line}</p>')
            else:
                processed_lines.append(line)
        else:
            processed_lines.append(line)
    
    html = '\n'.join(processed_lines)
    
    return html


@register.simple_tag
def patch_notes():
    """Load and parse PATCH_NOTES.md from project root."""
    try:
        current_path = Path(__file__).resolve()
        candidate_paths = [
            current_path.parents[2] / "PATCH_NOTES.md",  # /app/PATCH_NOTES.md in Docker
            current_path.parents[3] / "PATCH_NOTES.md",  # repo-root/PATCH_NOTES.md in local dev
        ]

        patch_notes_path = next((path for path in candidate_paths if path.exists()), None)
        if not patch_notes_path:
            return ""

        markdown_content = patch_notes_path.read_text(encoding="utf-8")
        html = _parse_markdown_to_html(markdown_content)
        return mark_safe(html)
    except Exception:
        pass
    
    return ""
