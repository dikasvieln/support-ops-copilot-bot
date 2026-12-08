# API starter

This folder is the FastAPI scaffold for the target architecture in the root
README. The only implemented endpoint is `GET /health`; there is no database,
queue, model provider, retrieval, or chat integration yet.

## Run locally

From the repository root, install the API dependencies and start the dev server:

```powershell
py -3.12 -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r apps\api\requirements.txt
python -m uvicorn copilot.main:app --app-dir apps\api\src --reload --port 8000
```

Check `http://localhost:8000/health` or the interactive API docs at
`http://localhost:8000/docs`.

The Docker image uses Python 3.12. If your local environment has another Python
version, use a 3.12 interpreter for parity.
