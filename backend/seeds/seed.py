"""Seed database with demo data for hackathon presentation."""

import asyncio
from datetime import datetime, timezone, timedelta

from app.core.database import get_engine, Base, get_session_factory
from app.models import User, Transfer, SplitRule, SplitRecipient, CreditScore, SavingsVault

# Demo wallet addresses (Stellar testnet format)
DEMO_WALLET = "GBXYZ1234567890ABCDEFGHIJKLMNOPQRSTUVWXYZ123456789ABC"
WIFE_WALLET = "GABCD1234567890ABCDEFGHIJKLMNOPQRSTUVWXYZ123456789DEF"
VAULT_WALLET = "GVAULT234567890ABCDEFGHIJKLMNOPQRSTUVWXYZ123456789GHI"
BILLS_WALLET = "GBILL1234567890ABCDEFGHIJKLMNOPQRSTUVWXYZ123456789JKL"


async def seed_database():
    """Create tables and insert demo data."""
    engine = get_engine()
    session_factory = get_session_factory()

    # Create all tables
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.drop_all)
        await conn.run_sync(Base.metadata.create_all)

    async with session_factory() as session:
        # 1. Create demo user
        user = User(wallet_address=DEMO_WALLET)
        session.add(user)

        # 2. Create split rule
        rule = SplitRule(owner_address=DEMO_WALLET, is_active=True)
        rule.recipients = [
            SplitRecipient(address=WIFE_WALLET, label="Wife", percentage=50),
            SplitRecipient(address=VAULT_WALLET, label="Savings", percentage=30),
            SplitRecipient(address=BILLS_WALLET, label="Bills", percentage=20),
        ]
        session.add(rule)

        # 3. Create transfer history (6 months)
        now = datetime.now(timezone.utc)
        transfers = [
            Transfer(
                from_address=DEMO_WALLET,
                to_address=WIFE_WALLET,
                amount=1000,
                currency="kUSDC",
                status="completed",
                tx_hash="abc123def456789012345678901234567890123456789012345678901234",
                created_at=now - timedelta(days=30 * i),
            )
            for i in range(6)
        ]
        session.add_all(transfers)

        # 4. Create credit score
        credit = CreditScore(
            owner_address=DEMO_WALLET,
            score=720,
            total_transfers=6,
            consistency_pct=92,
            savings_ratio=30,
            max_loan_amount=3_500_000,
            eligible=True,
        )
        session.add(credit)

        # 5. Create savings vault
        vault = SavingsVault(
            owner_address=DEMO_WALLET,
            balance=4_950_000,
            target_amount=10_000_000,
            lock_until=datetime(2026, 12, 31, tzinfo=timezone.utc),
            yield_enabled=True,
        )
        session.add(vault)

        await session.commit()
        print("✅ Database seeded with demo data")
        print(f"   Demo wallet: {DEMO_WALLET}")
        print(f"   Split rule: 50% Wife, 30% Savings, 20% Bills")
        print(f"   Credit score: 720/1000 (Loan eligible)")
        print(f"   Savings vault: Rp4,950,000 / Rp10,000,000")


if __name__ == "__main__":
    asyncio.run(seed_database())
