"""Savings vault routes — view, create, and withdraw from savings."""

from fastapi import APIRouter, Depends, Query
from sqlalchemy.ext.asyncio import AsyncSession

from app.api.deps import get_db, get_current_wallet
from app.api.response import success
from app.schemas.requests import CreateSavingsVaultRequest
from app.services import savings

router = APIRouter()


@router.get("/savings")
async def get_vault(
    wallet: str = Depends(get_current_wallet),
    session: AsyncSession = Depends(get_db),
):
    """Get savings vault for the authenticated user."""
    vault = await savings.get_vault(session, wallet)
    return success(vault)


@router.post("/savings")
async def create_vault(
    body: CreateSavingsVaultRequest,
    wallet: str = Depends(get_current_wallet),
    session: AsyncSession = Depends(get_db),
):
    """Create a new savings vault with goal and time-lock."""
    vault = await savings.create_vault(
        session=session,
        owner_address=wallet,
        target_amount=body.target_amount,
        lock_until=body.lock_until,
    )
    return success(vault)


@router.post("/savings/withdraw")
async def withdraw_savings(
    amount: int = Query(..., gt=0),
    wallet: str = Depends(get_current_wallet),
    session: AsyncSession = Depends(get_db),
):
    """Withdraw from savings vault (only if time-lock expired)."""
    vault = await savings.withdraw(session, wallet, amount)
    return success(vault)
