# Twiggy Genie Backend

Express + TypeScript API. This phase contains the server skeleton only:
routing, controllers, services, middleware and validators are wired, with no
database yet (Prisma arrives in a later task).

## Scripts

- `npm run dev` — start the dev server with watch reload (`tsx watch`).
- `npm run build` — compile TypeScript to `dist/`.
- `npm start` — run the compiled build.
- `npm run typecheck` — type-check without emitting.

## Endpoints

- `GET /health` — service health payload.

Centralized error handling returns JSON `{ "error": { "message", "statusCode" } }`
for unknown routes and thrown `ApiError`s.

## Environment

Copy `.env.example` to `.env`. Supported variables: `PORT`, `NODE_ENV`,
`CORS_ORIGIN` (frontend origin allowed by CORS).

## Database (Prisma + PostgreSQL)

- Schema: `prisma/schema.prisma` (User, Restaurant, Dish, Cart, CartItem,
  Order, OrderItem, OrderStatusHistory, OrderConfirmation).
- Initial migration SQL: `prisma/migrations/20260101000000_init/migration.sql`.
- Set `DATABASE_URL` in `.env`, then run:
  - `npm run db:migrate` — apply migrations in development.
  - `npm run db:deploy` — apply migrations in production-style environments.
  - `npm run db:check` — probe connectivity and count public tables.
  - `npm run prisma:generate` — regenerate the client after schema edits.
