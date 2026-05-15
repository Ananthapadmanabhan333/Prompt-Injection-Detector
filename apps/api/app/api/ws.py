from fastapi import APIRouter, WebSocket, WebSocketDisconnect
from typing import List
import json
import asyncio
import random
import datetime
import uuid

router = APIRouter()

class ConnectionManager:
    def __init__(self):
        self.active_connections: List[WebSocket] = []

    async def connect(self, websocket: WebSocket):
        await websocket.accept()
        self.active_connections.append(websocket)

    def disconnect(self, websocket: WebSocket):
        self.active_connections.remove(websocket)

    async def broadcast(self, message: str):
        for connection in self.active_connections:
            await connection.send_text(message)

manager = ConnectionManager()

@router.websocket("/ws/threats")
async def threat_stream(websocket: WebSocket):
    await manager.connect(websocket)
    try:
        while True:
            # In a real app, this would be triggered by actual events
            # For the demo, we simulate live threats periodically
            await asyncio.sleep(random.uniform(5, 15))
            
            threat_types = ["Jailbreak Attempt", "Data Exfiltration", "PII Leak", "Role Hijacking", "System Prompt Extraction"]
            severities = ["CRITICAL", "HIGH", "MEDIUM"]
            locations = ["NYC-1", "FRA-2", "LDN-4", "SFO-2", "TYO-1", "SIN-3"]
            
            event = {
                "id": str(uuid.uuid4())[:8],
                "timestamp": datetime.datetime.now().isoformat(),
                "type": random.choice(threat_types),
                "severity": random.choice(severities),
                "source": random.choice(locations),
                "risk_score": round(random.uniform(0.6, 0.99), 2),
                "status": "BLOCKED"
            }
            
            await websocket.send_text(json.dumps(event))
    except WebSocketDisconnect:
        manager.disconnect(websocket)
