"""User repository — database access for user records."""

from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models.user import User


async def find_by_wallet(session: AsyncSession, wallet_address: str) -> User | None:
    result = await session.execute(
        select(User).where(User.wallet_address == wallet_address)
    )
    return result.scalar_one_or_none()


async def create(session: AsyncSession, wallet_address: str, phone: str | None = None) -> User:
    user = User(wallet_address=wallet_address, phone=phone)
    session.add(user)
    await session.commit()
    await session.refresh(user)
    return user


async def find_or_create(session: AsyncSession, wallet_address: str) -> User:
    """Get existing user or create a new one."""
    user = await find_by_wallet(session, wallet_address)
    if user is None:
        user = await create(session, wallet_address)
    return user
