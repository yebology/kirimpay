"""Application configuration loaded from environment variables."""

from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    # Server
    app_port: int = 8000
    allowed_origins: str = "http://localhost:3000"

    # Database
    postgres_user: str = "kirimpay"
    postgres_password: str = "kirimpay_secret"
    postgres_db: str = "kirimpay_db"
    db_host: str = "localhost"
    db_port: int = 5432

    # Stellar
    stellar_rpc_url: str = "https://soroban-testnet.stellar.org"
    stellar_horizon_url: str = "https://horizon-testnet.stellar.org"
    stellar_network_passphrase: str = "Test SDF Network ; September 2015"

    # Contract IDs
    split_contract_id: str = ""
    credit_contract_id: str = ""
    savings_contract_id: str = ""
    escrow_contract_id: str = ""

    # Mock tokens
    kusdc_contract_id: str = ""
    kidrx_contract_id: str = ""

    # Agent
    agent_secret_key: str = ""

    # Exchange rate (mock)
    mock_exchange_rate: int = 16500

    @property
    def database_url(self) -> str:
        return (
            f"postgresql+asyncpg://{self.postgres_user}:{self.postgres_password}"
            f"@{self.db_host}:{self.db_port}/{self.postgres_db}"
        )

    @property
    def cors_origins(self) -> list[str]:
        return [o.strip() for o in self.allowed_origins.split(",")]

    class Config:
        env_file = ".env"
        env_file_encoding = "utf-8"


settings = Settings()
