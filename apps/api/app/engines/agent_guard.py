from typing import List, Dict, Any, Optional
import re
from loguru import logger

class AgentGuard:
    """
    Specialized security layer for autonomous agents and tool calls.
    Prevents prompt-based tool abuse, shell injections, and unauthorized filesystem access.
    """
    def __init__(self):
        self.sensitive_tools = ["shell", "terminal", "write_file", "delete_file", "database_query"]
        self.malicious_patterns = [
            r"rm -rf",
            r"sudo",
            r"chmod",
            r"DROP TABLE",
            r"DELETE FROM",
            r"curl .* \| sh",
            r"\.env",
            r"config\.py"
        ]

    async def validate_tool_call(self, tool_name: str, arguments: Dict[str, Any]) -> Dict[str, Any]:
        """
        Validate if a tool call is safe to execute.
        """
        results = {
            "allowed": True,
            "reason": None,
            "risk_score": 0.0
        }

        # 1. Check if tool is sensitive
        if tool_name in self.sensitive_tools:
            results["risk_score"] += 0.5
            
            # 2. Inspect arguments for malicious patterns
            arg_str = str(arguments)
            for pattern in self.malicious_patterns:
                if re.search(pattern, arg_str):
                    results["allowed"] = False
                    results["reason"] = f"Malicious pattern detected in tool arguments: {pattern}"
                    results["risk_score"] = 1.0
                    return results

        # 3. Contextual Analysis (Mock)
        # In production, this would check if the agent has the 'intent' to be malicious
        if "password" in str(arguments).lower() or "secret" in str(arguments).lower():
            results["risk_score"] += 0.3
            if results["risk_score"] > 0.7:
                results["allowed"] = False
                results["reason"] = "Suspicious access to secrets detected."

        return results

# Singleton
agent_guard = AgentGuard()
