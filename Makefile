.PHONY: help \
	local-install local-install-frontend local-install-backend \
	local-up local-run local-run-frontend local-run-backend \
	local-kill-ports \
	local-migrate local-superuser local-reset-db local-seed local-seed-projects local-seed-blog \
	local-build local-lint local-clean \
	dev-build dev-up dev-down dev-logs dev-seed dev-superuser \
	prod-build prod-up prod-down prod-logs prod-seed prod-superuser

BACKEND_PYTHON := backend/.venv/bin/python
BACKEND_MANAGE := $(BACKEND_PYTHON) backend/manage.py
LOCAL_BACKEND_API_BASE_URL ?= http://127.0.0.1:8000
LOCAL_KILL_PORTS ?= 8000 3000 3001 8001
DEV_COMPOSE := docker compose
PROD_COMPOSE := docker compose -f docker-compose.yml -f docker-compose.staging.yml

# ============================================================================
# HELP
# ============================================================================

help:
	@echo "Deflo & Co - Monorepo Development Commands"
	@echo ""
	@echo "Local Commands:"
	@echo "  make local-install        - Install all local dependencies (frontend + backend)"
	@echo "  make local-install-frontend - Install frontend dependencies only"
	@echo "  make local-install-backend  - Install backend dependencies only"
	@echo "  make local-up             - Run frontend + backend local servers concurrently"
	@echo "  make local-kill-ports     - Stop listeners on common local dev ports"
	@echo "  make local-run-frontend   - Start Next.js local dev server"
	@echo "  make local-run-backend    - Start Django local dev server"
	@echo "  make local-migrate        - Apply Django migrations"
	@echo "  make local-superuser      - Create Django superuser"
	@echo "  make local-reset-db       - Reset local SQLite DB and rerun migrations"
	@echo "  make local-seed           - Seed blog + project data into local DB"
	@echo "  make local-build          - Build frontend for production"
	@echo "  make local-lint           - Run frontend linter"
	@echo "  make local-clean          - Remove local build artifacts and cache"
	@echo ""
	@echo "Dev Docker Commands:"
	@echo "  make dev-build            - Build Docker images with base compose file"
	@echo "  make dev-up               - Start dev Docker stack"
	@echo "  make dev-seed             - Seed blog + project data into running dev backend"
	@echo "  make dev-superuser        - Create Django superuser in running dev backend"
	@echo "  make dev-down             - Stop and remove dev Docker stack"
	@echo "  make dev-logs             - Stream dev Docker logs"
	@echo ""
	@echo "Prod/Staging Docker Commands:"
	@echo "  make prod-build           - Build Docker images using staging override"
	@echo "  make prod-up              - Start staging stack in detached mode"
	@echo "  make prod-seed            - Seed blog + project data into running staging backend"
	@echo "  make prod-superuser       - Create Django superuser in running staging backend"
	@echo "  make prod-down            - Stop and remove staging stack"
	@echo "  make prod-logs            - Stream staging stack logs"
	@echo ""
	@echo "Override local frontend API base with: make local-run-frontend LOCAL_BACKEND_API_BASE_URL=http://127.0.0.1:8000"

# ============================================================================
# LOCAL
# ============================================================================

local-install: local-install-frontend local-install-backend

local-install-frontend:
	npm install --prefix frontend

local-install-backend:
	python3 -m venv backend/.venv
	$(BACKEND_PYTHON) -m pip install -r backend/requirements.txt

local-up: local-kill-ports
	@echo "Starting frontend and backend servers (press Ctrl+C to stop both)..."
	@set -e; \
	$(MAKE) local-run-frontend & frontend_pid=$$!; \
	$(MAKE) local-run-backend & backend_pid=$$!; \
	cleanup() { \
		echo "Stopping local servers..."; \
		kill $$frontend_pid $$backend_pid 2>/dev/null || true; \
		pkill -TERM -P $$frontend_pid 2>/dev/null || true; \
		pkill -TERM -P $$backend_pid 2>/dev/null || true; \
		wait $$frontend_pid $$backend_pid 2>/dev/null || true; \
	}; \
	trap 'cleanup; exit 130' INT TERM; \
	wait $$frontend_pid $$backend_pid || true; \
	cleanup

local-run: local-run-frontend

local-kill-ports:
	@echo "Stopping listeners on ports: $(LOCAL_KILL_PORTS)"
	@for port in $(LOCAL_KILL_PORTS); do \
		if command -v fuser >/dev/null 2>&1; then \
			echo "Port $$port: sending TERM"; \
			fuser -k -TERM $$port/tcp 2>/dev/null || true; \
			sleep 1; \
			if fuser $$port/tcp >/dev/null 2>&1; then \
				echo "Port $$port: still busy, sending KILL"; \
				fuser -k -KILL $$port/tcp 2>/dev/null || true; \
			fi; \
		elif command -v lsof >/dev/null 2>&1; then \
			pids="$$(lsof -tiTCP:$$port -sTCP:LISTEN 2>/dev/null || true)"; \
			if [ -n "$$pids" ]; then \
				echo "Port $$port: sending TERM to PID(s) $$pids"; \
				kill -TERM $$pids 2>/dev/null || true; \
				sleep 1; \
				pids="$$(lsof -tiTCP:$$port -sTCP:LISTEN 2>/dev/null || true)"; \
				if [ -n "$$pids" ]; then \
					echo "Port $$port: still busy, sending KILL to PID(s) $$pids"; \
					kill -KILL $$pids 2>/dev/null || true; \
				fi; \
			else \
				echo "Port $$port: no listener"; \
			fi; \
		else \
			echo "Port $$port: skipped (install fuser or lsof)"; \
		fi; \
	done
	@echo "--- verification ---"; \
	for port in $(LOCAL_KILL_PORTS); do \
		if ss -ltn "( sport = :$$port )" | tail -n +2 | grep -q .; then \
			echo "Port $$port: still in use"; \
		else \
			echo "Port $$port: free"; \
		fi; \
	done

local-run-frontend:
	BACKEND_API_BASE_URL=$(LOCAL_BACKEND_API_BASE_URL) npm run dev --prefix frontend

local-run-backend:
	$(BACKEND_MANAGE) runserver

local-migrate:
	$(BACKEND_MANAGE) makemigrations
	$(BACKEND_MANAGE) migrate

local-superuser:
	$(BACKEND_MANAGE) createsuperuser

local-reset-db:
	rm -f backend/db.sqlite3
	$(MAKE) local-migrate
	@echo "Database reset complete. Run 'make local-superuser' to create a new admin user."

local-seed: local-seed-blog local-seed-projects

local-seed-projects:
	$(BACKEND_MANAGE) seed_projects

local-seed-blog:
	$(BACKEND_MANAGE) seed_blog_posts

local-build:
	npm run build --prefix frontend

local-lint:
	npm run lint --prefix frontend

local-clean:
	rm -rf frontend/.next
	rm -rf frontend/out
	find . -type d -name "__pycache__" -exec rm -rf {} + 2>/dev/null || true
	find . -type f -name "*.pyc" -delete
	@echo "Clean complete."

# ============================================================================
# DEV DOCKER
# ============================================================================

dev-build:
	$(DEV_COMPOSE) build

dev-up:
	$(DEV_COMPOSE) up --build

dev-seed:
	$(DEV_COMPOSE) exec backend python manage.py seed_blog_posts
	$(DEV_COMPOSE) exec backend python manage.py seed_projects

dev-superuser:
	$(DEV_COMPOSE) exec backend python manage.py createsuperuser

dev-down:
	$(DEV_COMPOSE) down

dev-logs:
	$(DEV_COMPOSE) logs -f

# ============================================================================
# PROD/STAGING DOCKER
# ============================================================================

prod-build:
	$(PROD_COMPOSE) build

prod-up:
	$(PROD_COMPOSE) up -d --build

prod-seed:
	$(PROD_COMPOSE) exec backend python manage.py seed_blog_posts
	$(PROD_COMPOSE) exec backend python manage.py seed_projects

prod-superuser:
	$(PROD_COMPOSE) exec backend python manage.py createsuperuser

prod-down:
	$(PROD_COMPOSE) down

prod-logs:
	$(PROD_COMPOSE) logs -f
