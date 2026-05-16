"""Transfer model — remittance transaction record."""

import uuid
from datetime import datetime, timezone

from sqlalchemy import String, DateTime, Integer, ForeignKey
from sqlalchemy.orm import Mapped, mapped_column

from app.core.database import Base


class Transfer(Base):
    __tablename__ = "transfers"

    id: Mapped[str] = mapped_column(
        String, primary_key=True, default=lambda: str(uuid.uuid4())
    )
    from_address: Mapped[str] = mapped_column(String(56), nullable=False, index=True)
    to_address: Mapped[str] = mapped_column(String(56), nullable=False)
    amount: Mapped[int] = mapped_column(Integer, nullable=False)  # in smallest unit
    currency: Mapped[str] = mapped_column(String(10), nullable=False)  # kUSDC or kIDRX
    status: Mapped[str] = mapped_column(
        String(20), nullable=False, default="pending"
    )  # pending, completed, failed
    tx_hash: Mapped[str | None] = mapped_column(String(64), nullable=True)
    split_rule_id: Mapped[str | None] = mapped_column(
        String, ForeignKey("split_rules.id"), nullable=True
    )
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), default=lambda: datetime.now(timezone.utc)
    )
