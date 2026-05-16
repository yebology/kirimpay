"""Wallet-based authentication utilities."""

from stellar_sdk import Keypair

from app.core.exceptions import UnauthorizedError


def verify_wallet_address(wallet_address: str) -> str:
    """
    Validate that a wallet address is a valid Stellar public key.
    Returns the address if valid, raises UnauthorizedError otherwise.
    """
    try:
        Keypair.from_public_key(wallet_address)
        return wallet_address
    except Exception:
        raise UnauthorizedError("Invalid Stellar wallet address")
