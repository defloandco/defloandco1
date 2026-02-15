# Deflo & Co Staging Site

A staging-focused rebuild of the Deflo & Co portfolio site using a Next.js frontend and a Django backend.

## Purpose

This repository is used to:

- preview and iterate on the public-facing design
- manage project/blog content from Django
- expose a staging deployment path that is intentionally not indexable by search engines

## Stack

- Frontend: Next.js 16, React 19, TypeScript, Tailwind CSS
- Backend: Django 5, SQLite
- Runtime: Docker Compose with Nginx reverse proxy
- Repo layout: monorepo (`frontend/` + `backend/`)

## Current Site Behavior

- Contact form UI is present but submissions are intentionally disabled for staging preview.
- The site is configured with anti-indexing signals:
  - `robots.txt` disallow all
  - page-level `meta robots` noindex/nofollow
  - Nginx `X-Robots-Tag` noindex/nofollow
- Nginx host filtering allows only:
  - `testing.ntakemori.com`
  - `localhost`
  - `127.0.0.1`

## Architecture

### Frontend (`frontend/`)

App Router routes:

- `/`
- `/our-team`
- `/our-process`
- `/project/[project_id]`
- `/blog`
- `/blog/[blog_id]`

Dynamic content loading strategy:

- uses backend API when `BACKEND_API_BASE_URL` is set

### Backend (`backend/`)

Django apps:

- `projects`
- `blog`
- `cms`

API endpoints:

- `GET /api/projects/`
- `GET /api/projects/<slug>/`
- `GET /api/blog/`
- `GET /api/blog/<slug>/`

Admin:

- `GET /admin/`

### Reverse Proxy (`nginx/`)

Nginx routes:

- `/` -> frontend (`frontend:3000`)
- `/api/` -> backend (`backend:8000`)
- `/admin/` -> backend (`backend:8000`)
- `/health/` -> backend (`backend:8000`)
- `/media/` -> backend (`backend:8000`)
- `/static/` -> backend (`backend:8000`)

Only Nginx is published to the host in Docker mode.

## Data and Media Storage

Docker Compose backend persistence is handled with named volume `backend_data`:

- SQLite path in container: `/data/db.sqlite3`
- runtime uploaded media path in container: `/data/media`

Local seed assets live in `backend/seed_media`.

- `backend/seed_media` is for seed/reference files
- it is not mounted into runtime Compose containers
- Compose startup seeds blog + project records by default (`RUN_SEEDS_ON_STARTUP=1`) only when no blog/project records exist.

## Local Development (non-Docker)

Install dependencies:

```bash
make install
```

Run services:

```bash
make run-backend
make run-frontend
```

Or run both together:

```bash
make dev
```

Local endpoints:

- Frontend: `http://localhost:3000`
- Backend: `http://127.0.0.1:8000`
- Admin: `http://127.0.0.1:8000/admin`

## Docker Development / Staging

Compose defaults are read from root `.env` (template: `.env.example`).

Start:

```bash
make docker-up
```

Stop:

```bash
make docker-down
```

Logs:

```bash
make docker-logs
```

Default Docker endpoint:

- Nginx entrypoint: `http://localhost:8080`

To change host port:

```bash
NGINX_HOST_PORT=80 docker compose up --build
```

Staging TLS deployment (keeps base dev compose unchanged):

```bash
docker compose -f docker-compose.yml -f docker-compose.staging.yml up -d --build
```

The staging override expects cert files at:

- `nginx/certs/testing.ntakemori.com.crt`
- `nginx/certs/testing.ntakemori.com.key`

## Seed Commands

Seed projects:

```bash
backend/.venv/bin/python backend/manage.py seed_projects
```

Seed blog posts:

```bash
backend/.venv/bin/python backend/manage.py seed_blog_posts
```

Supported flags:

- `--file <path>`
- `--reset`

For Docker containers (running backend service):

```bash
make docker-seed
```

## Repo Structure

```text
.
├── frontend/
├── backend/
├── nginx/
├── work/
└── Makefile
```

## Notes

Anti-indexing settings reduce search discoverability but are not access control. If private access is required, add auth or IP restrictions at Nginx.
