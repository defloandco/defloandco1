"""JSON API views for blog content delivery."""

from django.http import Http404, JsonResponse

from .models import BlogPost


def _absolute_url(request, value: str) -> str:
    """Return an absolute URL for relative media paths."""

    if not value:
        return ""
    if value.startswith("http://") or value.startswith("https://"):
        return value
    if value.startswith("/"):
        return request.build_absolute_uri(value)
    return value


def _normalize_media_urls(request, value):
    """Recursively normalize ``src`` fields in nested media payloads."""

    if isinstance(value, list):
        return [_normalize_media_urls(request, item) for item in value]
    if isinstance(value, dict):
        normalized = {}
        for key, item in value.items():
            if key == "src" and isinstance(item, str):
                normalized[key] = _absolute_url(request, item)
            else:
                normalized[key] = _normalize_media_urls(request, item)
        return normalized
    return value


def _post_payload(request, post: BlogPost) -> dict:
    """Build the blog detail payload expected by frontend consumers."""

    published_date = post.published_date.isoformat() if post.published_date else ""
    all_posts = list(BlogPost.objects.filter(is_published=True).order_by("display_order", "-published_date", "title"))
    current_index = next((i for i, item in enumerate(all_posts) if item.id == post.id), -1)

    previous_post = all_posts[current_index - 1] if current_index > 0 else None
    next_post = all_posts[current_index + 1] if 0 <= current_index < len(all_posts) - 1 else None

    return {
        "slug": post.slug,
        "title": post.title,
        "subtitle": post.subtitle,
        "hero": {
            "src": _absolute_url(request, post.resolved_hero_src),
            "alt": post.hero_alt,
        },
        "excerpt": post.excerpt,
        "contentSections": _normalize_media_urls(request, post.content_sections),
        "gallery": _normalize_media_urls(request, post.gallery),
        "publishedDate": published_date,
        "publishedLabel": post.published_label,
        "category": post.category,
        "author": post.author,
        "isFeatured": post.is_featured,
        "previousSlug": previous_post.slug if previous_post else "",
        "previousLabel": previous_post.title if previous_post else "",
        "nextSlug": next_post.slug if next_post else "",
        "nextLabel": next_post.title if next_post else "",
    }


def blog_list_api(request) -> JsonResponse:
    """Return the published blog post summary list."""

    posts = BlogPost.objects.filter(is_published=True).order_by("display_order", "-published_date", "title")
    return JsonResponse(
        {
            "posts": [
                {
                    "slug": post.slug,
                    "title": post.title,
                    "subtitle": post.subtitle,
                    "hero": {"src": _absolute_url(request, post.resolved_hero_src), "alt": post.hero_alt},
                    "excerpt": post.excerpt,
                    "publishedDate": post.published_date.isoformat() if post.published_date else "",
                    "publishedLabel": post.published_label,
                    "category": post.category,
                    "author": post.author,
                    "isFeatured": post.is_featured,
                }
                for post in posts
            ]
        }
    )


def blog_detail_api(request, slug: str) -> JsonResponse:
    """Return a single published blog post payload by slug."""

    try:
        post = BlogPost.objects.get(slug=slug, is_published=True)
    except BlogPost.DoesNotExist as exc:
        raise Http404("Post not found") from exc

    return JsonResponse(_post_payload(request, post))
