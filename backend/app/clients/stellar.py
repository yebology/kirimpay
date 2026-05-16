"""Stellar SDK client — Horizon + Soroban RPC interactions."""

from stellar_sdk import Keypair, Network, Server, TransactionBuilder
from stellar_sdk import SorobanServer

from app.core.config import settings


class StellarClient:
    """Client for interacting with Stellar network and Soroban contracts."""

    def __init__(self):
        self.horizon_url = settings.stellar_horizon_url
        self.rpc_url = settings.stellar_rpc_url
        self.network_passphrase = settings.stellar_network_passphrase

    def get_horizon(self) -> Server:
        return Server(self.horizon_url)

    def get_soroban(self) -> SorobanServer:
        return SorobanServer(self.rpc_url)

    async def get_balance(self, wallet_address: str) -> dict:
        """Get token balances for a wallet. Mock for hackathon."""
        # TODO: Query actual Stellar balances via Horizon
        return {"kUSDC": 2000, "kIDRX": 0}

    async def submit_transfer(
        self,
        from_secret: str,
        to_address: str,
        amount: int,
        token_contract: str,
    ) -> str:
        """
        Submit a token transfer on Stellar.
        Returns transaction hash.
        Mock for hackathon — returns fake tx hash.
        """
        # TODO: Build and submit actual Soroban token transfer
        import hashlib
        import time
        fake_hash = hashlib.sha256(f"{from_secret}{to_address}{amount}{time.time()}".encode()).hexdigest()[:64]
        return fake_hash

    async def invoke_split_contract(
        self,
        owner_address: str,
        rule_id: str,
        token_contract: str,
        amount: int,
    ) -> str:
        """
        Invoke the split contract to execute auto-split.
        Returns transaction hash.
        Mock for hackathon.
        """
        # TODO: Build Soroban contract invocation for split execution
        import hashlib
        import time
        fake_hash = hashlib.sha256(f"split_{owner_address}_{rule_id}_{amount}_{time.time()}".encode()).hexdigest()[:64]
        return fake_hash


# Singleton instance
stellar_client = StellarClient()
