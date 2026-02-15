.PHONY: help install install-frontend install-backend run dev run-frontend run-backend migrate superuser create-superuser reset-db build lint clean docker-build docker-up docker-down docker-logs docker-up-staging docker-seed

BACKEND_PYTHON := backend/.venv/bin/python
BACKEND_MANAGE := $(BACKEND_PYTHON) backend/manage.py

# ============================================================================
# HELP
# ============================================================================

help:
	@echo "Deflo & Co - Monorepo Development Commands"
	@echo ""
	@echo "Installation:"
	@echo "  make install              - Install all dependencies (frontend + backend)"
	@echo "  make install-frontend     - Install frontend dependencies only"
	@echo "  make install-backend      - Install backend dependencies only"
	@echo ""
	@echo "Development:"
	@echo "  make dev                  - Run frontend and backend servers (concurrent)"
	@echo "  make run-frontend         - Start Next.js development server"
	@echo "  make run-backend          - Start Django development server"
	@echo ""
	@echo "Database:"
	@echo "  make migrate              - Apply Django migrations"
	@echo "  make superuser            - Create Django superuser for admin panel"
	@echo "  make reset-db             - Reset database (delete and recreate)"
	@echo ""
	@echo "Build & Quality:"
	@echo "  make build                - Build frontend for production"
	@echo "  make lint                 - Run frontend linter"
	@echo "  make clean                - Remove build artifacts and cache"
	@echo ""
	@echo "Docker:"
	@echo "  make docker-build         - Build frontend and backend Docker images"
	@echo "  make docker-up            - Start containers via docker compose"
	@echo "  make docker-up-staging    - Rebuild and start staging stack in detached mode"
	@echo "  make docker-seed          - Seed projects + blog data into running Docker backend"
	@echo "  make docker-down          - Stop and remove docker compose containers"
	@echo "  make docker-logs          - Stream docker compose logs"

# ============================================================================
# INSTALLATION
# ============================================================================

install: install-frontend install-backend

install-frontend:
	npm install --prefix frontend

install-backend:
	python3 -m venv backend/.venv
	$(BACKEND_PYTHON) -m pip install -r backend/requirements.txt

# ============================================================================
# DEVELOPMENT
# ============================================================================

dev:
	@echo "Starting frontend and backend servers (press Ctrl+C to stop both)..."
	@(trap 'kill 0' SIGINT; $(MAKE) run-frontend & $(MAKE) run-backend &)

run: run-frontend

run-frontend:
	npm run dev --prefix frontend

run-backend:
	$(BACKEND_MANAGE) runserver

# ============================================================================
# DATABASE
# ============================================================================

migrate:
	$(BACKEND_MANAGE) makemigrations
	$(BACKEND_MANAGE) migrate

superuser:
	$(BACKEND_MANAGE) createsuperuser

reset-db:
	rm -f backend/db.sqlite3
	$(BACKEND_MANAGE) migrate
	@echo "Database reset complete. Run 'make superuser' to create a new admin user."

# ============================================================================
# BUILD & QUALITY
# ============================================================================

build:
	npm run build --prefix frontend

lint:
	npm run lint --prefix frontend

# ============================================================================
# UTILITIES
# ============================================================================

clean:
	rm -rf frontend/.next
	rm -rf frontend/out
	find . -type d -name "__pycache__" -exec rm -rf {} + 2>/dev/null || true
	find . -type f -name "*.pyc" -delete
	@echo "Clean complete."

# ============================================================================
# DOCKER
# ============================================================================

docker-build:
	docker compose build

docker-up:
	docker compose up --build

docker-up-staging:
	docker compose -f docker-compose.yml -f docker-compose.staging.yml up -d --build

docker-seed:
	docker compose exec backend python manage.py seed_blog_posts
	docker compose exec backend python manage.py seed_projects

docker-down:
	docker compose down

docker-logs:
	docker compose logs -f
