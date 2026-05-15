.DEFAULT_GOAL := help
SHELL := /bin/bash

# ---------------------------------------------------------------------------
# Help
# ---------------------------------------------------------------------------
help: ## Show available commands
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | sort | awk 'BEGIN {FS = ":.*?## "}; {printf "\033[36m%-20s\033[0m %s\n", $$1, $$2}'

# ---------------------------------------------------------------------------
# Docker (full stack)
# ---------------------------------------------------------------------------
docker-up: ## Start all services (PostgreSQL + Backend + Frontend)
	docker compose up -d --build

docker-down: ## Stop all services
	docker compose down

docker-logs: ## Tail logs from all services
	docker compose logs -f

docker-clean: ## Stop and remove volumes
	docker compose down -v

# ---------------------------------------------------------------------------
# Frontend (Next.js)
# ---------------------------------------------------------------------------
fe-install: ## Install frontend dependencies
	cd frontend && npm ci

fe-dev: ## Start frontend dev server
	cd frontend && npm run dev

fe-build: ## Build frontend for production
	cd frontend && npm run build

fe-lint: ## Run frontend linter
	cd frontend && npm run lint

# ---------------------------------------------------------------------------
# Backend (Python + FastAPI)
# ---------------------------------------------------------------------------
be-install: ## Install backend dependencies
	cd backend && pip install -r requirements.txt

be-dev: ## Start backend dev server
	cd backend && uvicorn main:app --reload --port 8000

be-seed: ## Seed database with sample data
	cd backend && python -m seeds

be-test: ## Run backend tests
	cd backend && pytest tests/ -v

# ---------------------------------------------------------------------------
# Smart Contracts (Soroban)
# ---------------------------------------------------------------------------
sc-build: ## Build all Soroban contracts
	cd contracts && cargo build --target wasm32-unknown-unknown --release

sc-test: ## Run Soroban contract tests
	cd contracts && cargo test

sc-deploy: ## Deploy contracts to Stellar testnet
	@echo "Deploying contracts to testnet..."
	cd contracts && ./scripts/deploy-testnet.sh

# ---------------------------------------------------------------------------
# Full Setup
# ---------------------------------------------------------------------------
install: fe-install be-install ## Install all dependencies (frontend + backend)

dev: ## Start frontend + backend dev servers (run in separate terminals)
	@echo "Run in separate terminals:"
	@echo "  make fe-dev    (frontend on :3000)"
	@echo "  make be-dev    (backend on :8000)"

build: fe-build ## Build all for production

clean: ## Remove build artifacts and caches
	rm -rf frontend/.next frontend/node_modules
	rm -rf backend/__pycache__ backend/.pytest_cache
	rm -rf contracts/target

# ---------------------------------------------------------------------------
# Git
# ---------------------------------------------------------------------------
commit: ## Stage all and commit with prompt
	@git add .
	@git status
	@read -p "Commit message: " msg; \
	git commit -m "$$msg"

push: ## Push to remote (auto set upstream)
	@BRANCH=$$(git rev-parse --abbrev-ref HEAD); \
	if git config --get branch.$$BRANCH.remote > /dev/null 2>&1; then \
		git push; \
	else \
		echo "First push for branch '$$BRANCH', setting upstream..."; \
		git push -u origin $$BRANCH; \
	fi

.PHONY: help docker-up docker-down docker-logs docker-clean fe-install fe-dev fe-build fe-lint be-install be-dev be-seed be-test sc-build sc-test sc-deploy install dev build clean commit push
