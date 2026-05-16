"""Savings vault model — time-locked savings with optional yield."""

import uuid
from datetime import datetime, timezone

from sqlalchemy import String, DateTime, Integer, Boolean
from sqlalchemy.orm import Mapped, mapped_column

from app.core.database import Base


class SavingsVault(Base):
    __tablename__ = "savings_vaults"

    id: Mapped[str] = mapped_column(
        String, primary_key=True, default=lambda: str(uuid.uuid4())
    )
    owner_address: Mapped[str] = mapped_column(
        String(56), unique=True, nullable=False, index=True
    )
    balance: Mapped[int] = mapped_column(Integer, nullable=False, default=0)
    target_amount: Mapped[int] = mapped_column(Integer, nullable=False, default=0)
    lock_until: Mapped[datetime] = mapped_column(DateTime(timezone=True), nullable=False)
    yield_enabled: Mapped[bool] = mapped_column(Boolean, default=False)
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), default=lambda: datetime.now(timezone.utc)
    )
