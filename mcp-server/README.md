# Twiggy Genie MCP Server

Model Context Protocol server exposing Twiggy Genie capabilities to AI clients
over the Streamable HTTP transport at `POST /mcp`.

Design rule: this service contains **no commerce business logic**. Every tool
delegates to the backend API (`BACKEND_URL`) through `src/services/backendClient.ts`,
so restaurants, menus, carts, and orders stay implemented once, in the backend.

## Scripts

- `npm run dev` — watch-mode server on `MCP_PORT` (default 4001).
- `npm run build` / `npm start` — compile and run.
- `npm run typecheck` — strict type-check.

## Authentication integration points

- `src/middleware/authenticate.ts` runs before the `/mcp` router. When
  `MCP_AUTH_TOKEN` is set, requests must carry
  `Authorization: Bearer <token>`. Swap the comparison for JWT verification
  when backend auth lands; the authenticated context is attached to
  `res.locals.auth` and flows into tool handlers.

## Tools

- `get_health` — backend health via `GET /api/health`. Additional commerce
  tools (restaurant discovery, menu, cart, order) will be registered in
  `src/mcp/tools/` and will call backend endpoints the same way.

## Session model

Stateful Streamable HTTP sessions: initialize via JSON-RPC `initialize`, reuse
the returned `mcp-session-id` header for subsequent requests, and terminate
with `DELETE /mcp`.
