"""Split rules routes — CRUD for programmable auto-split configuration."""

from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession

from app.api.deps import get_db, get_current_wallet
from app.api.response import success
from app.schemas.requests import CreateSplitRuleRequest, UpdateSplitRuleRequest
from app.services import split_rule as rule_service

router = APIRouter()


@router.get("/rules")
async def get_active_rule(
    wallet: str = Depends(get_current_wallet),
    session: AsyncSession = Depends(get_db),
):
    """Get the active split rule for the authenticated user."""
    rule = await rule_service.get_active_rule(session, wallet)
    return success(rule)


@router.post("/rules")
async def create_rule(
    body: CreateSplitRuleRequest,
    wallet: str = Depends(get_current_wallet),
    session: AsyncSession = Depends(get_db),
):
    """Create a new split rule. Deactivates any existing active rule."""
    recipients = [r.model_dump() for r in body.recipients]
    rule = await rule_service.create_rule(session, wallet, recipients)
    return success(rule)


@router.put("/rules/{rule_id}")
async def update_rule(
    rule_id: str,
    body: UpdateSplitRuleRequest,
    wallet: str = Depends(get_current_wallet),
    session: AsyncSession = Depends(get_db),
):
    """Update split rule recipients."""
    recipients = [r.model_dump() for r in body.recipients]
    rule = await rule_service.update_rule(session, rule_id, wallet, recipients)
    return success(rule)
