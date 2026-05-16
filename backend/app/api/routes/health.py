"""Health check endpoint."""

from fastapi import APIRouter

from app.api.response import success
from app.constants import APP_VERSION

router = APIRouter()


@router.get("/health")
async def health_check():
    """Health check — returns service status and version."""
    return success({"status": "healthy", "version": APP_VERSION})
