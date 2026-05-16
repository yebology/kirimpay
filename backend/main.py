"""KirimPay Backend — FastAPI application entry point."""

from contextlib import asynccontextmanager

from fastapi import FastAPI

from app.api.middleware import setup_middleware
from app.api.routes import api_router
from app.core.config import settings
from app.core.database import get_engine, Base


@asynccontextmanager
async def lifespan(app: FastAPI):
    """Application lifespan — startup and shutdown events."""
    # Startup: create tables (dev only — use Alembic in production)
    engine = get_engine()
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)
    yield
    # Shutdown: dispose engine
    await engine.dispose()


app = FastAPI(
    title="KirimPay API",
    description="Programmable remittance for Indonesian migrant workers",
    version="0.1.0",
    lifespan=lifespan,
)

# Setup CORS and exception handlers
setup_middleware(app)

# Register all routes
app.include_router(api_router)


if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=settings.app_port, reload=True)
