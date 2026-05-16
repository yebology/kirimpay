"""Savings vault service — deposit, withdraw, and goal management."""

from datetime import datetime, timezone

from sqlalchemy.ext.asyncio import AsyncSession

from app.core.exceptions import AppError, NotFoundError
from app.repositories import savings_vault as vault_repo


async def get_vault(session: AsyncSession, owner_address: str) -> dict | None:
    """Get savings vault for a user."""
    vault = await vault_repo.find_by_owner(session, owner_address)
    if vault is None:
        return None
    return _format_vault(vault)


async def create_vault(
    session: AsyncSession,
    owner_address: str,
    target_amount: int,
    lock_until: datetime,
) -> dict:
    """Create a new savings vault with goal and time-lock."""
    existing = await vault_repo.find_by_owner(session, owner_address)
    if existing:
        raise AppError("Savings vault already exists. Only one vault per user.")

    if lock_until <= datetime.now(timezone.utc):
        raise AppError("Lock date must be in the future")

    vault = await vault_repo.create(session, owner_address, target_amount, lock_until)
    return _format_vault(vault)


async def withdraw(session: AsyncSession, owner_address: str, amount: int) -> dict:
    """
    Withdraw from savings vault.
    Only allowed if time-lock has expired.
    """
    vault = await vault_repo.find_by_owner(session, owner_address)
    if vault is None:
        raise NotFoundError("No savings vault found")

    # Check time-lock
    lock_time = vault.lock_until
    now = datetime.now(timezone.utc)
    # Handle naive datetimes (e.g., from SQLite in tests)
    if lock_time.tzinfo is None:
        lock_time = lock_time.replace(tzinfo=timezone.utc)
    if lock_time > now:
        raise AppError(
            f"Vault is locked until {vault.lock_until.isoformat()}. Cannot withdraw."
        )

    if amount > vault.balance:
        raise AppError(f"Insufficient vault balance. Have {vault.balance}, requested {amount}")

    updated = await vault_repo.withdraw(session, owner_address, amount)
    return _format_vault(updated)


def _format_vault(vault) -> dict:
    """Format a SavingsVault model to response dict."""
    return {
        "id": vault.id,
        "owner_address": vault.owner_address,
        "balance": vault.balance,
        "target_amount": vault.target_amount,
        "lock_until": vault.lock_until.isoformat(),
        "yield_enabled": vault.yield_enabled,
        "created_at": vault.created_at.isoformat(),
    }
