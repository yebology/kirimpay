"""Unit tests for rate monitor service."""

import pytest

from app.services import rate_monitor


class TestGetCurrentRate:
    async def test_should_return_rate_data(self):
        # Act
        result = await rate_monitor.get_current_rate("MYR", "IDR")

        # Assert
        assert result["from"] == "MYR"
        assert result["to"] == "IDR"
        assert result["rate"] > 0
        assert "timestamp" in result

    async def test_should_return_kusdc_rate(self):
        # Act
        result = await rate_monitor.get_current_rate("kUSDC", "kIDRX")

        # Assert
        assert result["rate"] == 16500  # mock rate from config


class TestGetRateHistory:
    async def test_should_return_7_days_by_default(self):
        # Act
        result = await rate_monitor.get_rate_history("MYR", "IDR")

        # Assert
        assert len(result) == 7
        assert all(r["from"] == "MYR" for r in result)

    async def test_should_return_requested_days(self):
        # Act
        result = await rate_monitor.get_rate_history("MYR", "IDR", days=3)

        # Assert
        assert len(result) == 3


class TestIsRateAboveAverage:
    async def test_should_return_evaluation_result(self):
        # Act
        result = await rate_monitor.is_rate_above_average("MYR", "IDR")

        # Assert
        assert "above_average" in result
        assert "current_rate" in result
        assert "average" in result
        assert "difference_pct" in result
        assert isinstance(result["above_average"], bool)
