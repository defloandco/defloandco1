from django.urls import path

from .views import project_detail_api, project_list_api


urlpatterns = [
    path("", project_list_api, name="project-list-api"),
    path("<slug:slug>/", project_detail_api, name="project-detail-api"),
]
