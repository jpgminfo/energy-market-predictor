import os

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv
from api.routers import prices, supply_demand
from pipeline.scheduler.jobs import setup_scheduler
from contextlib import asynccontextmanager

load_dotenv()

def _parse_origins() -> list[str]:
    raw = os.getenv("CORS_ORIGINS", "http://localhost:3000")
    origins = [o.strip() for o in raw.split(",") if o.strip()]
    return origins or ["http://localhost:3000"]

@asynccontextmanager
async def lifespan(app: FastAPI):
    if os.getenv("ENABLE_SCHEDULER") == "1":
        setup_scheduler()
    yield


app = FastAPI(
    title="Energy Market Predictor API",
    version="0.1.0",
    lifespan=lifespan,
)

# Allow Next.js frontend to call this API
app.add_middleware(
    CORSMiddleware,
    allow_origins=_parse_origins(),
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(prices.router)
app.include_router(supply_demand.router)

@app.get("/health")
async def health():
    return {"status": "ok"}
