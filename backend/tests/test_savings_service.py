"""Unit tests for savings vault service."""

import pytest
from datetime import datetime, timezone, timedelta
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.exceptions import AppError, NotFoundError
from app.services import savings

OWNER = "G" + "A" * 55


class TestCreateVault:
    async def test_should_create_vault_with_valid_params(self, session: AsyncSession):
        # Arrange
        target = 10_000_000
        lock_until = datetime.now(timezone.utc) + timedelta(days=180)

        # Act
        result = await savings.create_vault(session, OWNER, target, lock_until)

        # Assert
        assert result["owner_address"] == OWNER
        assert result["balance"] == 0
        assert result["target_amount"] == target
        assert result["yield_enabled"] is False

    async def test_should_reject_duplicate_vault(self, session: AsyncSession):
        # Arrange
        lock_until = datetime.now(timezone.utc) + timedelta(days=180)
        await savings.create_vault(session, OWNER, 10_000_000, lock_until)

        # Act & Assert
        with pytest.raises(AppError, match="already exists"):
            await savings.create_vault(session, OWNER, 5_000_000, lock_until)

    async def test_should_reject_past_lock_date(self, session: AsyncSession):
        # Arrange
        past_date = datetime.now(timezone.utc) - timedelta(days=1)

        # Act & Assert
        with pytest.raises(AppError, match="must be in the future"):
            await savings.create_vault(session, OWNER, 10_000_000, past_date)


class TestWithdraw:
    async def test_should_reject_when_vault_locked(self, session: AsyncSession):
        # Arrange — vault locked until far future
        lock_until = datetime.now(timezone.utc) + timedelta(days=365)
        await savings.create_vault(session, OWNER, 10_000_000, lock_until)

        # Act & Assert
        with pytest.raises(AppError, match="locked until"):
            await savings.withdraw(session, OWNER, 1000)

    async def test_should_reject_when_no_vault(self, session: AsyncSession):
        # Act & Assert
        with pytest.raises(NotFoundError):
            await savings.withdraw(session, OWNER, 1000)

    async def test_should_reject_when_insufficient_balance(self, session: AsyncSession):
        # Arrange — vault with past lock date but 0 balance
        # Use repository directly to bypass service validation
        from app.repositories import savings_vault as vault_repo

        lock_until = datetime.now(timezone.utc) - timedelta(days=1)
        await vault_repo.create(session, OWNER, 10_000_000, lock_until)

        # Act & Assert
        with pytest.raises(AppError, match="Insufficient vault balance"):
            await savings.withdraw(session, OWNER, 1000)


class TestGetVault:
    async def test_should_return_none_when_no_vault(self, session: AsyncSession):
        # Act
        result = await savings.get_vault(session, OWNER)

        # Assert
        assert result is None

    async def test_should_return_vault_data(self, session: AsyncSession):
        # Arrange
        lock_until = datetime.now(timezone.utc) + timedelta(days=180)
        await savings.create_vault(session, OWNER, 10_000_000, lock_until)

        # Act
        result = await savings.get_vault(session, OWNER)

        # Assert
        assert result is not None
        assert result["target_amount"] == 10_000_000
