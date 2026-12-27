# Twiggy Genie — Product Context

Twiggy Genie is an AI-powered food ordering platform. Restaurants can be discovered and browsed, customers build carts, place and track orders, and an AI ordering assistant (Gemini via the Vercel AI SDK) helps users order through natural conversation. The platform also exposes an MCP server so AI clients can interact with ordering capabilities through the Model Context Protocol.

## Target Capabilities (Roadmap)

1. Restaurant discovery: browse and search restaurants, view menus and dishes.
2. Food ordering: add items to a cart, place orders, view order history.
3. Secure carts: authenticated cart persistence per user (JWT-protected).
4. Order tracking: live status of orders from placement to delivery.
5. MCP server: official MCP TypeScript SDK exposing ordering tools/resources to AI clients.
6. AI ordering assistant: conversational assistant powered by Gemini through the Vercel AI SDK.

## Build Order

- Phase 1: Frontend only, built against mock data.
- Phase 2: Backend — Node.js + Express + TypeScript, PostgreSQL via Prisma, JWT + bcrypt auth.
- Phase 3: MCP server and Gemini AI assistant integration.
- Phase 4: Free-tier hosting and deployment.

Do not start a phase until the user explicitly requests it.
