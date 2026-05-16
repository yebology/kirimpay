"""Custom application exceptions."""


class AppError(Exception):
    """Base application error with HTTP status code."""

    def __init__(self, message: str, status_code: int = 400):
        self.message = message
        self.status_code = status_code
        super().__init__(message)


class NotFoundError(AppError):
    """Resource not found."""

    def __init__(self, message: str = "Resource not found"):
        super().__init__(message, status_code=404)


class UnauthorizedError(AppError):
    """Authentication required or failed."""

    def __init__(self, message: str = "Unauthorized"):
        super().__init__(message, status_code=401)


class InsufficientFundsError(AppError):
    """User does not have enough balance."""

    def __init__(self, message: str = "Insufficient funds"):
        super().__init__(message, status_code=400)


class ContractError(AppError):
    """Smart contract invocation failed."""

    def __init__(self, message: str = "Contract execution failed"):
        super().__init__(message, status_code=502)
