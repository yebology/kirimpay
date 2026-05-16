"""Unit tests for credit scoring service."""

import pytest
from sqlalchemy.ext.asyncio import AsyncSession

from app.services import credit_scoring
from app.repositories import transfer as transfer_repo

OWNER = "G" + "A" * 55
WIFE = "G" + "B" * 55


class TestCalculateScore:
    async def test_should_return_zero_when_no_transfers(self, session: AsyncSession):
        # Act
        result = await credit_scoring.calculate_score(session, OWNER)

        # Assert
        assert result["score"] == 0
        assert result["total_transfers"] == 0
        assert result["eligible"] is False

    async def test_should_calculate_score_from_consistent_transfers(self, session: AsyncSession):
        # Arrange — 6 consistent transfers of 1000 kUSDC
        for i in range(6):
            await transfer_repo.create(
                session=session,
                from_address=OWNER,
                to_address=WIFE,
                amount=1000,
                currency="kUSDC",
                split_rule_id="rule-1",
            )
            # Mark as completed
            transfers = await transfer_repo.find_by_address(session, OWNER)
            for t in transfers:
                if t.status == "pending":
                    await transfer_repo.update_status(session, t.id, "completed")

        # Act
        result = await credit_scoring.calculate_score(session, OWNER)

        # Assert
        assert result["score"] > 0
        assert result["total_transfers"] == 6
        assert result["consistency_pct"] > 80  # Very consistent amounts

    async def test_should_not_be_eligible_when_score_below_threshold(self, session: AsyncSession):
        # Arrange — only 1 transfer (low frequency score)
        await transfer_repo.create(
            session=session,
            from_address=OWNER,
            to_address=WIFE,
            amount=100,
            currency="kUSDC",
            split_rule_id="rule-1",
        )
        transfers = await transfer_repo.find_by_address(session, OWNER)
        await transfer_repo.update_status(session, transfers[0].id, "completed")

        # Act
        result = await credit_scoring.calculate_score(session, OWNER)

        # Assert
        assert result["eligible"] is False
        assert result["max_loan_amount"] == 0

    async def test_should_ignore_pending_transfers(self, session: AsyncSession):
        # Arrange — create transfers but leave them pending
        for _ in range(6):
            await transfer_repo.create(
                session=session,
                from_address=OWNER,
                to_address=WIFE,
                amount=1000,
                currency="kUSDC",
            )

        # Act
        result = await credit_scoring.calculate_score(session, OWNER)

        # Assert — pending transfers should not count
        assert result["score"] == 0
        assert result["total_transfers"] == 0

    async def test_should_give_higher_score_for_consistent_amounts(self, session: AsyncSession):
        # Arrange — consistent amounts (1000 each)
        for _ in range(4):
            t = await transfer_repo.create(
                session=session,
                from_address=OWNER,
                to_address=WIFE,
                amount=1000,
                currency="kUSDC",
                split_rule_id="rule-1",
            )
            await transfer_repo.update_status(session, t.id, "completed")

        consistent_result = await credit_scoring.calculate_score(session, OWNER)

        # Clean up for second test
        # Create a different user with inconsistent amounts
        other_owner = "G" + "Z" * 55
        amounts = [100, 5000, 200, 8000]
        for amt in amounts:
            t = await transfer_repo.create(
                session=session,
                from_address=other_owner,
                to_address=WIFE,
                amount=amt,
                currency="kUSDC",
                split_rule_id="rule-1",
            )
            await transfer_repo.update_status(session, t.id, "completed")

        inconsistent_result = await credit_scoring.calculate_score(session, other_owner)

        # Assert — consistent should score higher on consistency metric
        assert consistent_result["consistency_pct"] > inconsistent_result["consistency_pct"]
