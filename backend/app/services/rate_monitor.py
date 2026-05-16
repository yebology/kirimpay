"""Rate monitor service — tracks exchange rates for agentic payments."""

from app.clients.rate_api import rate_client


async def get_current_rate(from_currency: str, to_currency: str) -> dict:
    """Get current exchange rate."""
    return await rate_client.get_rate(from_currency, to_currency)


async def get_rate_history(from_currency: str, to_currency: str, days: int = 7) -> list[dict]:
    """Get rate history for the past N days."""
    return await rate_client.get_rate_history(from_currency, to_currency, days)


async def is_rate_above_average(from_currency: str, to_currency: str) -> dict:
    """
    Check if current rate is above 7-day average.
    Used by agentic payment engine to decide optimal timing.
    """
    history = await rate_client.get_rate_history(from_currency, to_currency, days=7)
    current = await rate_client.get_rate(from_currency, to_currency)

    if not history:
        return {"above_average": False, "current_rate": current["rate"], "average": 0}

    avg_rate = sum(h["rate"] for h in history) / len(history)
    current_rate = current["rate"]

    return {
        "above_average": current_rate > avg_rate,
        "current_rate": current_rate,
        "average": int(avg_rate),
        "difference_pct": round(((current_rate - avg_rate) / avg_rate) * 100, 2),
    }
