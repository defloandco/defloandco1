# Sarah Next

A modern rebuild of an interior-design portfolio site, implemented as a **Next.js frontend** with a **Django backend**.

## Project Purpose

This repository is a clone-style recreation of an existing portfolio website for redesign and future extension.

- Current focus: recreate the public-facing experience using a Tailwind-first, componentized frontend.
- Next phase: manage content through a Django admin/dashboard and JSON APIs.

## Tech Stack

- Frontend: Next.js 16, React 19, TypeScript, Tailwind CSS
- Backend: Django 5, SQLite (dev)
- Repository style: monorepo (`frontend/` + `backend/`)

## Architecture Overview

### Frontend (`frontend/`)

- App Router routes for main pages:
  - `/`
  - `/our-team`
  - `/our-process`
  - `/project/[project_id]`
  - `/blog`
  - `/blog/[blog_id]`
- Tailwind-first component architecture (not a direct CSS copy of source templates).
- Data loading pattern for dynamic content:
  - Attempts backend API first (when `BACKEND_API_BASE_URL` is set)
  - Falls back to local static seed data if backend is unavailable

### Backend (`backend/`)

- Django apps:
  - `projects`: project portfolio entries
  - `blog`: blog posts
- JSON API endpoints:
  - `GET /api/projects/`
  - `GET /api/projects/<slug>/`
  - `GET /api/blog/`
  - `GET /api/blog/<slug>/`
- Django admin is used as the CMS/dashboard entry point.

## Getting Started

## 1. Install dependencies

```bash
make install
```

Or install each side separately:

```bash
make install-frontend
make install-backend
```

## 2. Apply migrations

```bash
make migrate
```

## 3. Seed content

Seed projects:

```bash
backend/.venv/bin/python backend/manage.py seed_projects
```

Seed blog posts:

```bash
backend/.venv/bin/python backend/manage.py seed_blog_posts
```

Optional flags (both commands support):

- `--file <path>`: use custom seed JSON
- `--reset`: wipe existing records before re-import

## 4. Run the app

Run both services:

```bash
make dev
```

Or run each service separately:

```bash
make run-backend
make run-frontend
```

- Frontend: `http://localhost:3000`
- Backend: `http://127.0.0.1:8000`
- Admin: `http://127.0.0.1:8000/admin`

Create admin user:

```bash
make superuser
```

## Run With Docker

Build and run both services with Docker Compose:

```bash
make docker-up
```

Compose reads local defaults from the root `.env` file. A committed
template is available at `.env.example`.

Or with raw Docker commands:

```bash
docker compose up --build
```

Endpoints:

- Frontend (via Nginx): `http://localhost:8080`
- Backend API (via Nginx): `http://localhost:8080/api/`
- Admin (via Nginx): `http://localhost:8080/admin/`

Note: in Docker mode, only the Nginx service publishes a host port. The
`frontend` and `backend` services stay internal to the Compose network.
Backend data persistence is provided by the named Docker volume
`backend_data` (SQLite DB + uploaded media).
Local seed assets live under `backend/seed_media`; this folder is not mounted
into Compose containers.

To bind Nginx to a different host port (for example `80`), set
`NGINX_HOST_PORT`:

```bash
NGINX_HOST_PORT=80 docker compose up --build
```

Local non-Docker backend development is unchanged: `make run-backend`
still runs Django `manage.py runserver`.

Stop containers:

```bash
make docker-down
```

## Backend API Integration in Frontend

The frontend uses backend content when this environment variable is set:

```bash
BACKEND_API_BASE_URL=http://127.0.0.1:8000
```

Without it, dynamic project/blog pages render from local seed/fallback data.

## Quality Commands

```bash
make lint
make build
```

## Notes on Source Parity

This project intentionally balances visual parity with maintainability.

- It is a clone-style rebuild, not a byte-for-byte WordPress template port.
- Tailwind/componentized layout and spacing may intentionally differ from source CSS.
- Interaction fixes and design refinements are included where they improve UX.

## Repo Structure

```text
sarah_next/
├── frontend/    # Next.js application
├── backend/     # Django project + CMS/API apps
├── work/        # local AI workflow/changelog docs (git-ignored)
└── Makefile
```

## Disclaimer

This repository recreates a portfolio site for development and customization purposes.
Ensure you have permission to reproduce and use the source content/assets in your deployment context.
