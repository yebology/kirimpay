"""Savings vault repository — database access for savings vault records."""

from datetime import datetime

from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models.savings_vault import SavingsVault


async def find_by_owner(session: AsyncSession, owner_address: str) -> SavingsVault | None:
    result = await session.execute(
        select(SavingsVault).where(SavingsVault.owner_address == owner_address)
    )
    return result.scalar_one_or_none()


async def create(
    session: AsyncSession,
    owner_address: str,
    target_amount: int,
    lock_until: datetime,
) -> SavingsVault:
    vault = SavingsVault(
        owner_address=owner_address,
        target_amount=target_amount,
        lock_until=lock_until,
    )
    session.add(vault)
    await session.commit()
    await session.refresh(vault)
    return vault


async def add_deposit(
    session: AsyncSession, owner_address: str, amount: int
) -> SavingsVault | None:
    vault = await find_by_owner(session, owner_address)
    if vault is None:
        return None
    vault.balance += amount
    await session.commit()
    await session.refresh(vault)
    return vault


async def withdraw(
    session: AsyncSession, owner_address: str, amount: int
) -> SavingsVault | None:
    vault = await find_by_owner(session, owner_address)
    if vault is None:
        return None
    vault.balance -= amount
    await session.commit()
    await session.refresh(vault)
    return vault
