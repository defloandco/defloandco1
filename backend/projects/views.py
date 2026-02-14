"""JSON API views for portfolio project content delivery."""

from django.http import Http404, JsonResponse

from cms.models import Asset
from .models import Project


def _absolute_url(request, value: str) -> str:
    """Return an absolute URL for relative media paths."""

    if not value:
        return ""
    if value.startswith("http://") or value.startswith("https://"):
        return value
    if value.startswith("/"):
        return request.build_absolute_uri(value)
    return value


def _project_payload(request, project: Project) -> dict:
    """Build the project detail payload expected by frontend consumers."""

    details = [
        {"label": "Location", "value": project.location},
        {"label": "Project Type", "value": project.project_type},
        {"label": "Built", "value": project.built},
        {"label": "Size", "value": project.size},
    ]

    return {
        "slug": project.slug,
        "title": project.title,
        "subtitle": project.subtitle,
        "hero": {
            "src": _absolute_url(request, project.resolved_hero_src),
            "alt": project.hero_alt,
        },
        "overviewTitle": project.overview_title,
        "overviewParagraphs": [
            paragraph
            for paragraph in [project.overview_paragraph_1, project.overview_paragraph_2]
            if paragraph
        ],
        "details": [
            detail
            for detail in details
            if detail["value"]
        ],
        "gallery": [
            {
                "src": _absolute_url(request, image.resolved_src),
                "alt": image.alt,
                "isFullWidth": image.is_full_width,
            }
            for image in project.asset_links.all()
            if image.asset and image.asset.is_active and image.asset.asset_type == Asset.AssetType.IMAGE
        ],
        "philosophyTitle": project.philosophy_title,
        "philosophyQuote": project.philosophy_quote,
        "philosophyAttribution": project.philosophy_attribution,
        "previousSlug": project.previous_project.slug if project.previous_project else "",
        "previousLabel": project.previous_project.title if project.previous_project else "",
        "nextSlug": project.next_project.slug if project.next_project else "",
        "nextLabel": project.next_project.title if project.next_project else "",
    }


def project_list_api(request) -> JsonResponse:
    """Return the published project summary list."""

    projects = Project.objects.filter(is_published=True).select_related(
        "previous_project", "next_project"
    )
    return JsonResponse(
        {
            "projects": [
                {
                    "slug": project.slug,
                    "title": project.title,
                    "subtitle": project.subtitle,
                    "hero": {
                        "src": _absolute_url(request, project.resolved_hero_src),
                        "alt": project.hero_alt,
                    },
                }
                for project in projects
            ]
        }
    )


def project_detail_api(request, slug: str) -> JsonResponse:
    """Return a single published project payload by slug."""

    try:
        project = (
            Project.objects.filter(is_published=True)
            .select_related("previous_project", "next_project")
            .prefetch_related("asset_links__asset")
            .get(slug=slug)
        )
    except Project.DoesNotExist as exc:
        raise Http404("Project not found") from exc

    return JsonResponse(_project_payload(request, project))
