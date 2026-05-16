"""Credit scoring service — calculate score from transfer history."""

import statistics

from sqlalchemy.ext.asyncio import AsyncSession

from app.constants import MIN_CREDIT_SCORE_FOR_LOAN, MIN_MONTHS_FOR_CREDIT, MAX_LOAN_AMOUNT
from app.repositories import credit_score as credit_repo
from app.repositories import transfer as transfer_repo

# Scoring weights (must sum to 1.0)
FREQUENCY_WEIGHT = 0.30
CONSISTENCY_WEIGHT = 0.30
SAVINGS_WEIGHT = 0.25
VOLUME_WEIGHT = 0.15

# Thresholds
EXPECTED_TRANSFERS_PER_6_MONTHS = 6
VOLUME_THRESHOLD = 12000  # in kUSDC equivalent


async def calculate_score(session: AsyncSession, owner_address: str) -> dict:
    """
    Calculate credit score from on-chain transfer history.

    Formula:
    score = (frequency_weight × frequency_score)
          + (consistency_weight × consistency_score)
          + (savings_weight × savings_ratio_score)
          + (volume_weight × volume_score)
    """
    transfers = await transfer_repo.find_by_address(session, owner_address, limit=50)
    completed = [t for t in transfers if t.status == "completed"]

    if not completed:
        return await _save_score(session, owner_address, 0, 0, 0, 0)

    total_transfers = len(completed)
    amounts = [t.amount for t in completed]

    # Frequency score: transfers_made / expected (0-100)
    frequency_score = min((total_transfers / EXPECTED_TRANSFERS_PER_6_MONTHS) * 100, 100)

    # Consistency score: 1 - (std_dev / mean) (0-100)
    if len(amounts) > 1:
        mean_amount = statistics.mean(amounts)
        std_dev = statistics.stdev(amounts)
        consistency_score = max(0, min(100, (1 - (std_dev / mean_amount)) * 100)) if mean_amount > 0 else 0
    else:
        consistency_score = 50  # Single transfer gets neutral score

    # Savings ratio: percentage of transfers that include savings split (0-100)
    # For hackathon, assume all transfers with split_rule_id have savings
    with_savings = len([t for t in completed if t.split_rule_id is not None])
    savings_ratio = (with_savings / total_transfers * 100) if total_transfers > 0 else 0

    # Volume score: total_volume / threshold (0-100)
    total_volume = sum(amounts)
    volume_score = min((total_volume / VOLUME_THRESHOLD) * 100, 100)

    # Weighted total (0-1000 scale)
    raw_score = (
        FREQUENCY_WEIGHT * frequency_score
        + CONSISTENCY_WEIGHT * consistency_score
        + SAVINGS_WEIGHT * savings_ratio
        + VOLUME_WEIGHT * volume_score
    )
    final_score = int(raw_score * 10)  # Scale 0-100 → 0-1000

    return await _save_score(
        session,
        owner_address,
        final_score,
        total_transfers,
        int(consistency_score),
        int(savings_ratio),
    )


async def _save_score(
    session: AsyncSession,
    owner_address: str,
    score: int,
    total_transfers: int,
    consistency_pct: int,
    savings_ratio: int,
) -> dict:
    """Persist score and return response data."""
    eligible = score >= MIN_CREDIT_SCORE_FOR_LOAN and total_transfers >= MIN_MONTHS_FOR_CREDIT
    max_loan = _calculate_max_loan(score) if eligible else 0

    credit = await credit_repo.upsert(
        session=session,
        owner_address=owner_address,
        score=score,
        total_transfers=total_transfers,
        consistency_pct=consistency_pct,
        savings_ratio=savings_ratio,
        max_loan_amount=max_loan,
        eligible=eligible,
    )

    return {
        "score": credit.score,
        "total_transfers": credit.total_transfers,
        "consistency_pct": credit.consistency_pct,
        "savings_ratio": credit.savings_ratio,
        "max_loan_amount": credit.max_loan_amount,
        "eligible": credit.eligible,
        "last_updated": credit.last_updated.isoformat(),
    }


def _calculate_max_loan(score: int) -> int:
    """Calculate max loan amount based on credit score tier."""
    if score >= 850:
        return MAX_LOAN_AMOUNT  # 5,000,000 kIDRX
    elif score >= 700:
        return int(MAX_LOAN_AMOUNT * 0.7)  # 3,500,000
    elif score >= 600:
        return int(MAX_LOAN_AMOUNT * 0.4)  # 2,000,000
    return 0
