from django.http import Http404, JsonResponse

from .models import Project


def _project_payload(project: Project) -> dict:
    return {
        "slug": project.slug,
        "title": project.title,
        "subtitle": project.subtitle,
        "hero": {
            "src": project.hero_src,
            "alt": project.hero_alt,
        },
        "overviewTitle": project.overview_title,
        "overviewParagraphs": [
            paragraph
            for paragraph in [project.overview_paragraph_1, project.overview_paragraph_2]
            if paragraph
        ],
        "details": [
            {
                "label": detail.label,
                "value": detail.value,
            }
            for detail in project.details.all()
        ],
        "gallery": [
            {
                "src": image.src,
                "alt": image.alt,
                "isFullWidth": image.is_full_width,
            }
            for image in project.images.all()
        ],
        "philosophyTitle": project.philosophy_title,
        "philosophyQuote": project.philosophy_quote,
        "philosophyAttribution": project.philosophy_attribution,
        "previousSlug": project.previous_project.slug if project.previous_project else "",
        "previousLabel": project.previous_project.title if project.previous_project else "",
        "nextSlug": project.next_project.slug if project.next_project else "",
        "nextLabel": project.next_project.title if project.next_project else "",
    }


def project_list_api(_: object) -> JsonResponse:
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
                        "src": project.hero_src,
                        "alt": project.hero_alt,
                    },
                }
                for project in projects
            ]
        }
    )


def project_detail_api(_: object, slug: str) -> JsonResponse:
    try:
        project = (
            Project.objects.filter(is_published=True)
            .select_related("previous_project", "next_project")
            .prefetch_related("details", "images")
            .get(slug=slug)
        )
    except Project.DoesNotExist as exc:
        raise Http404("Project not found") from exc

    return JsonResponse(_project_payload(project))
