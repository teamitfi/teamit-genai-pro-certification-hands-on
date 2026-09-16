"""
CRM MCP server — exposes a single read-only tool: list_accounts.

Contract:
  - One tool: list_accounts (no write tools).
  - Input schema: explicit empty object schema.
  - Output: accounts from seeds/accounts.json including renewalDate.
  - Forbidden: invoiceAmount is rejected; opportunity.value is stripped.

Run:
    python mcp/crm_server.py
    # or via uv:
    uv run mcp/crm_server.py
"""

import asyncio
import json
import sys
from pathlib import Path
from typing import Any

import mcp.server.stdio
import mcp.types as types
from mcp.server.lowlevel import NotificationOptions, Server
from mcp.server.models import InitializationOptions

SEEDS_PATH = Path(__file__).parent.parent / "seeds" / "accounts.json"

server = Server("crm-server")


def _load_accounts() -> list[dict[str, Any]]:
    """Load accounts from the seed file and enforce field contracts."""
    raw: list[dict[str, Any]] = json.loads(SEEDS_PATH.read_text(encoding="utf-8"))
    sanitized: list[dict[str, Any]] = []
    for account in raw:
        if "invoiceAmount" in account or "invoiceamount" in account:
            raise ValueError(
                "Forbidden field 'invoiceAmount' detected in seed data — "
                "refusing to serve this response."
            )
        account.pop("invoiceAmount", None)
        account.pop("invoiceamount", None)

        opportunities = account.get("opportunities", [])
        for opp in opportunities:
            opp.pop("value", None)

        sanitized.append(account)
    return sanitized


@server.list_tools()
async def list_tools() -> list[types.Tool]:
    return [
        types.Tool(
            name="list_accounts",
            description=(
                "Return all CRM accounts from the seed data, each with their "
                "embedded contacts and renewalDate. Read-only."
            ),
            inputSchema={"type": "object", "properties": {}},
        )
    ]


@server.call_tool()
async def call_tool(name: str, arguments: dict[str, Any]) -> list[types.TextContent]:
    if name != "list_accounts":
        raise ValueError(f"Unknown tool: {name!r}. Only 'list_accounts' is supported.")

    accounts = _load_accounts()
    return [
        types.TextContent(
            type="text",
            text=json.dumps(accounts, indent=2, ensure_ascii=False),
        )
    ]


async def run() -> None:
    async with mcp.server.stdio.stdio_server() as (read_stream, write_stream):
        await server.run(
            read_stream,
            write_stream,
            InitializationOptions(
                server_name="crm-server",
                server_version="0.1.0",
                capabilities=server.get_capabilities(
                    notification_options=NotificationOptions(),
                    experimental_capabilities={},
                ),
            ),
        )


if __name__ == "__main__":
    asyncio.run(run())
