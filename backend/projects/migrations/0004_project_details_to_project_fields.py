from django.db import migrations, models


def copy_project_details_to_fields(apps, schema_editor):
    del schema_editor
    Project = apps.get_model("projects", "Project")
    ProjectDetail = apps.get_model("projects", "ProjectDetail")

    details_by_project: dict[int, dict[str, str]] = {}
    for detail in ProjectDetail.objects.all().order_by("project_id", "sort_order", "id"):
        label = (detail.label or "").strip().lower()
        value = (detail.value or "").strip()
        if not label or not value:
            continue

        project_details = details_by_project.setdefault(detail.project_id, {})
        if label == "location" and "location" not in project_details:
            project_details["location"] = value
        elif label == "project type" and "project_type" not in project_details:
            project_details["project_type"] = value
        elif label in {"built", "completion"} and "built" not in project_details:
            project_details["built"] = value
        elif label == "size" and "size" not in project_details:
            project_details["size"] = value

    projects_to_update = []
    for project in Project.objects.all():
        detail_values = details_by_project.get(project.id, {})
        updated = False

        if detail_values.get("location") and not project.location:
            project.location = detail_values["location"]
            updated = True
        if detail_values.get("project_type") and not project.project_type:
            project.project_type = detail_values["project_type"]
            updated = True
        if detail_values.get("built") and not project.built:
            project.built = detail_values["built"]
            updated = True
        if detail_values.get("size") and not project.size:
            project.size = detail_values["size"]
            updated = True

        if updated:
            projects_to_update.append(project)

    if projects_to_update:
        Project.objects.bulk_update(
            projects_to_update,
            ["location", "project_type", "built", "size"],
        )


class Migration(migrations.Migration):

    dependencies = [
        ("projects", "0003_project_hero_file_alter_project_hero_src"),
    ]

    operations = [
        migrations.AddField(
            model_name="project",
            name="built",
            field=models.CharField(blank=True, max_length=255),
        ),
        migrations.AddField(
            model_name="project",
            name="location",
            field=models.CharField(blank=True, max_length=255),
        ),
        migrations.AddField(
            model_name="project",
            name="project_type",
            field=models.CharField(blank=True, max_length=255),
        ),
        migrations.AddField(
            model_name="project",
            name="size",
            field=models.CharField(blank=True, max_length=255),
        ),
        migrations.RunPython(
            copy_project_details_to_fields,
            migrations.RunPython.noop,
        ),
        migrations.DeleteModel(
            name="ProjectDetail",
        ),
    ]
