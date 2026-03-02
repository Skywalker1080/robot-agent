# Robot Agent Monorepo

This repo is configured as a Turborepo with:

- `apps/web`: Next.js (App Router) + Tailwind CSS + TypeScript
- `backend`: FastAPI backend managed with `uv`

## Prerequisites

- Node.js 20+
- npm 10+
- `uv`
- Existing `.venv` (already present)

## Install

```bash
npm install
uv sync --project backend
```

## Run in development

```bash
npm run dev
```

This starts:

- Frontend: `http://localhost:3000`
- Backend: `http://localhost:8000`
- API health check: `http://localhost:8000/health`

## Run individually

```bash
npm run dev:web
npm run dev:api
# or use the root Python entrypoint:
uv run main.py
```

## Build

```bash
npm run build
```
