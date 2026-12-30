"""FastAPI route modules."""

# Parent router untuk mengumpulkan semua router
from fastapi import APIRouter

# Import router child
from . import chat
from . import knowledge_base
from . import tools
from . import agents
from . import thread
from . import session


router = APIRouter(
    prefix="/copilot",
    tags=["copilot"],
)

router.include_router(chat.router)
router.include_router(knowledge_base.router)
router.include_router(tools.router)
router.include_router(agents.router)
router.include_router(thread.router)
router.include_router(session.router)