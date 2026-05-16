"""Pydantic request schemas for API validation."""

from datetime import datetime

from pydantic import BaseModel, Field


class RecipientInput(BaseModel):
    address: str = Field(..., min_length=56, max_length=56)
    label: str = Field(..., min_length=1, max_length=50)
    percentage: int = Field(..., ge=1, le=100)


class CreateSplitRuleRequest(BaseModel):
    recipients: list[RecipientInput] = Field(..., min_length=1, max_length=10)


class UpdateSplitRuleRequest(BaseModel):
    recipients: list[RecipientInput] = Field(..., min_length=1, max_length=10)


class TransferRequest(BaseModel):
    amount: int = Field(..., gt=0)
    currency: str = Field(default="kUSDC", pattern="^(kUSDC|kIDRX)$")


class CreateSavingsVaultRequest(BaseModel):
    target_amount: int = Field(..., gt=0)
    lock_until: datetime


class AgenticConfigRequest(BaseModel):
    amount: int = Field(..., gt=0)
    currency: str = Field(default="MYR", pattern="^(MYR|SGD)$")
    window_start: int = Field(..., ge=1, le=28)
    window_end: int = Field(..., ge=1, le=28)
    strategy: str = Field(default="above_average", pattern="^(above_average|highest_in_window)$")
