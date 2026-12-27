
Twiggy Genie 🍽️
AI-Powered Food Ordering Platform Using MCP

> Live Demo:


Twiggy Genie is an AI-powered food ordering platform that enables users to discover restaurants, explore menus, manage carts, and place orders using natural-language conversations.

The project combines a food-commerce backend, Model Context Protocol (MCP) server, and AI-powered web application to provide an intelligent and conversational food-ordering experience.

---

 📌 Table of Contents

1. Project Overview
2. Problem Statement
3. Key Features
4. Technology Stack
5. System Architecture
6. Application Workflow
7. MCP Tools
8. Database Architecture
9. Security and Validation
10. Project Structure
11. Installation and Setup
12. Environment Variables
13. API Endpoints
14. Testing
15. Deployment
16. Future Enhancements

---

## 🚀 Project Overview

Twiggy Genie simplifies traditional food ordering through conversational AI.

Users can express requests naturally, such as:

> "Find vegetarian restaurants near me, show dishes under ₹300, and add a paneer meal to my cart."

The AI assistant interprets the request, searches restaurants, retrieves menu information, and helps manage the cart through MCP tools.

The system is designed around three major components:

- **Commerce Backend:** Handles restaurants, menus, carts, orders, and order status.
- **MCP Server:** Exposes food-ordering functionality as tools that AI clients can invoke.
- **Genie Web Application:** Provides a conversational interface with restaurant discovery, cart management, and order tracking.

## 🎯 Problem Statement

Traditional food-ordering applications require users to navigate multiple pages, apply filters, compare dishes, and manually manage their orders.

This becomes inconvenient when users have multiple requirements, such as:

- Dietary preferences.
- Food allergies.
- Budget restrictions.
- Restaurant location.
- Cuisine preferences.

### Proposed Solution

Twiggy Genie introduces an AI-powered conversational ordering experience.

Instead of manually navigating every screen, users can describe what they want. The AI interprets their intent and interacts with backend services through structured MCP tools.

**Core principle:** AI understands user intent, while the backend validates and executes every important operation.

---

## ✨ Key Features

- Natural-language food ordering.
- AI-powered restaurant discovery.
- Restaurant menu exploration.
- Smart cart management.
- Order preview and confirmation.
- Order history and tracking.
- MCP-based tool integration.
- Multi-turn AI conversations.
- Dietary preference validation.
- Allergen and budget restrictions.
- Secure user authentication.
- Backend-controlled order execution.

*Update this list to reflect only the features implemented and tested in your repository.*

---

## 🛠️ Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React.js, Vite |
| Styling | Tailwind CSS |
| Backend | Node.js, Express.js, TypeScript |
| Database | PostgreSQL |
| Database Hosting | Neon |
| ORM | Prisma |
| AI Model | Gemini API |
| AI Integration | Vercel AI SDK |
| Tool Integration | MCP TypeScript SDK |
| Authentication | JWT, bcrypt |
| Validation | Zod |
| Testing | Vitest, Supertest, MCP Inspector |
| Frontend Hosting | Cloudflare Pages |
| Backend Hosting | Render |

*Adjust this table to match the technologies actually used.*

---

## 🏗️ System Architecture

Twiggy Genie follows a modular architecture consisting of a frontend application, AI agent, MCP server, commerce API, and database.

### High-Level Architecture

```mermaid
flowchart TD
    U[User] --> FE[React Frontend]

    FE --> AG[Genie AI Agent]

    AG --> LLM[Gemini AI Model]

    LLM --> AG

    AG --> MCP[MCP Server]

    MCP --> API[Commerce Backend API]

    API --> DB[(PostgreSQL Database)]

    DB --> API

    API --> MCP

    MCP --> AG

    AG --> FE

    FE --> U
```

### Component Responsibilities

| Component | Responsibility |
|---|---|
| React Frontend | User interface and conversational experience |
| Genie Agent | Conversation management and tool selection |
| Gemini | Natural-language understanding and reasoning |
| MCP Server | Exposes structured tools to AI clients |
| Commerce API | Business logic and validation |
| PostgreSQL | Persistent application data |

### Architecture Principles

1. Frontend communicates with backend APIs.
2. AI interacts with backend functionality through tools.
3. MCP tools do not directly bypass backend validation.
4. Backend controls authentication and authorization.
5. Database operations are isolated by authenticated user.
6. Order placement requires explicit confirmation.

---

## 🔄 Application Workflow

### 1. User Request Workflow

```mermaid
sequenceDiagram
    actor User
    participant UI as React Frontend
    participant AI as Genie Agent
    participant LLM as Gemini
    participant MCP as MCP Server
    participant API as Backend
    participant DB as Database

    User->>UI: Enter food request
    UI->>AI: Send conversation
    AI->>LLM: Understand user intent
    LLM-->>AI: Select required tool
    AI->>MCP: Execute MCP tool
    MCP->>API: Send authenticated request
    API->>DB: Retrieve required data
    DB-->>API: Return results
    API-->>MCP: Structured response
    MCP-->>AI: Tool result
    AI-->>UI: Generate response
    UI-->>User: Display results
```

### 2. Food Ordering Workflow

```mermaid
flowchart TD
    A[User Request] --> B[Understand Intent]

    B --> C{Request Clear?}

    C -->|No| D[Ask Clarifying Question]

    D --> B

    C -->|Yes| E[Search Restaurants]

    E --> F[Retrieve Menu]

    F --> G[Select Food Items]

    G --> H[Add Items to Cart]

    H --> I[Preview Order]

    I --> J{Validation Successful?}

    J -->|No| K[Explain Issue]

    K --> G

    J -->|Yes| L[Display Final Summary]

    L --> M{User Confirms?}

    M -->|No| N[Edit Cart]

    N --> G

    M -->|Yes| O[Validate Confirmation]

    O --> P[Place Order]

    P --> Q[Generate Order ID]

    Q --> R[Track Order]
```

### 3. Order Lifecycle

```mermaid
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

The order lifecycle represents the simulated order-processing workflow.

---

## 🤖 MCP Integration

Twiggy Genie uses the Model Context Protocol to expose food-ordering functionality as structured tools.

The MCP server is designed to support the following eight tools:

| MCP Tool | Description |
|---|---|
| `search_restaurants` | Search restaurants using supported filters |
| `get_menu` | Retrieve restaurant menu details |
| `add_to_cart` | Add selected dishes to the cart |
| `view_cart` | Retrieve the current user's cart |
| `preview_order` | Validate and preview an order |
| `place_order` | Place an order after confirmation |
| `track_order` | Retrieve order status |
| `cancel_order` | Cancel an eligible order |

### MCP Communication Flow

```mermaid
flowchart LR
    A[AI Assistant] --> B[MCP Client]

    B --> C[MCP Server]

    C --> D[Authentication]

    D --> E[Tool Execution]

    E --> F[Commerce Services]

    F --> G[(Database)]

    G --> F

    F --> E

    E --> C

    C --> B

    B --> A
```

The MCP server provides a standardized interface between AI clients and the food-commerce backend.

---

## 🗄️ Database Architecture

The application uses a relational database to manage users, restaurants, dishes, carts, and orders.

### Entity Relationship Diagram

```mermaid
erDiagram

    USER ||--|| USER_PROFILE : has

    USER ||--o{ CART : owns

    CART ||--o{ CART_ITEM : contains

    RESTAURANT ||--o{ DISH : offers

    RESTAURANT ||--o{ CART : associated_with

    DISH ||--o{ CART_ITEM : selected

    USER ||--o{ ORDER : places

    ORDER ||--|{ ORDER_ITEM : contains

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
    }

    CART {
        string id
        string user_id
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
    }

    ORDER_CONFIRMATION {
        string id
        string user_id
        datetime expires_at
        boolean used
    }
```

*The actual database schema and Prisma models are the source of truth for implemented fields and relationships.*

---

## 🔐 Security and Validation

Security and business rules are enforced at the backend level.

- JWT-based authentication.
- Password hashing using bcrypt.
- User-specific cart and order access.
- Server-side budget validation.
- Dietary preference validation.
- Allergen restriction checks based on available ingredient data.
- Order confirmation before checkout.
- Expiration and reuse prevention for confirmation identifiers.
- Input validation for API and MCP requests.
- Protection against untrusted instructions embedded in restaurant data.

The AI assistant does not directly execute database operations. All sensitive actions pass through authenticated backend services.

---

## 📁 Project Structure

Example project structure:

```text
twiggy-genie/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── hooks/
│   │   ├── services/
│   │   └── App.jsx
│   │
│   └── package.json
│
├── backend/
│   ├── src/
│   │   ├── routes/
│   │   ├── controllers/
│   │   ├── services/
│   │   ├── middleware/
│   │   ├── mcp/
│   │   └── server.ts
│   │
│   ├── prisma/
│   │   └── schema.prisma
│   │
│   └── package.json
│
├── data/
│   ├── restaurants.json
│   └── dishes.json
│
├── tests/
│
├── README.md
├── ARCHITECTURE.md
└── .env.example
```

*Modify the structure to match the actual repository.*

---

## ⚙️ Installation and Setup

### Prerequisites

- Node.js
- npm
- PostgreSQL database
- Gemini API key, if using Gemini integration
- Git

### 1. Clone Repository

```bash
git clone https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git

cd YOUR_REPOSITORY
```

### 2. Install Frontend Dependencies

```bash
cd frontend

npm install
```

### 3. Install Backend Dependencies

```bash
cd backend

npm install
```

### 4. Configure Environment Variables

Create `.env` files using the required variables.

### 5. Database Setup

```bash
npx prisma generate

npx prisma migrate dev
```

Run the seed command if one is configured in the project.

### 6. Start Frontend

```bash
npm run dev
```

### 7. Start Backend

```bash
npm run dev
```

Use the scripts defined in each package's `package.json` if they differ from these examples.

---

## 🔑 Environment Variables

Example variables:

```env
PORT=5000

DATABASE_URL=

JWT_SECRET=

GEMINI_API_KEY=

VITE_API_BASE_URL=
```

Never commit actual credentials or private API keys.

---

## 🌐 API Endpoints

Example API documentation:

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register user |
| POST | `/api/auth/login` | User authentication |
| GET | `/api/restaurants` | Search restaurants |
| GET | `/api/restaurants/:id/menu` | Retrieve menu |
| GET | `/api/cart` | View cart |
| POST | `/api/cart/items` | Add cart item |
| POST | `/api/orders/preview` | Preview order |
| POST | `/api/orders` | Place confirmed order |
| GET | `/api/orders/:id` | Track order |
| POST | `/api/orders/:id/cancel` | Cancel order |
| POST | `/api/eval/token` | Generate evaluation token |
| POST | `/mcp` | MCP endpoint |

*Verify endpoint paths and HTTP methods against the actual backend implementation.*

---

## 🧪 Testing and Evaluation

Important test scenarios include:

- Restaurant search and menu retrieval.
- Cart creation and item management.
- Budget restriction validation.
- Dietary preference validation.
- Allergen restriction checks.
- Explicit order confirmation.
- Invalid and expired confirmation rejection.
- User-specific cart and order isolation.
- Order status transitions.
- MCP tool execution.
- Prompt-injection resistance.

Useful evaluation metrics:

- Task success rate.
- Safety-rule violations.
- MCP tool-call count.
- Response latency.
- API and model usage cost.

Report actual test results rather than estimated metrics.

---

## ☁️ Deployment

### Hosted Application

| Service | URL |
|---|---|
| Live Application | [Add hosted URL] |
| Frontend | [Add frontend URL] |
| Backend API | [Add backend URL] |
| MCP Server | [Add MCP URL] |
| GitHub Repository | [Add repository URL] |

### Deployment Checklist

- Configure production environment variables.
- Connect the frontend to the deployed backend.
- Configure the production database.
- Run database migrations.
- Verify authentication.
- Test restaurant search and menu retrieval.
- Test cart and order confirmation.
- Verify MCP connectivity.
- Test the application using the hosted URL.

---

## 🚀 Future Enhancements

- Voice-based food ordering.
- Hinglish and multilingual support.
- Group food ordering.
- Real-time order updates.
- Improved restaurant recommendations.
- Personalized food preferences.
- Advanced analytics and evaluation.
- Better restaurant ETA calculations.

---

## 👨‍💻 Author

**[Your Name]**

B.Tech – Computer Science and Engineering

GitHub: [Your GitHub Profile](https://github.com/YOUR_USERNAME)

---

⭐ If you find this project interesting, consider starring the repository!

**Twiggy Genie — Making food ordering conversational with AI and MCP.**
