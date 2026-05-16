"""Split rule service — CRUD and validation for split rules."""

from sqlalchemy.ext.asyncio import AsyncSession

from app.core.exceptions import AppError, NotFoundError
from app.repositories import split_rule as split_rule_repo


async def get_active_rule(session: AsyncSession, owner_address: str) -> dict | None:
    """Get the active split rule for a user."""
    rule = await split_rule_repo.find_active_by_owner(session, owner_address)
    if rule is None:
        return None
    return _format_rule(rule)


async def create_rule(
    session: AsyncSession, owner_address: str, recipients: list[dict]
) -> dict:
    """
    Create a new split rule. Deactivates any existing active rule.
    Validates that percentages sum to 100.
    """
    _validate_percentages(recipients)

    # Deactivate existing active rule
    existing = await split_rule_repo.find_active_by_owner(session, owner_address)
    if existing:
        await split_rule_repo.deactivate(session, existing.id)

    rule = await split_rule_repo.create(session, owner_address, recipients)
    return _format_rule(rule)


async def update_rule(
    session: AsyncSession, rule_id: str, owner_address: str, recipients: list[dict]
) -> dict:
    """Update split rule recipients. Validates ownership and percentages."""
    _validate_percentages(recipients)

    rule = await split_rule_repo.find_by_id(session, rule_id)
    if rule is None:
        raise NotFoundError("Split rule not found")
    if rule.owner_address != owner_address:
        raise AppError("You do not own this split rule", status_code=403)

    updated = await split_rule_repo.update_recipients(session, rule_id, recipients)
    return _format_rule(updated)


def _validate_percentages(recipients: list[dict]) -> None:
    """Ensure percentages sum to exactly 100."""
    total = sum(r["percentage"] for r in recipients)
    if total != 100:
        raise AppError(f"Percentages must sum to 100, got {total}")


def _format_rule(rule) -> dict:
    """Format a SplitRule model to response dict."""
    return {
        "id": rule.id,
        "owner_address": rule.owner_address,
        "is_active": rule.is_active,
        "created_at": rule.created_at.isoformat(),
        "recipients": [
            {
                "id": r.id,
                "address": r.address,
                "label": r.label,
                "percentage": r.percentage,
            }
            for r in rule.recipients
        ],
    }
