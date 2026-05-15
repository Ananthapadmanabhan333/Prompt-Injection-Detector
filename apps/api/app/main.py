from fastapi import FastAPI, BackgroundTasks
from fastapi.middleware.cors import CORSMiddleware
from app.api import routes, ws
from app.middleware.firewall import AegisFirewallMiddleware
from loguru import logger

app = FastAPI(
    title="Aegis Sentinel OS API",
    description="Enterprise-grade AI Security Platform API",
    version="1.0.0"
)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Security Middleware
app.add_middleware(AegisFirewallMiddleware)

# Routes
app.include_router(routes.router)
app.include_router(ws.router)

@app.on_event("startup")
async def startup_event():
    logger.info("Aegis Sentinel OS starting up...")
    # Initialize engines, connect to DBs, etc.

@app.on_event("shutdown")
async def shutdown_event():
    logger.info("Aegis Sentinel OS shutting down...")

@app.get("/health")
async def health():
    return {"status": "operational", "version": "1.0.0"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
