"""Agentic payment routes — configure and check smart timing status."""

from fastapi import APIRouter, Depends

from app.api.deps import get_current_wallet
from app.api.response import success
from app.services import rate_monitor, agent_executor

router = APIRouter()


@router.get("/agent/rate")
async def get_current_rate(
    from_currency: str = "MYR",
    to_currency: str = "IDR",
    _wallet: str = Depends(get_current_wallet),
):
    """Get current exchange rate."""
    rate = await rate_monitor.get_current_rate(from_currency, to_currency)
    return success(rate)


@router.get("/agent/rate/history")
async def get_rate_history(
    from_currency: str = "MYR",
    to_currency: str = "IDR",
    days: int = 7,
    _wallet: str = Depends(get_current_wallet),
):
    """Get exchange rate history for the past N days."""
    history = await rate_monitor.get_rate_history(from_currency, to_currency, days)
    return success(history)


@router.get("/agent/evaluate")
async def evaluate_timing(
    from_currency: str = "MYR",
    to_currency: str = "IDR",
    _wallet: str = Depends(get_current_wallet),
):
    """Check if current rate is above average (optimal timing)."""
    result = await rate_monitor.is_rate_above_average(from_currency, to_currency)
    return success(result)


@router.post("/agent/execute")
async def execute_agentic_payment(
    _wallet: str = Depends(get_current_wallet),
):
    """
    Trigger agentic payment execution.
    Evaluates rate conditions and executes if optimal.
    """
    # Mock config for demo
    config = {
        "currency": "MYR",
        "amount": 2000,
        "strategy": "above_average",
    }
    result = await agent_executor.evaluate_and_execute(config)
    return success(result)
