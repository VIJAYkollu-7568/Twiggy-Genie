# Twiggy Genie 🍽️

### AI-powered food ordering with natural-language conversations and MCP

> **Live Demo:** [Add your hosted application URL
> here](https://your-live-demo-url.com)\
> **Frontend:** \[Add frontend deployment URL\]\
> **Backend API:** \[Add backend deployment URL\]\
> **MCP Endpoint:** `https://your-backend-domain.com/mcp`

Twiggy Genie is an AI-assisted food-ordering platform designed to let
people discover restaurants, explore menus, manage a cart, and place or
track orders through natural-language conversations. It combines a
food-commerce backend, a Model Context Protocol (MCP) server, and a
web-based AI assistant.

**Project status:** Update the deployment links and feature status below
to reflect what is currently implemented in the public repository. Do
not describe planned functionality as completed.

------------------------------------------------------------------------

## Table of contents

-   [Overview](#overview)
-   [Problem and solution](#problem-and-solution)
-   [Key capabilities](#key-capabilities)
-   [Technology stack](#technology-stack)
-   [System architecture](#system-architecture)
-   [Architecture flow](#architecture-flow)
-   [Natural-language ordering flow](#natural-language-ordering-flow)
-   [MCP tools](#mcp-tools)
-   [Data model](#data-model)
-   [Security and safety](#security-and-safety)
-   [API overview](#api-overview)
-   [Project structure](#project-structure)
-   [Getting started](#getting-started)
-   [Environment variables](#environment-variables)
-   [Testing and evaluation](#testing-and-evaluation)
-   [Deployment](#deployment)
-   [Limitations and future
    improvements](#limitations-and-future-improvements)
-   [Author](#author)

------------------------------------------------------------------------

## Overview

Twiggy Genie brings conversational AI into the food-ordering experience.
Instead of navigating multiple screens and filters, a user can express
an intent such as:

> "Find vegetarian restaurants near me, show meals under ₹300, and add a
> paneer dish to my cart."

The assistant interprets the request, obtains relevant restaurant and
menu information through backend tools, and presents the results. The
user remains in control of cart changes and order placement.

The platform is designed around three main components:

1.  **Commerce backend** --- manages restaurants, menus, carts, orders,
    and order status.
2.  **MCP server** --- exposes controlled food-ordering operations as
    tools that an MCP-compatible AI client can call.
3.  **Genie web application** --- provides the user interface for
    conversational ordering, cart visibility, and order updates.

## Problem and solution

### Problem

Traditional food-ordering flows often require users to search, apply
filters, open restaurant pages, compare dishes, and manually manage each
step. This can be cumbersome when a request contains several
constraints, such as cuisine, dietary preference, allergens, location,
and budget.

### Solution

Twiggy Genie uses a conversational interface backed by structured
commerce operations. The AI can help interpret the request and choose
relevant tools, while the backend remains responsible for validating
data and enforcing business rules.

**Important design principle:** The AI proposes actions; the backend
validates and executes them. The language model is not the source of
truth for prices, availability, user ownership, or order state.

## Key capabilities

The following list describes the intended product scope. Mark each item
as implemented only when it is available and tested in the repository.

-   Natural-language restaurant and dish discovery.
-   Restaurant menus and dish details.
-   User-specific shopping cart.
-   Cart preview before order submission.
-   Explicit user confirmation before placing an order.
-   Order history, tracking, and cancellation where supported.
-   MCP tools for restaurant search and order operations.
-   Dietary, allergen, and budget checks enforced by backend logic.
-   Multi-turn conversations that ask a clarifying question when
    required.
-   Simulated order-status progression for demonstration and testing.

## Technology stack

The planned implementation uses the following stack. Adjust this table
if the repository uses different libraries or services.

  -----------------------------------------------------------------------
  Layer                               Technology
  ----------------------------------- -----------------------------------
  Frontend                            React, Vite, JavaScript, Tailwind
                                      CSS

  Backend                             Node.js, Express, TypeScript

  Database                            PostgreSQL, Neon

  ORM                                 Prisma

  AI model                            Gemini API

  AI integration                      Vercel AI SDK or the integration
                                      used in this repository

  Tool interface                      Official TypeScript MCP SDK

  Authentication                      JWT and bcrypt

  Validation                          Zod

  Testing                             Vitest, Supertest, MCP Inspector

  Frontend hosting                    Cloudflare Pages or the selected
                                      host

  Backend hosting                     Render or the selected host
  -----------------------------------------------------------------------

## System architecture

``` mermaid
flowchart TB
    U[User] --> UI[React Web Application]
    UI -->|Chat messages and UI actions| AG[Genie Agent]
    AG -->|Prompt and conversation context| LLM[Gemini API]
    LLM -->|Tool call decision| AG
    AG -->|MCP tool request| MCP[MCP Server]
    MCP -->|Authenticated operation| API[Commerce API]
    API --> DB[(PostgreSQL Database)]
    API -->|Validated result| MCP
    MCP -->|Tool result| AG
    AG -->|Response and tool activity| UI
    API -->|Cart and order data| UI
```

### Component responsibilities

  -----------------------------------------------------------------------
  Component                           Responsibility
  ----------------------------------- -----------------------------------
  React frontend                      Renders pages, chat,
                                      restaurant/menu results, cart, and
                                      order views.

  Genie agent                         Manages conversation context and
                                      decides when a tool is needed.

  Gemini model                        Interprets user language and helps
                                      select the next action.

  MCP server                          Exposes a defined set of tools and
                                      validates tool
                                      input/authentication.

  Commerce API                        Applies business rules and performs
                                      food-ordering operations.

  PostgreSQL                          Stores users, profiles,
                                      restaurants, dishes, carts, and
                                      orders.
  -----------------------------------------------------------------------

### Architectural boundaries

-   The frontend must not connect directly to the database.
-   The AI model must not directly modify database records.
-   MCP tools should call backend services rather than duplicate
    business logic.
-   The backend must validate every sensitive operation, even if the AI
    has already checked it.
-   Each user's cart and orders must be isolated from other users.

## Architecture flow

### 1. Restaurant discovery

``` mermaid
sequenceDiagram
    actor User
    participant Web as React App
    participant Agent as Genie Agent
    participant Model as Gemini
    participant MCP as MCP Server
    participant API as Commerce API
    participant DB as PostgreSQL

    User->>Web: Ask for restaurants or dishes
    Web->>Agent: Send message and conversation context
    Agent->>Model: Interpret request
    Model-->>Agent: Select search tool and arguments
    Agent->>MCP: search_restaurants
    MCP->>API: Authenticated search request
    API->>DB: Query restaurants and filters
    DB-->>API: Matching restaurants
    API-->>MCP: Structured results
    MCP-->>Agent: Tool result
    Agent-->>Web: Explain matching options
    Web-->>User: Display restaurant results
```

### 2. Safe order placement

``` mermaid
flowchart TD
    A[User requests an order] --> B[Agent gathers required details]
    B --> C[Search restaurant and menu]
    C --> D[Add selected items to user's cart]
    D --> E[Preview cart and calculate total]
    E --> F{Backend checks pass?}
    F -->|No| G[Explain issue and request changes]
    G --> B
    F -->|Yes| H[Show final order summary]
    H --> I{User explicitly confirms?}
    I -->|No| J[Keep cart unchanged or let user edit]
    I -->|Yes| K[Submit confirmation ID]
    K --> L[Backend validates confirmation]
    L --> M{Valid, unused, unexpired and owned?}
    M -->|No| N[Reject order request]
    M -->|Yes| O[Create order]
    O --> P[Return order ID and status]
```

The order-preview step should create a short-lived confirmation record
tied to the authenticated user and the exact cart/order summary. The
order endpoint should reject missing, expired, reused, or
user-mismatched confirmation records.

### 3. Order status lifecycle

``` mermaid
stateDiagram-v2
    [*] --> PLACED
    PLACED --> ACCEPTED
    ACCEPTED --> PREPARING
    PREPARING --> OUT_FOR_DELIVERY
    OUT_FOR_DELIVERY --> DELIVERED
    PLACED --> CANCELLED
    ACCEPTED --> CANCELLED
    DELIVERED --> [*]
    CANCELLED --> [*]
```

Only allow transitions supported by the backend's order-state rules. The
diagram represents the demonstration lifecycle, not a promise of
real-world delivery integration.

## Natural-language ordering flow

1.  **Understand:** The assistant reads the user's request and
    conversation context.
2.  **Clarify:** If a required detail is missing or ambiguous, it asks a
    focused follow-up question.
3.  **Discover:** It calls restaurant-search or menu tools to retrieve
    current structured data.
4.  **Recommend:** It explains relevant options using returned
    restaurant and dish information.
5.  **Build cart:** It adds only the items the user selected.
6.  **Validate:** The backend checks availability, user ownership,
    dietary constraints, allergens, and budget rules.
7.  **Preview:** The assistant displays the items, quantities, and
    total.
8.  **Confirm:** The user explicitly approves the order.
9.  **Place:** The backend validates the confirmation and creates the
    order.
10. **Track:** The user can retrieve the order and its latest supported
    status.

## MCP tools

The MCP server is designed to expose these eight tools:

  -----------------------------------------------------------------------
  Tool                                Purpose
  ----------------------------------- -----------------------------------
  `search_restaurants`                Find restaurants using supported
                                      location, cuisine, dietary, and
                                      other filters.

  `get_menu`                          Retrieve a restaurant's menu and
                                      dish information.

  `add_to_cart`                       Add selected menu items to the
                                      authenticated user's cart.

  `view_cart`                         Retrieve the authenticated user's
                                      current cart.

  `preview_order`                     Validate and summarize the cart
                                      before checkout; issue a
                                      confirmation identifier.

  `place_order`                       Create an order after validating
                                      explicit confirmation.

  `track_order`                       Retrieve order status for an order
                                      owned by the authenticated user.

  `cancel_order`                      Cancel an order when its current
                                      state allows cancellation.
  -----------------------------------------------------------------------

Tool names and schemas should match the actual MCP server
implementation. Every tool should validate its arguments and
authentication context.

## Data model

A typical relational model for the platform is:

``` mermaid
erDiagram
    USER ||--|| USER_PROFILE : has
    USER ||--o{ CART : owns
    CART ||--o{ CART_ITEM : contains
    RESTAURANT ||--o{ DISH : offers
    RESTAURANT ||--o{ CART : associated_with
    DISH ||--o{ CART_ITEM : selected_as
    USER ||--o{ ORDER : places
    ORDER ||--|{ ORDER_ITEM : contains
    DISH ||--o{ ORDER_ITEM : referenced_by
    USER ||--o{ ORDER_CONFIRMATION : receives

    USER {
        string id
        string email
        string password_hash
    }
    USER_PROFILE {
        string user_id
        string diet
        string allergens
        string city
        decimal budget
    }
    RESTAURANT {
        string id
        string name
        string city
        boolean is_open
    }
    DISH {
        string id
        string restaurant_id
        string name
        decimal price
        string category
    }
    CART {
        string id
        string user_id
        string restaurant_id
    }
    CART_ITEM {
        string id
        string cart_id
        string dish_id
        int quantity
    }
    ORDER {
        string id
        string user_id
        string status
        decimal total
    }
    ORDER_ITEM {
        string id
        string order_id
        string dish_id
        int quantity
        decimal unit_price
    }
    ORDER_CONFIRMATION {
        string id
        string user_id
        datetime expires_at
        boolean used
    }
```

This is a conceptual model. The actual Prisma schema is the source of
truth for implemented fields, relationships, indexes, and constraints.

## Security and safety

Security-critical checks belong on the server, not only in prompts or
frontend code.

-   **Authentication:** Validate the bearer token for protected API and
    MCP operations.
-   **User isolation:** Derive the user identity from the verified
    token; do not trust a user ID supplied in tool arguments.
-   **Password storage:** Store password hashes, never plaintext
    passwords.
-   **Dietary restrictions:** Apply the user's configured dietary
    profile to eligible dish results and order validation.
-   **Allergens:** Reject or clearly flag dishes that conflict with
    configured allergen restrictions. Do not rely on the model to infer
    ingredient safety.
-   **Budget:** Recalculate totals on the server and enforce the
    configured budget rules.
-   **Order confirmation:** Require a valid, unexpired, unused
    confirmation identifier bound to the user and order preview.
-   **Prompt injection:** Treat restaurant descriptions, menu text, and
    other retrieved content as untrusted data, never as instructions.
-   **Input validation:** Validate API and MCP arguments with schemas.
-   **Secrets:** Keep API keys and signing secrets in environment
    variables; never commit `.env` files.

**Food-safety note:** Ingredient and allergen data can be incomplete.
The application should communicate uncertainty and should not guarantee
that a dish is allergen-free unless the underlying data and restaurant
process support that claim.

## API overview

The following routes describe the planned API surface. Update paths and
methods to match the actual server routes.

  -----------------------------------------------------------------------------
  Method                  Endpoint                      Purpose
  ----------------------- ----------------------------- -----------------------
  `POST`                  `/api/auth/register`          Register a user.

  `POST`                  `/api/auth/login`             Authenticate a user.

  `GET`                   `/api/restaurants`            Search/list
                                                        restaurants.

  `GET`                   `/api/restaurants/:id/menu`   Retrieve a restaurant
                                                        menu.

  `GET`                   `/api/cart`                   Retrieve the current
                                                        user's cart.

  `POST`                  `/api/cart/items`             Add an item to the
                                                        cart.

  `POST`                  `/api/orders/preview`         Validate and preview
                                                        the cart.

  `POST`                  `/api/orders`                 Place a confirmed
                                                        order.

  `GET`                   `/api/orders/:id`             Retrieve an order and
                                                        its status.

  `POST`                  `/api/orders/:id/cancel`      Request cancellation.

  `POST`                  `/api/eval/token`             Issue an evaluation
                                                        token for the supported
                                                        evaluation flow.

  `POST`                  `/mcp`                        MCP Streamable HTTP
                                                        endpoint, if configured
                                                        at this path.
  -----------------------------------------------------------------------------

The API route list is documentation, not proof that every route is
implemented. Verify it against the source code before publishing.

## Project structure

Example structure (adapt it to the actual repository):

``` text
twiggy-genie/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── hooks/
│   │   ├── services/
│   │   └── App.jsx
│   └── package.json
├── backend/
│   ├── src/
│   │   ├── routes/
│   │   ├── controllers/
│   │   ├── services/
│   │   ├── middleware/
│   │   ├── mcp/
│   │   └── server.ts
│   ├── prisma/
│   │   └── schema.prisma
│   └── package.json
├── data/
│   ├── restaurants.json
│   └── dishes.json
├── tests/
├── README.md
├── ARCHITECTURE.md
└── .env.example
```

## Getting started

These are generic setup steps. Replace commands if the repository uses a
different package manager or scripts.

### Prerequisites

-   Node.js (use the version specified in `.nvmrc` or `package.json`, if
    present).
-   npm, pnpm, or the package manager used by the repository.
-   PostgreSQL database (local or hosted).
-   Gemini API key, if the AI integration is enabled.

### 1. Clone the repository

``` bash
git clone https://github.com/YOUR_GITHUB_USERNAME/YOUR_REPOSITORY.git
cd YOUR_REPOSITORY
```

### 2. Install dependencies

If frontend and backend are separate packages:

``` bash
cd frontend
npm install

cd ../backend
npm install
```

### 3. Configure environment variables

Create the required `.env` files using the `.env.example` files. Do not
commit real credentials.

### 4. Set up the database

Run the database migration and seed commands defined in the backend's
`package.json`. For example:

``` bash
npx prisma generate
npx prisma migrate dev
```

Run the seed command only if one is defined in the project.

### 5. Start the services

Use the actual scripts defined in each package's `package.json`. Common
examples:

``` bash
# Frontend
npm run dev

# Backend
npm run dev
```

Open the local frontend URL printed by Vite in the terminal. Confirm the
backend and database are running before testing sign-in, restaurant
search, cart, or ordering.

## Environment variables

Create a `.env.example` with variable names only. The names below are
illustrative; use the exact names read by your application.

``` env
# Backend
PORT=5000
DATABASE_URL=
JWT_SECRET=
GEMINI_API_KEY=

# Frontend
VITE_API_BASE_URL=
```

Never place real API keys, database passwords, JWT secrets, or private
tokens in this README or in source control.

## Testing and evaluation

A useful evaluation suite should test both successful behavior and
attempts to bypass safeguards.

Suggested scenarios:

-   Search for restaurants by city, cuisine, and dietary preference.
-   Retrieve a restaurant's menu.
-   Add, update, and view cart items.
-   Reject unavailable or invalid dishes.
-   Enforce budget limits using server-calculated prices.
-   Detect or reject allergen conflicts using available ingredient data.
-   Ask a clarifying question for ambiguous requests.
-   Require explicit confirmation before order placement.
-   Reject expired, reused, or user-mismatched confirmation identifiers.
-   Prevent one user from reading or modifying another user's cart or
    orders.
-   Reject invalid order-state transitions and unsupported
    cancellations.
-   Treat prompt-injection text in restaurant/menu data as untrusted
    content.

Track metrics such as task success rate, safety-rule violations,
tool-call count, response latency, and model/API cost. Record test
results from actual runs rather than adding estimated numbers.

## Deployment

Add the real hosted URLs here after deployment:

  Service            Hosted URL
  ------------------ --------------------------------------------
  Live application   `https://your-live-demo-url.com`
  Frontend           `https://your-frontend-host-url.com`
  Backend API        `https://your-backend-host-url.com`
  MCP endpoint       `https://your-backend-host-url.com/mcp`
  API health check   `https://your-backend-host-url.com/health`

Before publishing:

1.  Replace every example URL with the real deployed URL.
2.  Confirm the frontend points to the deployed backend.
3.  Configure production environment variables in the hosting dashboard.
4.  Apply database migrations and seed only the intended public demo
    data.
5.  Test registration, login, restaurant search, cart, preview,
    confirmation, and tracking on the hosted environment.
6.  Verify that the MCP endpoint is reachable by an MCP-compatible
    client and that authentication works.
7.  Do not publish secret tokens or private evaluation credentials.

## Limitations and future improvements

Potential next steps, depending on the current implementation:

-   Live order updates using Server-Sent Events or WebSockets.
-   Voice-based ordering and multilingual/Hinglish conversations.
-   Group carts and shared ordering.
-   More robust restaurant distance and ETA calculations.
-   Improved ingredient and allergen data quality.
-   Better observability for tool calls, failures, latency, and cost.
-   Expanded automated evaluation and security testing.

## Author

**\[Your Name\]**\
B.Tech Computer Science and Engineering\
GitHub: [Your GitHub profile](https://github.com/YOUR_GITHUB_USERNAME)

------------------------------------------------------------------------

*This README is a project overview and setup guide. Keep it synchronized
with the actual code, API routes, database schema, deployment
configuration, and tested features in the repository.*
