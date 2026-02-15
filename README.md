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

- Contact form submissions are enabled and persisted through `POST /api/contact/`.
- The site is configured with anti-indexing signals:
  - `robots.txt` disallow all
  - page-level `meta robots` noindex/nofollow
  - Nginx `X-Robots-Tag` noindex/nofollow
- Nginx host filtering:
  - Docker dev (`nginx/default.conf`) allows only `localhost` and `127.0.0.1`
  - Staging (`nginx/default.staging.conf`) allows only `testing.ntakemori.com`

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

## Docker Development (`dev-*`)

Compose defaults are read from root `.env` (template: `.env.example`).
Dev defaults are localhost-only at the proxy layer and set backend host checks to
`localhost`, `127.0.0.1`, plus internal Compose hostname `backend` for frontend SSR calls.

Start:

```bash
make dev-up
```

Stop:

```bash
make dev-down
```

Logs:

```bash
make dev-logs
```

Create backend admin user (running dev backend service):

```bash
make dev-superuser
```

Default Docker endpoint:

- Nginx entrypoint: `http://localhost`

To change host port:

```bash
NGINX_HOST_PORT=8080 make dev-up
```

## Staging / Production-Like (`prod-*`)

Staging TLS deployment (keeps base dev compose unchanged):

```bash
make prod-up
```

The staging override (`docker-compose.staging.yml`) sets backend host policy to:

- `ALLOWED_HOSTS=testing.ntakemori.com,backend`
- `CSRF_TRUSTED_ORIGINS=https://testing.ntakemori.com`

These can be overridden via:

- `STAGING_ALLOWED_HOSTS`
- `STAGING_CSRF_TRUSTED_ORIGINS`

Other staging stack commands:

```bash
make prod-build
make prod-seed
make prod-superuser
make prod-logs
make prod-down
```

The staging override expects cert files at:

- `nginx/certs/testing.ntakemori.com.crt`
- `nginx/certs/testing.ntakemori.com.key`

## Staging Deploy Runbook

Run from repo root on the staging host.

### Standard Deploy (Keep Existing Data)

1. Pull latest code.
```bash
git pull
```
2. Recreate/update staging stack.
```bash
make prod-up
```
3. Check logs until services are healthy.
```bash
make prod-logs
```
4. Run one-time setup only if needed:
- Seed content: `make prod-seed`
- Create admin user: `make prod-superuser`
5. Smoke-check endpoints:
```bash
curl -I https://testing.ntakemori.com/
curl -I https://testing.ntakemori.com/health/
curl -I https://testing.ntakemori.com/admin/
```

### Full Reset Deploy (Destroy Existing Data)

Use this when you intentionally want a fresh DB/media state.

1. Pull latest code.
```bash
git pull
```
2. Stop stack and remove project volumes (destructive).
```bash
docker compose -f docker-compose.yml -f docker-compose.staging.yml down -v --remove-orphans
```
3. Recreate stack.
```bash
make prod-up
```
4. Seed fresh content and create admin user.
```bash
make prod-seed
make prod-superuser
```
5. Run the same smoke checks:
```bash
curl -I https://testing.ntakemori.com/
curl -I https://testing.ntakemori.com/health/
curl -I https://testing.ntakemori.com/admin/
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
make dev-seed
```

Seed Docker staging/prod-like backend (running backend service):

```bash
make prod-seed
```

## Superuser Commands

Create local Django superuser:

```bash
make local-superuser
```

Create Docker dev Django superuser:

```bash
make dev-superuser
```

Create Docker staging/prod-like Django superuser:

```bash
make prod-superuser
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
