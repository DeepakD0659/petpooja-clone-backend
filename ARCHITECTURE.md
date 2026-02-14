# Project Architecture: Petpooja Clone Backend

## Structure Overview
The project follows a NestJS Monorepo structure with a clear separation between the API Gateway (application) and shared business logic (libraries).

```
/petpooja-clone-backend
├── /apps
│   └── /api-gateway          # The MAIN entry point (Deploys to Render)
│       ├── /src
│       │   ├── app.module.ts # Imports all libs below
│       │   └── main.ts       # Starts the HTTP server
├── /libs                     # Shared Business Logic
│   ├── /auth                 # Authentication Service (JWT, Guards)
│   ├── /inventory            # Stock & Recipe Logic
│   ├── /orders               # Order Management & KOT Logic
│   ├── /crm                  # Customer Data & Loyalty
│   └── /database             # Prisma Client & Connection Logic
├── /prisma                   # Database Schema & Migrations
│   └── schema.prisma
├── .env                      # Environment Variables (Supabase/Upstash)
├── package.json
└── tsconfig.json
```

## detailed Components

### Apps
- **api-gateway**: Handles incoming HTTP requests, routing, and delegates business logic to libraries.

### Libs
- **auth**: Handles authentication and authorization (e.g., JWT strategies, guards).
- **inventory**: Manages stock levels, recipes, and item details.
- **orders**: Handles order processing, Kitchen Order Tickets (KOT), and billing.
- **crm**: Manages customer relationships, loyalty programs, and data.
- **database**: Contains the Prisma Client and connection management for the database.

### Infrastructure
- **Prisma**: ORM for database interactions.
- **.env**: Configuration for external services (Supabase, Upstash).
