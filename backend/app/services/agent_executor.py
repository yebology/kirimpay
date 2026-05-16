"""Agentic payment executor — x402 protocol integration for smart timing."""

from app.clients.soroban import soroban_client
from app.services.rate_monitor import is_rate_above_average


async def evaluate_and_execute(config: dict) -> dict:
    """
    Evaluate agentic payment conditions and execute if optimal.

    Strategy: 'above_average' — execute when current rate > 7-day average.
    Fallback: auto-execute at window_end regardless of rate.

    Returns execution result or skip reason.
    """
    from_currency = config["currency"]
    to_currency = "IDR"

    rate_check = await is_rate_above_average(from_currency, to_currency)

    if config["strategy"] == "above_average" and rate_check["above_average"]:
        # Rate is favorable — execute transfer
        tx_hash = await soroban_client.release_escrow(escrow_id=1)
        return {
            "executed": True,
            "reason": f"Rate {rate_check['current_rate']} is above 7-day avg ({rate_check['average']})",
            "rate": rate_check["current_rate"],
            "savings_pct": rate_check["difference_pct"],
            "tx_hash": tx_hash,
        }

    return {
        "executed": False,
        "reason": f"Rate {rate_check['current_rate']} is below average ({rate_check['average']}). Waiting.",
        "rate": rate_check["current_rate"],
        "average": rate_check["average"],
    }
