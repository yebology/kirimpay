"""Credit score repository — database access for credit score records."""

from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models.credit_score import CreditScore


async def find_by_owner(session: AsyncSession, owner_address: str) -> CreditScore | None:
    result = await session.execute(
        select(CreditScore).where(CreditScore.owner_address == owner_address)
    )
    return result.scalar_one_or_none()


async def upsert(
    session: AsyncSession,
    owner_address: str,
    score: int,
    total_transfers: int,
    consistency_pct: int,
    savings_ratio: int,
    max_loan_amount: int,
    eligible: bool,
) -> CreditScore:
    """Create or update credit score for a user."""
    existing = await find_by_owner(session, owner_address)
    if existing:
        existing.score = score
        existing.total_transfers = total_transfers
        existing.consistency_pct = consistency_pct
        existing.savings_ratio = savings_ratio
        existing.max_loan_amount = max_loan_amount
        existing.eligible = eligible
        await session.commit()
        await session.refresh(existing)
        return existing

    credit = CreditScore(
        owner_address=owner_address,
        score=score,
        total_transfers=total_transfers,
        consistency_pct=consistency_pct,
        savings_ratio=savings_ratio,
        max_loan_amount=max_loan_amount,
        eligible=eligible,
    )
    session.add(credit)
    await session.commit()
    await session.refresh(credit)
    return credit
