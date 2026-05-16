"""Application-wide constants for KirimPay backend."""

# Transfer statuses
TRANSFER_STATUS_PENDING = "pending"
TRANSFER_STATUS_COMPLETED = "completed"
TRANSFER_STATUS_FAILED = "failed"

# Credit scoring
MIN_CREDIT_SCORE_FOR_LOAN = 600
MIN_MONTHS_FOR_CREDIT = 3
MAX_LOAN_AMOUNT = 5_000_000  # in kIDRX

# Credit tiers
CREDIT_TIERS = [
    {"min": 0, "max": 299, "label": "Building"},
    {"min": 300, "max": 499, "label": "Fair"},
    {"min": 500, "max": 699, "label": "Good"},
    {"min": 700, "max": 849, "label": "Very Good"},
    {"min": 850, "max": 1000, "label": "Excellent"},
]

# Supported currencies
SUPPORTED_CURRENCIES = ["kUSDC", "kIDRX", "MYR", "SGD", "IDR"]

# Mock exchange rate (1 kUSDC = 16,500 kIDRX)
DEFAULT_EXCHANGE_RATE = 16_500

# Stellar network fee (USD equivalent)
STELLAR_FEE_USD = 0.00001

# App version
APP_VERSION = "0.1.0"
