#!/bin/sh
set -e

python manage.py migrate
python manage.py collectstatic --noinput

if [ "${RUN_SEEDS_ON_STARTUP:-0}" = "1" ]; then
  has_content=$(python manage.py shell -c "from blog.models import BlogPost; from projects.models import Project; print('1' if BlogPost.objects.exists() or Project.objects.exists() else '0')")
  if [ "$has_content" = "0" ]; then
    python manage.py seed_blog_posts
    python manage.py seed_projects
  else
    echo "Skipping startup seed; existing blog/project content found."
  fi
fi

exec gunicorn config.wsgi:application --bind 0.0.0.0:8000 --workers 3 --timeout 120
