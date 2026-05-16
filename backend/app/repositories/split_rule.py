"""Split rule repository — database access for split rules and recipients."""

from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload

from app.models.split_rule import SplitRule, SplitRecipient


async def find_active_by_owner(session: AsyncSession, owner_address: str) -> SplitRule | None:
    result = await session.execute(
        select(SplitRule)
        .options(selectinload(SplitRule.recipients))
        .where(SplitRule.owner_address == owner_address, SplitRule.is_active == True)
    )
    return result.scalar_one_or_none()


async def find_by_id(session: AsyncSession, rule_id: str) -> SplitRule | None:
    result = await session.execute(
        select(SplitRule)
        .options(selectinload(SplitRule.recipients))
        .where(SplitRule.id == rule_id)
    )
    return result.scalar_one_or_none()


async def create(
    session: AsyncSession,
    owner_address: str,
    recipients: list[dict],
) -> SplitRule:
    rule = SplitRule(owner_address=owner_address)
    for r in recipients:
        rule.recipients.append(
            SplitRecipient(
                address=r["address"],
                label=r["label"],
                percentage=r["percentage"],
            )
        )
    session.add(rule)
    await session.commit()
    await session.refresh(rule, ["recipients"])
    return rule


async def update_recipients(
    session: AsyncSession,
    rule_id: str,
    recipients: list[dict],
) -> SplitRule | None:
    rule = await find_by_id(session, rule_id)
    if rule is None:
        return None

    # Clear existing recipients and replace
    rule.recipients.clear()
    for r in recipients:
        rule.recipients.append(
            SplitRecipient(
                address=r["address"],
                label=r["label"],
                percentage=r["percentage"],
            )
        )
    await session.commit()
    await session.refresh(rule, ["recipients"])
    return rule


async def deactivate(session: AsyncSession, rule_id: str) -> bool:
    rule = await find_by_id(session, rule_id)
    if rule is None:
        return False
    rule.is_active = False
    await session.commit()
    return True
