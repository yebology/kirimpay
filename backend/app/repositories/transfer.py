"""Transfer repository — database access for transfer records."""

from sqlalchemy import select, desc
from sqlalchemy.ext.asyncio import AsyncSession

from app.models.transfer import Transfer


async def create(
    session: AsyncSession,
    from_address: str,
    to_address: str,
    amount: int,
    currency: str,
    split_rule_id: str | None = None,
) -> Transfer:
    transfer = Transfer(
        from_address=from_address,
        to_address=to_address,
        amount=amount,
        currency=currency,
        split_rule_id=split_rule_id,
    )
    session.add(transfer)
    await session.commit()
    await session.refresh(transfer)
    return transfer


async def update_status(
    session: AsyncSession, transfer_id: str, status: str, tx_hash: str | None = None
) -> Transfer | None:
    result = await session.execute(
        select(Transfer).where(Transfer.id == transfer_id)
    )
    transfer = result.scalar_one_or_none()
    if transfer:
        transfer.status = status
        if tx_hash:
            transfer.tx_hash = tx_hash
        await session.commit()
        await session.refresh(transfer)
    return transfer


async def find_by_address(
    session: AsyncSession, wallet_address: str, limit: int = 20
) -> list[Transfer]:
    result = await session.execute(
        select(Transfer)
        .where(Transfer.from_address == wallet_address)
        .order_by(desc(Transfer.created_at))
        .limit(limit)
    )
    return list(result.scalars().all())


async def find_by_id(session: AsyncSession, transfer_id: str) -> Transfer | None:
    result = await session.execute(
        select(Transfer).where(Transfer.id == transfer_id)
    )
    return result.scalar_one_or_none()
