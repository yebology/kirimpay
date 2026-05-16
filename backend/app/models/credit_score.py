"""Credit score model — on-chain reputation derived from transfer history."""

import uuid
from datetime import datetime, timezone

from sqlalchemy import String, DateTime, Integer, Boolean
from sqlalchemy.orm import Mapped, mapped_column

from app.core.database import Base


class CreditScore(Base):
    __tablename__ = "credit_scores"

    id: Mapped[str] = mapped_column(
        String, primary_key=True, default=lambda: str(uuid.uuid4())
    )
    owner_address: Mapped[str] = mapped_column(
        String(56), unique=True, nullable=False, index=True
    )
    score: Mapped[int] = mapped_column(Integer, nullable=False, default=0)  # 0-1000
    total_transfers: Mapped[int] = mapped_column(Integer, nullable=False, default=0)
    consistency_pct: Mapped[int] = mapped_column(Integer, nullable=False, default=0)  # 0-100
    savings_ratio: Mapped[int] = mapped_column(Integer, nullable=False, default=0)  # 0-100
    max_loan_amount: Mapped[int] = mapped_column(Integer, nullable=False, default=0)
    eligible: Mapped[bool] = mapped_column(Boolean, default=False)
    last_updated: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), default=lambda: datetime.now(timezone.utc)
    )
