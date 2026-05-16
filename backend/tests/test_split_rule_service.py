"""Unit tests for split rule service."""

import pytest
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.exceptions import AppError, NotFoundError
from app.services import split_rule as rule_service

# Valid Stellar-format address (56 chars)
OWNER = "G" + "A" * 55
WIFE = "G" + "B" * 55
SAVINGS = "G" + "C" * 55
BILLS = "G" + "D" * 55


class TestCreateRule:
    async def test_should_create_rule_when_valid_recipients(self, session: AsyncSession):
        # Arrange
        recipients = [
            {"address": WIFE, "label": "Wife", "percentage": 50},
            {"address": SAVINGS, "label": "Savings", "percentage": 30},
            {"address": BILLS, "label": "Bills", "percentage": 20},
        ]

        # Act
        result = await rule_service.create_rule(session, OWNER, recipients)

        # Assert
        assert result["is_active"] is True
        assert result["owner_address"] == OWNER
        assert len(result["recipients"]) == 3
        assert result["recipients"][0]["label"] == "Wife"
        assert result["recipients"][0]["percentage"] == 50

    async def test_should_reject_when_percentages_not_100(self, session: AsyncSession):
        # Arrange
        recipients = [
            {"address": WIFE, "label": "Wife", "percentage": 50},
            {"address": SAVINGS, "label": "Savings", "percentage": 30},
        ]

        # Act & Assert
        with pytest.raises(AppError, match="Percentages must sum to 100"):
            await rule_service.create_rule(session, OWNER, recipients)

    async def test_should_deactivate_old_rule_when_creating_new(self, session: AsyncSession):
        # Arrange
        recipients_v1 = [{"address": WIFE, "label": "Wife", "percentage": 100}]
        recipients_v2 = [
            {"address": WIFE, "label": "Wife", "percentage": 70},
            {"address": SAVINGS, "label": "Savings", "percentage": 30},
        ]

        # Act
        rule_v1 = await rule_service.create_rule(session, OWNER, recipients_v1)
        rule_v2 = await rule_service.create_rule(session, OWNER, recipients_v2)

        # Assert
        active = await rule_service.get_active_rule(session, OWNER)
        assert active["id"] == rule_v2["id"]
        assert len(active["recipients"]) == 2


class TestUpdateRule:
    async def test_should_update_recipients_when_owner_matches(self, session: AsyncSession):
        # Arrange
        recipients = [{"address": WIFE, "label": "Wife", "percentage": 100}]
        rule = await rule_service.create_rule(session, OWNER, recipients)

        new_recipients = [
            {"address": WIFE, "label": "Wife", "percentage": 60},
            {"address": SAVINGS, "label": "Savings", "percentage": 40},
        ]

        # Act
        updated = await rule_service.update_rule(session, rule["id"], OWNER, new_recipients)

        # Assert
        assert len(updated["recipients"]) == 2
        assert updated["recipients"][0]["percentage"] == 60

    async def test_should_reject_when_not_owner(self, session: AsyncSession):
        # Arrange
        recipients = [{"address": WIFE, "label": "Wife", "percentage": 100}]
        rule = await rule_service.create_rule(session, OWNER, recipients)
        other_user = "G" + "X" * 55

        # Act & Assert
        with pytest.raises(AppError, match="do not own"):
            await rule_service.update_rule(
                session, rule["id"], other_user, recipients
            )

    async def test_should_raise_not_found_when_invalid_id(self, session: AsyncSession):
        # Arrange
        recipients = [{"address": WIFE, "label": "Wife", "percentage": 100}]

        # Act & Assert
        with pytest.raises(NotFoundError):
            await rule_service.update_rule(session, "nonexistent-id", OWNER, recipients)


class TestGetActiveRule:
    async def test_should_return_none_when_no_rule(self, session: AsyncSession):
        # Act
        result = await rule_service.get_active_rule(session, OWNER)

        # Assert
        assert result is None

    async def test_should_return_active_rule(self, session: AsyncSession):
        # Arrange
        recipients = [{"address": WIFE, "label": "Wife", "percentage": 100}]
        await rule_service.create_rule(session, OWNER, recipients)

        # Act
        result = await rule_service.get_active_rule(session, OWNER)

        # Assert
        assert result is not None
        assert result["is_active"] is True
