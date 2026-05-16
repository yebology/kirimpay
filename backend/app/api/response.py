"""Standardized API response helpers."""

from typing import Any

from app.schemas.responses import ApiResponse


def success(data: Any = None) -> dict:
    """Return a success response envelope."""
    return ApiResponse(success=True, data=data).model_dump()


def error(message: str) -> dict:
    """Return an error response envelope."""
    return ApiResponse(success=False, error=message).model_dump()
