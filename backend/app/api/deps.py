"""FastAPI dependencies — DI for session, auth, etc."""

from fastapi import Header
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.database import get_session
from app.core.security import verify_wallet_address
from app.core.exceptions import UnauthorizedError


# Re-export get_session for use in Depends()
get_db = get_session


async def get_current_wallet(x_wallet_address: str = Header(...)) -> str:
    """
    Extract and validate wallet address from request header.
    All protected routes require X-Wallet-Address header.
    """
    if not x_wallet_address:
        raise UnauthorizedError("X-Wallet-Address header is required")
    return verify_wallet_address(x_wallet_address)
