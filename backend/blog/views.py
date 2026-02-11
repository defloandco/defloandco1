from django.http import Http404, JsonResponse

from .models import BlogPost


def _post_payload(post: BlogPost) -> dict:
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
            "src": post.hero_src,
            "alt": post.hero_alt,
        },
        "excerpt": post.excerpt,
        "contentSections": post.content_sections,
        "gallery": post.gallery,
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


def blog_list_api(_: object) -> JsonResponse:
    posts = BlogPost.objects.filter(is_published=True).order_by("display_order", "-published_date", "title")
    return JsonResponse(
        {
            "posts": [
                {
                    "slug": post.slug,
                    "title": post.title,
                    "subtitle": post.subtitle,
                    "hero": {"src": post.hero_src, "alt": post.hero_alt},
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


def blog_detail_api(_: object, slug: str) -> JsonResponse:
    try:
        post = BlogPost.objects.get(slug=slug, is_published=True)
    except BlogPost.DoesNotExist as exc:
        raise Http404("Post not found") from exc

    return JsonResponse(_post_payload(post))
