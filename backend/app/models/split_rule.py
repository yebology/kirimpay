"""Split rule model — programmable auto-split configuration."""

import uuid
from datetime import datetime, timezone

from sqlalchemy import String, DateTime, Boolean, Integer, ForeignKey
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.core.database import Base


class SplitRule(Base):
    __tablename__ = "split_rules"

    id: Mapped[str] = mapped_column(
        String, primary_key=True, default=lambda: str(uuid.uuid4())
    )
    owner_address: Mapped[str] = mapped_column(
        String(56), nullable=False, index=True
    )
    is_active: Mapped[bool] = mapped_column(Boolean, default=True)
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), default=lambda: datetime.now(timezone.utc)
    )

    recipients: Mapped[list["SplitRecipient"]] = relationship(
        back_populates="split_rule", cascade="all, delete-orphan"
    )


class SplitRecipient(Base):
    __tablename__ = "split_recipients"

    id: Mapped[str] = mapped_column(
        String, primary_key=True, default=lambda: str(uuid.uuid4())
    )
    split_rule_id: Mapped[str] = mapped_column(
        String, ForeignKey("split_rules.id"), nullable=False
    )
    address: Mapped[str] = mapped_column(String(56), nullable=False)
    label: Mapped[str] = mapped_column(String(50), nullable=False)
    percentage: Mapped[int] = mapped_column(Integer, nullable=False)  # 0-100

    split_rule: Mapped["SplitRule"] = relationship(back_populates="recipients")
