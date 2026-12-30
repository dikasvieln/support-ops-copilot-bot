# GEMINI.md

@./AGENTS.md

Read and follow `AGENTS.md` as the single source of truth for this repository.

## Core Execution Rules

- **Strict minimal scope**: Change only the files required to complete the requested **API** (`apps/api/`) or **UI** (`apps/ops-support-copilot/`) task.
- **No extras**: Do not modify infra (`deploy/`), data (`data/`), docs (`docs/`), placeholder packages (`libs/`, `apps/worker/`), e2e (`apps/ops-support-copilot-e2e/`), or root config/lockfiles unless explicitly requested.
- **No unrequested dependencies or scaffolding**: Do not add packages or implement planned features (DB, Redis, LLM, BFF, state libraries, evals, migrations) unless asked.
- **Targeted verification only**: Run UI checks for UI changes and API checks for API changes; do not spin up Docker or the untouched app.
- **Stop and ask**: If the task is ambiguous or needs changes outside API/UI, clarify before editing.
