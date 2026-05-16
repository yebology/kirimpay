"""Exchange rate data source — mock for hackathon, real API in production."""

from datetime import datetime, timezone

from app.core.config import settings


class RateApiClient:
    """Client for fetching exchange rates. Mock for hackathon."""

    def __init__(self):
        self.mock_rate = settings.mock_exchange_rate

    async def get_rate(self, from_currency: str, to_currency: str) -> dict:
        """
        Get current exchange rate.
        Mock: returns hardcoded rate.
        Production: calls Reflector oracle or external rate API.
        """
        # Mock rates for hackathon demo
        rates = {
            ("MYR", "IDR"): 3650,
            ("SGD", "IDR"): 12100,
            ("kUSDC", "kIDRX"): self.mock_rate,
        }
        rate = rates.get((from_currency, to_currency), self.mock_rate)
        return {
            "from": from_currency,
            "to": to_currency,
            "rate": rate,
            "timestamp": datetime.now(timezone.utc).isoformat(),
        }

    async def get_rate_history(
        self, from_currency: str, to_currency: str, days: int = 7
    ) -> list[dict]:
        """
        Get historical rates for the past N days.
        Mock: returns simulated data.
        Production: calls rate API with historical endpoint.
        """
        from datetime import timedelta
        import random

        base_rates = {
            ("MYR", "IDR"): 3600,
            ("SGD", "IDR"): 12000,
        }
        base = base_rates.get((from_currency, to_currency), 3600)
        history = []
        now = datetime.now(timezone.utc)

        for i in range(days):
            # Simulate slight daily fluctuation
            variation = random.randint(-50, 50)
            history.append({
                "from": from_currency,
                "to": to_currency,
                "rate": base + variation,
                "timestamp": (now - timedelta(days=i)).isoformat(),
            })

        return list(reversed(history))


# Singleton instance
rate_client = RateApiClient()
