# Twiggy Genie

AI-powered food ordering platform: React + Vite frontend, Express +
TypeScript backend (PostgreSQL via Prisma), and an MCP server exposing
ordering capabilities to AI clients over Streamable HTTP.

## Repository layout

- `frontend/` — React + Vite + JavaScript + Tailwind CSS (Phase 1 UI with
  mock data; API wiring arrives in a later task).
- `backend/` — Node.js + Express + TypeScript API with Prisma + PostgreSQL.
- `mcp-server/` — Official `@modelcontextprotocol/sdk` server at `/mcp`
  (Streamable HTTP) that reuses backend services over HTTP.
- `.kiro/steering/` — Project context documents (stack, rules, roadmap).

## Local development

Run each service in its own terminal:

```bash
# Frontend (http://localhost:5173)
cd frontend
npm install
npm run dev

# Backend (http://localhost:4000) — requires PostgreSQL for migrations
cd backend
npm install
cp .env.example .env
npm run dev

# MCP server (http://localhost:4001/mcp)
cd mcp-server
npm install
cp .env.example .env
npm run dev
```

Secrets live in `.env` files that are git-ignored; commit only the
`.env.example` files (backend `DATABASE_URL`, `MCP_AUTH_TOKEN`, etc.).

## Deploying the frontend on Vercel

1. Push this repository to GitHub.
2. In Vercel: Add New → Project → import the repo.
3. Root Directory: `frontend`. Framework preset: Vite.
   Build Command: `npm run build`. Output Directory: `dist`.
4. `frontend/vercel.json` rewrites every path to `index.html`, so client-side
   routes (`/explore`, `/orders/tgw-1001`, …) survive refresh and direct
   links on Vercel's static hosting.
5. Environment variables (set when the API wiring task lands):
   `VITE_API_URL` (backend base URL), `VITE_MCP_URL` (MCP endpoint).

The backend and MCP server are Node processes and are not part of the
Vercel static deployment; host them on a free Node host (e.g. Render,
Railway, or Fly free tiers) and point the frontend env vars at those URLs.
