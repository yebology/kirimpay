"""Pydantic response schemas for API serialization."""

from datetime import datetime
from typing import Any

from pydantic import BaseModel


class ApiResponse(BaseModel):
    """Standardized API response envelope."""
    success: bool
    data: Any | None = None
    error: str | None = None


class RecipientResponse(BaseModel):
    id: str
    address: str
    label: str
    percentage: int


class SplitRuleResponse(BaseModel):
    id: str
    owner_address: str
    recipients: list[RecipientResponse]
    is_active: bool
    created_at: datetime


class TransferResponse(BaseModel):
    id: str
    from_address: str
    to_address: str
    amount: int
    currency: str
    status: str
    tx_hash: str | None
    split_rule_id: str | None
    created_at: datetime


class CreditScoreResponse(BaseModel):
    score: int
    total_transfers: int
    consistency_pct: int
    savings_ratio: int
    max_loan_amount: int
    eligible: bool
    last_updated: datetime


class SavingsVaultResponse(BaseModel):
    id: str
    owner_address: str
    balance: int
    target_amount: int
    lock_until: datetime
    yield_enabled: bool
    created_at: datetime


class ExchangeRateResponse(BaseModel):
    from_currency: str
    to_currency: str
    rate: int
    timestamp: datetime


class HealthResponse(BaseModel):
    status: str
    version: str
