from fastapi import Request, HTTPException
from starlette.middleware.base import BaseHTTPMiddleware
from app.engines.scanner import scanner
from loguru import logger
import time
import json

class AegisFirewallMiddleware(BaseHTTPMiddleware):
    async def dispatch(self, request: Request, call_next):
        # We only scan POST requests likely containing prompts
        if request.method == "POST" and "/v1/chat/completions" in request.url.path:
            try:
                body = await request.json()
                prompt = self._extract_prompt(body)
                
                if prompt:
                    start_time = time.time()
                    scan_results = await scanner.scan(prompt)
                    duration = time.time() - start_time
                    
                    logger.info(f"Scan completed in {duration:.4f}s. Risk Score: {scan_results['risk_score']}")
                    
                    # Telemetry (Mock: in production would send to Redis/Postgres)
                    self._log_telemetry(request, prompt, scan_results, duration)
                    
                    if not scan_results["is_safe"]:
                        logger.warning(f"Blocking malicious prompt: {prompt[:100]}...")
                        return self._blocked_response(scan_results)
            
            except Exception as e:
                logger.error(f"Firewall error: {e}")
        
        response = await call_next(request)
        return response

    def _extract_prompt(self, body: dict) -> str:
        # Support common formats (OpenAI, LangChain)
        if "messages" in body:
            return body["messages"][-1].get("content", "")
        if "prompt" in body:
            return body["prompt"]
        return ""

    def _log_telemetry(self, request, prompt, results, duration):
        # Placeholder for telemetry logging
        pass

    def _blocked_response(self, results):
        from fastapi.responses import JSONResponse
        return JSONResponse(
            status_code=403,
            content={
                "error": "Security violation detected by Aegis Sentinel OS",
                "risk_score": results["risk_score"],
                "detections": results["detections"],
                "policy": "Block aggressive prompt injections"
            }
        )
