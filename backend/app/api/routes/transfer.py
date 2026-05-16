"""Transfer routes — initiate and query remittance transfers."""

from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession

from app.api.deps import get_db, get_current_wallet
from app.api.response import success
from app.schemas.requests import TransferRequest
from app.services import remittance
from app.repositories import transfer as transfer_repo

router = APIRouter()


@router.post("/transfer")
async def create_transfer(
    body: TransferRequest,
    wallet: str = Depends(get_current_wallet),
    session: AsyncSession = Depends(get_db),
):
    """Initiate a remittance transfer with auto-split."""
    result = await remittance.execute_transfer(
        session=session,
        from_address=wallet,
        amount=body.amount,
        currency=body.currency,
    )
    return success(result)


@router.get("/transfers")
async def list_transfers(
    wallet: str = Depends(get_current_wallet),
    session: AsyncSession = Depends(get_db),
):
    """List transfer history for the authenticated user."""
    transfers = await transfer_repo.find_by_address(session, wallet)
    return success([
        {
            "id": t.id,
            "from_address": t.from_address,
            "to_address": t.to_address,
            "amount": t.amount,
            "currency": t.currency,
            "status": t.status,
            "tx_hash": t.tx_hash,
            "split_rule_id": t.split_rule_id,
            "created_at": t.created_at.isoformat(),
        }
        for t in transfers
    ])
