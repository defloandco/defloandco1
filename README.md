# Sarah Next Monorepo

A full-stack web application combining a **Next.js frontend** with a **Django backend**. The Django admin panel serves as a heavily customized dashboard for content and business logic management.

## Architecture

- `frontend/`: Next.js app for the public-facing website
- `backend/`: Django project with a customized admin panel for dashboard functionality

## Development Status

⚡ **Rapid Development Phase**: This project is currently in active build mode with wide commit granularity. Commits may bundle multiple features or changes together. As the project progresses toward a stable release, we will incrementally refine maintenance aspects including unit tests, linters, and other code quality tooling.

## Quick Start

### 1) Install dependencies

```bash
make install
```

Or install each side separately:

```bash
make install-frontend
make install-backend
```

### 2) Run each service

Frontend (Next.js):

```bash
make run-frontend
```

Backend (Django):

```bash
make run-backend
```

## Frontend Commands

```bash
make run-frontend
make build
make start
make lint
```

## Backend Commands

```bash
python3 backend/manage.py migrate
python3 backend/manage.py createsuperuser
python3 backend/manage.py runserver
```

## Project Structure

```text
.
├── backend/
│   ├── config/
│   ├── manage.py
│   └── requirements.txt
├── frontend/
│   ├── app/
│   ├── public/
│   ├── package.json
│   └── ...
└── Makefile
```
