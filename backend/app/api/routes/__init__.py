"""Route aggregator — registers all API routes under /api prefix."""

from fastapi import APIRouter

from app.api.routes.health import router as health_router
from app.api.routes.transfer import router as transfer_router
from app.api.routes.rules import router as rules_router
from app.api.routes.credit import router as credit_router
from app.api.routes.savings import router as savings_router
from app.api.routes.agent import router as agent_router

api_router = APIRouter(prefix="/api")

api_router.include_router(health_router, tags=["Health"])
api_router.include_router(transfer_router, tags=["Transfer"])
api_router.include_router(rules_router, tags=["Split Rules"])
api_router.include_router(credit_router, tags=["Credit"])
api_router.include_router(savings_router, tags=["Savings"])
api_router.include_router(agent_router, tags=["Agent"])
