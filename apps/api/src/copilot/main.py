from fastapi import FastAPI

from .api.routers.health import router as health_router

app = FastAPI(
    title="Support Ops Copilot API",
    description="Starter API for the Support Ops Copilot prototype.",
    version="0.1.0",
)

app.include_router(health_router)
