# Twiggy Genie — Technology Stack

## Frontend (`frontend/`)
- React with Vite, plain JavaScript (JSX), no TypeScript on the frontend.
- Tailwind CSS v4 via the `@tailwindcss/vite` plugin; responsive layouts for desktop, tablet, and mobile.
- Lucide React for icons; React Router for routing.

## Backend (`backend/`)
- Node.js + Express + TypeScript.
- PostgreSQL with Prisma ORM (schema and migrations under `backend/prisma`).
- Authentication planned as JWT (`jsonwebtoken`) with bcrypt password hashing.
- Centralized error handling, validators, services, controllers, and route layers.

## MCP server (`mcp-server/`)
- Official `@modelcontextprotocol/sdk`.
- Streamable HTTP transport exposed at `/mcp`, bearer-token auth integration point.
- Delegates all business logic to the backend over HTTP (`backendClient`); never reimplements commerce rules.

## AI (planned)
- Vercel AI SDK with Google Gemini provider using a free-eligible API tier.

## Constraints
- Free tiers only: no paid libraries, paid APIs, or paid hosting.
- Keep dependencies minimal; add one only when the approved stack or the current task requires it.
- Prefer Vite defaults (npm scripts) for running and building the frontend.

## Conventions
- Reusable React components with a clean folder structure:
  - `src/components` for reusable UI components (common, landing, layout, restaurants, dashboard, genie),
  - `src/pages` for route-level pages,
  - `src/layouts` for app shells,
  - `src/context` + `src/hooks` for shared state such as the cart,
  - `src/data` for Phase 1 mock data,
  - `src/services` for API integration as it lands.
- No placeholder pages, no broken imports, no console errors.
