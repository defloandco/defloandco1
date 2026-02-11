from django.urls import path

from .views import blog_detail_api, blog_list_api


urlpatterns = [
    path("", blog_list_api, name="blog-list-api"),
    path("<slug:slug>/", blog_detail_api, name="blog-detail-api"),
]
