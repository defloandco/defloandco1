from django.contrib import admin
from django.conf import settings
from django.conf.urls.static import static
from django.http import JsonResponse
from django.urls import include, path

from cms.admin_views import automation_hub, content_hub, settings_hub
from cms.api_views import contact_submission_api

admin.site.site_header = "Deflo & Co Admin"
admin.site.site_title = "Deflo & Co CMS"
admin.site.index_title = "Content Management"
admin.site.enable_nav_sidebar = False


def health(_: object) -> JsonResponse:
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("admin/content/", content_hub, name="admin_content_hub"),
    path("admin/automation/", automation_hub, name="admin_automation_hub"),
    path("admin/settings/", settings_hub, name="admin_settings_hub"),
    path("admin/", admin.site.urls),
    path("health/", health),
    path("api/projects/", include("projects.urls")),
    path("api/blog/", include("blog.urls")),
    path("api/contact/", contact_submission_api, name="contact-submission-api"),
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
