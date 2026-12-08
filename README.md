<h1 align="center">Support Ops Copilot</h1>

<p align="center">
  A starter for an AI support agent over messy, real-world support data, with a target architecture of FastAPI, Next.js, Postgres + pgvector, Redis, and Kubernetes.
</p>

> **Current status: initial prototype only.** The dashboard uses illustrative sample data and is not connected to the API. The FastAPI app currently exposes only `/health`; retrieval, chat, ingestion, persistence, generated clients, and evaluations are not implemented.

<p align="center">
  <img src="docs/assets/dashboard.png" alt="Support Ops Copilot prototype dashboard" width="1100">
</p>

## Product direction

| Question type | Handled by | Example |
|---|---|---|
| Policy / how-to | Planned hybrid retrieval over documents | "What is the refund policy for damaged items?" |
| Aggregates / counts | Planned read-only SQL tool | "Billing tickets opened last week by priority?" |
| Mixed | Planned retrieval and tool calling | "Customers with 3+ unresolved tickets and what they complained about" |

The target experience streams answers, shows citations that open source chunks, and exposes an agent trace. These capabilities are design goals, not available in the current starter.

## Target architecture

```mermaid
flowchart LR
  U[Browser] --> W[Next.js web]
  W -- BFF route handlers / SSE --> A[FastAPI api]
  A --> R[(Redis queue)]
  R --> K[Ingestion worker]
  A --> P[(Postgres + pgvector)]
  K --> P
  A --> L[LLM provider]
```

This is the intended system design. The current starter has not implemented these service connections.

- **web** (Next.js): chat UI and upload UI. The intended design uses its own `/api/*` route handlers (BFF) to proxy to the API. The current dashboard is a mockup and does not make API requests.
- **api** (FastAPI): planned chat streaming (SSE), document management, agent loop, tools, and retrieval. The current API only serves `/health`.
- **worker** (same Python package, different entrypoint): planned parse → clean → chunk → embed pipeline, off the request path.
- **postgres**: planned storage for documents, chunks (`vector` + `tsvector`), tickets, and eval runs.
- **redis**: planned job queue for ingestion.

## Planned design decisions

| Decision | Choice | Why |
|---|---|---|
| Monorepo tool | Nx + `@nxlv/python` | One task graph and `affected` commands across TypeScript and Python |
| Contract | FastAPI OpenAPI → generated TS client | The API schema is the single source of truth; no hand-written fetch types |
| Server state (web) | TanStack Query | Caching, retries, invalidation for list/CRUD endpoints |
| Client state (web) | Zustand | Chat session, stream buffer, trace and citation panel state |
| Streaming | SSE with a typed event union | Simple, proxy-friendly, easy to replay in tests |
| Retrieval | Vector + full-text, merged with RRF | Keyword search rescues IDs and product names that embeddings miss |
| Backend structure | Ports and adapters | LLM, vector store and queue are swappable and mockable |
| Orchestration | Kubernetes + Kustomize overlays | Reproducible local (kind) and prod-like environments |

Architecture decision records can be added in `docs/adr/`.

## Repository structure

```
.
├─ apps/
│  ├─ ops-support-copilot/ # Next.js dashboard prototype (Pages Router)
│  ├─ api/                 # FastAPI starter; GET /health only
│  │  ├─ src/copilot/
│  │  │  ├─ domain/        # domain layer placeholder
│  │  │  ├─ ports/         # integration interfaces placeholder
│  │  │  ├─ adapters/      # infrastructure adapters placeholder
│  │  │  ├─ ingest/        # parsers/, cleaners/, chunkers/
│  │  │  ├─ retrieval/     # retrieval placeholder
│  │  │  ├─ agent/         # agent, tools, prompts placeholders
│  │  │  └─ api/           # health route and schema
│  │  ├─ evals/            # evaluation placeholder
│  │  ├─ migrations/       # database migration placeholder
│  │  └─ tests/            # API test placeholder
│  └─ worker/              # planned thin entrypoint; not implemented
├─ libs/
│  ├─ api-client/          # generated TS client placeholder
│  ├─ ui/                  # shared React components placeholder
│  ├─ chat-state/          # Zustand stores + selectors placeholder
│  └─ config/              # shared config placeholder
├─ data/
│  ├─ sample/              # synthetic sample data placeholder
│  └─ corrupted/           # synthetic messy fixture placeholder
├─ deploy/
│  ├─ docker/              # Dockerfiles, compose for local dev
│  └─ k8s/
│     ├─ base/             # API/web deployments and services
│     └─ overlays/{local,prod}/
├─ docs/                   # ADR placeholder
├─ nx.json
└─ README.md
```

## Planned frontend data flow

```
FastAPI OpenAPI ──generate──▶ libs/api-client ──▶ TanStack Query (lists, uploads)
                                          └────▶ chat-state (Zustand) ◀── SSE events
```

- Server state (documents, ingestion jobs) is intended to go through TanStack Query.
- The planned chat store owns: `messages`, `streamingMessageId`, `trace[]`, `activeCitation`, `status`.
- SSE events are a discriminated union: `token | tool_start | tool_result | citation | error | done`. A single reducer in `libs/chat-state` applies them, which makes replaying a recorded stream in tests trivial.

## Run the frontend (local prototype)

The Next.js app is in `apps/ops-support-copilot`. Prerequisites: Node.js 20.9+ and npm. The dashboard runs by itself; it does not start the API and does not need Python, Docker, credentials, or a running API.

From the repository root, install dependencies and start only the frontend:

```powershell
npm ci
npm run dev --workspace=@ops-support-copilot/ops-support-copilot
```

Open http://localhost:3000. Stop the dev server with `Ctrl+C` in that terminal.

Alternatively, run the app from its folder:

```powershell
cd apps\ops-support-copilot
npm run dev
```

Do not run the Docker Compose or API commands below if you only want the frontend.

## Run the API separately (optional)

The health-only API is a separate process and is not required by the frontend. To run it locally, use Python 3.12 from the repository root:

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r apps\api\requirements.txt
python -m uvicorn copilot.main:app --app-dir apps\api\src --reload --port 8000
```

Check `http://localhost:8000/health` or open the interactive API docs at `http://localhost:8000/docs`. The API does not yet connect to Postgres, Redis, or an LLM.

## Docker starter

```bash
docker compose -f deploy/docker/compose.yml up --build
```

The local dashboard is at http://localhost:3000 and the health-only API at http://localhost:8000/health. Postgres and Redis are included as local infrastructure for future work; the current API does not use them. The Compose database password is for local development only.

## Kubernetes starter

Kustomize manifests are starter templates for the `web` and `api` deployments, with `local` and `prod` overlays. Build and load the Docker images into your cluster before applying the local overlay. The production overlay uses example image names that must be replaced. Database, Redis, ingress, secrets, migration jobs, autoscaling, and worker manifests are not included yet.

## Planned ingestion pipeline

1. **Parse**: PDFs, CSVs, `.eml`
2. **Clean**: dedupe customers, normalize dates and currencies, strip signatures and quoted replies. Each rule is a tested function that reports how many rows it changed.
3. **Chunk**: by structure (headings, one email message per chunk) with source, page and date metadata
4. **Embed + store**: pgvector plus a `tsvector` column
5. **Report**: a cleaning report is shown in the UI after each upload

Stages are idempotent and keyed by content hash, so re-running is safe.

## Planned agent and guardrails

- Tools: `search_docs`, `run_sql`, `get_ticket`, each with a Pydantic schema
- `run_sql`: dedicated **read-only DB role**, single `SELECT` only, statement timeout, row cap
- Max iterations per run, max tokens per run
- Explicit "I don't know" when retrieval confidence is low
- Prompt-injection hygiene: retrieved text is passed as data, never as instructions

## Planned evaluation

The planned `apps/api/evals/golden_set.jsonl` will hold question/expected pairs. The future runner is intended to report:

| Metric | Baseline (vector only) | Current (hybrid + structural chunking) |
|---|---|---|
| Retrieval hit@5 | _fill in_ | _fill in_ |
| Answer correctness | _fill in_ | _fill in_ |
| Tool-choice accuracy | _fill in_ | _fill in_ |

CI fails if hit@5 drops below the threshold in `evals/thresholds.json`.

## Planned testing

- Unit: cleaners, chunkers, RRF, SQL guard, reducers
- Integration: API against a real pgvector container (Testcontainers or CI service)
- Contract: CI fails if the committed OpenAPI schema or generated client is stale
- Smoke: CI deploys the kind overlay and hits `/health` and one chat request with a mocked LLM

## Planned CI/CD

- `ci.yml`: `nx affected` lint, test, build, plus eval gate
- `images.yml`: build and push `web`, `api` images to GHCR on `main`
- `deploy.yml`: apply `overlays/prod` (target cluster configured via repository secrets)

## Configuration

| Variable | Used by | Description |
|---|---|---|
| `DATABASE_URL` | api, worker | Postgres DSN (read-write) |
| `DATABASE_RO_URL` | api | Read-only role for the SQL tool |
| `REDIS_URL` | api, worker | Queue |
| `LLM_PROVIDER`, `LLM_API_KEY` | api, worker | Model provider and key |
| `API_INTERNAL_URL` | web (server only) | Where the BFF proxies to |
| `DEMO_TOKEN` | api, web | Simple gate on public demos |

## Security notes

- Keys live in secrets, never in the repo or the browser
- Rate limiting and a demo token on `/chat`
- Uploaded files are size- and type-limited and parsed in the worker only
- No PII beyond the public or synthetic dataset used here

## Current limitations

- Dashboard metrics, conversations, citations, and system status are illustrative mock data.
- The API only has a health endpoint; there is no chat, upload, ingestion, or database integration.
- Docker and Kubernetes files are starter templates, not a production deployment.

## Open-source development progress

This repository is an early, contribution-ready starter. “Complete” below means the prototype scaffold is present; it does not imply a production-ready feature.

| Area | Progress | Notes |
|---|---|---|
| Frontend dashboard | Complete | Responsive mockup with clearly labeled sample content |
| API starter | Complete | FastAPI app with `GET /health`; no integrations yet |
| Monorepo and deployment scaffolds | In progress | Shared library placeholders, Docker Compose, and Kustomize starter manifests |
| Chat, retrieval, and ingestion | Planned | No live model, database, or queue integration |
| Tests, evaluations, and CI/CD | Planned | Add alongside the corresponding application features |

Contributions are welcome. Before opening a pull request, run the frontend checks (`npx vitest run --config apps/ops-support-copilot/vitest.config.mts`, `Set-Location apps\ops-support-copilot; npx eslint .`, and `npm run build --workspace=@ops-support-copilot/ops-support-copilot`) and describe any new integrations or configuration requirements.

## Roadmap

- [ ] Reranker stage
- [ ] Per-tenant row-level security
- [ ] OpenTelemetry traces across web → api → worker
- [ ] Feedback buttons feeding the eval set

## License

MIT
