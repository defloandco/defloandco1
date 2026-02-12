from django.db import migrations, models
import django.db.models.deletion


def migrate_project_images_to_assets(apps, schema_editor):
    del schema_editor
    Asset = apps.get_model("cms", "Asset")
    ProjectImage = apps.get_model("projects", "ProjectImage")
    ProjectAsset = apps.get_model("projects", "ProjectAsset")

    project_images = ProjectImage.objects.all().order_by("project_id", "sort_order", "id")
    for image in project_images:
        has_file = bool(getattr(image, "file", ""))
        has_src = bool(getattr(image, "src", ""))
        if not has_file and not has_src:
            continue

        asset = Asset.objects.create(
            title=f"Project {image.project_id} image {image.id}",
            asset_type="image",
            src=image.src or "",
            file=image.file,
            alt_text=image.alt or "",
            tags=f"project:{image.project_id}",
            is_active=True,
        )
        ProjectAsset.objects.create(
            project_id=image.project_id,
            asset=asset,
            sort_order=image.sort_order,
            is_full_width=image.is_full_width,
        )


class Migration(migrations.Migration):

    dependencies = [
        ("cms", "0001_initial"),
        ("projects", "0004_project_details_to_project_fields"),
    ]

    operations = [
        migrations.CreateModel(
            name="ProjectAsset",
            fields=[
                (
                    "id",
                    models.BigAutoField(
                        auto_created=True,
                        primary_key=True,
                        serialize=False,
                        verbose_name="ID",
                    ),
                ),
                ("sort_order", models.PositiveIntegerField(default=0)),
                ("is_full_width", models.BooleanField(default=False)),
                (
                    "asset",
                    models.ForeignKey(
                        on_delete=django.db.models.deletion.CASCADE,
                        related_name="project_links",
                        to="cms.asset",
                    ),
                ),
                (
                    "project",
                    models.ForeignKey(
                        on_delete=django.db.models.deletion.CASCADE,
                        related_name="asset_links",
                        to="projects.project",
                    ),
                ),
            ],
            options={
                "ordering": ["sort_order", "id"],
                "constraints": [
                    models.UniqueConstraint(
                        fields=("project", "asset"),
                        name="unique_project_asset_link",
                    ),
                ],
            },
        ),
        migrations.RunPython(
            migrate_project_images_to_assets,
            migrations.RunPython.noop,
        ),
        migrations.DeleteModel(
            name="ProjectImage",
        ),
    ]
