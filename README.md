# Deflo & Co Site

A rebuild of the Deflo & Co portfolio site using a Next.js frontend and a Django backend.

## Purpose

This repository is used to:

- preview and iterate on the public-facing design
- manage project/blog content from Django

## Stack

- Frontend: Next.js 16, React 19, TypeScript, Tailwind CSS
- Backend: Django 5, SQLite
- Runtime: Docker Compose with Nginx reverse proxy
- Repo layout: monorepo (`frontend/` + `backend/`)

## Current Site Behavior

- Contact form submissions are enabled and persisted through `POST /api/contact/`.
- The site is configured with anti-indexing signals:
  - `robots.txt` disallow all
  - page-level `meta robots` noindex/nofollow
  - Nginx `X-Robots-Tag` noindex/nofollow
- Nginx host filtering:
  - Docker dev (`nginx/default.conf`) allows only `localhost` and `127.0.0.1`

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
- `POST /api/contact/`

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
- Docker startup does not auto-seed content; run explicit seed commands when needed.

## Local Development (non-Docker)

Install dependencies:

```bash
make local-install
```

Run services:

```bash
make local-run-backend
make local-run-frontend
```

Or run both together:

```bash
make local-up
```

By default, `make local-run-frontend` and `make local-up` point the frontend API client to:

- `BACKEND_API_BASE_URL=http://127.0.0.1:8000`

Override when needed:

```bash
make local-run-frontend LOCAL_BACKEND_API_BASE_URL=http://127.0.0.1:8000
```

Local endpoints:

- Frontend: `http://localhost:3000`
- Backend: `http://127.0.0.1:8000`
- Admin: `http://127.0.0.1:8000/admin`

## Docker Development (`docker-*`)

Compose defaults are read from root `.env` (template: `.env.example`).
Dev defaults are localhost-only at the proxy layer and set backend host checks to
`localhost`, `127.0.0.1`, plus internal Compose hostname `backend` for frontend SSR calls.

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

Create backend admin user (running dev backend service):

```bash
make docker-superuser
```

Default Docker endpoint:

- Nginx entrypoint: `http://localhost`

To change host port:

```bash
NGINX_HOST_PORT=8080 make docker-up
```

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

Seed local DB via Make:

```bash
make local-seed
```

Seed Docker dev backend (running backend service):

```bash
make docker-seed
```

## Superuser Commands

Create local Django superuser:

```bash
make local-superuser
```

Create Docker dev Django superuser:

```bash
make docker-superuser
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
