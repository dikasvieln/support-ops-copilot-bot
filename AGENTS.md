# AGENTS.md

Strict development guide for AI agents working in this repository. Keep every change as small as possible and focused strictly on **UI** (`apps/ops-support-copilot/`) or **API** (`apps/api/`) development.

## Scope & Guardrails

- **Minimal diff**: Edit only files directly required for the task. Do not refactor, rename, reformat, or "clean up" unrelated code.
- **In scope by default**:
  - UI: `apps/ops-support-copilot/`
  - API: `apps/api/`
- **Out of scope unless explicitly requested**:
  - `deploy/` (Docker, K8s/Kustomize), `data/`, `docs/`, `libs/`, `apps/worker/`, `apps/ops-support-copilot-e2e/`
  - Root/workspace configs (`package.json`, `package-lock.json`, `nx.json`, `tsconfig*.json`, `eslint.config.mjs`, `.prettierrc`)
  - Planned architecture items not yet implemented (Postgres/pgvector, Redis, LLM providers, BFF proxies, TanStack Query, Zustand, OpenAPI codegen, migrations, evals, CI/CD)
- **No unrequested dependencies**: Never install packages or edit `package.json`, `package-lock.json`, or `apps/api/requirements.txt` without explicit approval.
- **No speculative scaffolding**: Do not create empty placeholders, future-proofing abstractions, or extra docs unless asked.
- **Stay truthful to starter status**: UI currently renders mock data with no backend calls; API currently implements only `GET /health`. Do not wire them together unless explicitly asked.
- **Security**: Never commit secrets, env files, or credentials; preserve input validation and planned guardrails (e.g., read-only SQL).
- **Git**: Do not commit, push, switch branches, or alter git history unless asked.
- **Ask first**: If a request is ambiguous or requires crossing out of API/UI scope, stop and ask before editing.

## UI Development (`apps/ops-support-copilot/`)

- **Stack**: Next.js 16 (Pages Router in `src/pages/`), React 19, TypeScript (`strict`), MUI 9, SCSS.
- **Styling** (follow `src/styles/README.md`):
  - Global SMACSS entry `src/styles/index.scss` imported once in `src/pages/_app.tsx` (`base/`, `layout/` `l-`, `modules/` `c-`, `state/` `is-`, `theme/`).
  - MUI theme lives in `src/styles/theme.ts`.
  - Page-specific styles go in colocated `*.module.scss` using BEM (e.g., `.block`, `.block__element`, `.block__element--modifier`).
- **Formatting**: Single quotes (`.prettierrc`), follow existing ESLint rules.
- **Tests**: Vitest + React Testing Library in `specs/`.
- **Commands** (verify only when UI files change):
  - Dev: `npm run dev --workspace=@ops-support-copilot/ops-support-copilot`
  - Test: `npx vitest run --config apps/ops-support-copilot/vitest.config.mts`
  - Lint: `npx eslint .` (run inside `apps/ops-support-copilot/`)
  - Build: `npm run build --workspace=@ops-support-copilot/ops-support-copilot`

## API Development (`apps/api/`)

- **Stack**: FastAPI, Pydantic, Python 3.12 under `apps/api/src/copilot/`.
- **Structure**: Keep boundaries clean — add only the files the task needs:
  - `api/routers/` & `api/schemas/`: HTTP routes and Pydantic models (register routers in `src/copilot/main.py`).
  - `domain/`: framework-independent entities/value objects.
  - `ports/`: interfaces for external services (LLM, vector store, queue, clock).
  - `adapters/`: concrete external implementations.
  - `ingest/` (`parsers/`, `cleaners/`, `chunkers/`), `retrieval/`, `agent/` (`tools/`, `prompts/`): feature modules.
- **Current state**: Only `GET /health` exists (`api/routers/health.py`). No DB, Redis, LLM, or automated test runner is configured yet.
- **Commands** (verify only when API files change):
  - Install deps (if setting up): `python -m pip install -r apps/api/requirements.txt`
  - Dev server: `python -m uvicorn copilot.main:app --app-dir apps/api/src --reload --port 8000`
  - Docs / health check: `http://localhost:8000/docs` and `http://localhost:8000/health`

## Verification & Reporting

- Run checks **only** for the surface you touched (UI or API). Do not start Docker Compose, K8s, or the unrelated app.
- Keep your final summary concise: list modified files, commands run (with pass/fail), and anything not verified.
