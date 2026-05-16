"""Remittance service — core transfer orchestration."""

import time

from sqlalchemy.ext.asyncio import AsyncSession

from app.clients.stellar import stellar_client
from app.clients.soroban import soroban_client
from app.core.config import settings
from app.core.exceptions import AppError, InsufficientFundsError
from app.repositories import transfer as transfer_repo
from app.repositories import split_rule as split_rule_repo
from app.repositories import savings_vault as savings_repo


async def execute_transfer(
    session: AsyncSession,
    from_address: str,
    amount: int,
    currency: str,
) -> dict:
    """
    Execute a remittance transfer with auto-split.

    Flow:
    1. Validate balance
    2. Find active split rule
    3. Create transfer record (pending)
    4. Execute split on-chain via Soroban
    5. Record transfer for credit scoring
    6. Update transfer status (completed)
    """
    # 1. Validate balance (mock — always passes for hackathon)
    balance = await stellar_client.get_balance(from_address)
    if balance.get(currency, 0) < amount:
        raise InsufficientFundsError(f"Need {amount} {currency}, have {balance.get(currency, 0)}")

    # 2. Find active split rule
    rule = await split_rule_repo.find_active_by_owner(session, from_address)
    if rule is None:
        raise AppError("No active split rule found. Configure split rules first.")

    # 3. Create transfer record
    transfer = await transfer_repo.create(
        session=session,
        from_address=from_address,
        to_address=rule.recipients[0].address if rule.recipients else "",
        amount=amount,
        currency=currency,
        split_rule_id=rule.id,
    )

    try:
        # 4. Execute split on-chain
        tx_hash = await soroban_client.execute_split(
            owner=from_address,
            rule_id=1,  # Mock rule_id on-chain
            token=settings.kusdc_contract_id,
            amount=amount,
        )

        # 5. Record for credit scoring
        await soroban_client.record_transfer(
            user=from_address,
            amount=amount,
            timestamp=int(time.time()),
        )

        # 6. Deposit savings portion
        savings_pct = next(
            (r.percentage for r in rule.recipients if r.label.lower() == "savings"), 0
        )
        if savings_pct > 0:
            savings_amount = (amount * savings_pct) // 100
            idr_savings = savings_amount * settings.mock_exchange_rate
            await savings_repo.add_deposit(session, from_address, idr_savings)

        # 7. Update transfer status
        await transfer_repo.update_status(session, transfer.id, "completed", tx_hash)

        return {
            "transfer_id": transfer.id,
            "tx_hash": tx_hash,
            "amount": amount,
            "currency": currency,
            "idr_equivalent": amount * settings.mock_exchange_rate,
            "split": [
                {"label": r.label, "percentage": r.percentage, "amount_idr": (amount * r.percentage * settings.mock_exchange_rate) // 100}
                for r in rule.recipients
            ],
        }

    except Exception as e:
        await transfer_repo.update_status(session, transfer.id, "failed")
        raise AppError(f"Transfer failed: {str(e)}")
