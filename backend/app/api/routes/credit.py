"""Credit score routes — view score and loan eligibility."""

from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession

from app.api.deps import get_db, get_current_wallet
from app.api.response import success
from app.services import credit_scoring

router = APIRouter()


@router.get("/credit")
async def get_credit_score(
    wallet: str = Depends(get_current_wallet),
    session: AsyncSession = Depends(get_db),
):
    """Get credit score for the authenticated user. Recalculates from history."""
    score = await credit_scoring.calculate_score(session, wallet)
    return success(score)
