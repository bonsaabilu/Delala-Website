# Architecture Overview

High level components:

- Frontend: Next.js app in `frontend/` serving static pages and the dashboard.
- Backend: NestJS API in `backend/` with Prisma for DB interactions.
- Database: Prisma ORM with migrations in `backend/prisma/migrations`.

Communication:

- Frontend talks to backend via REST/JSON endpoints.
- Authentication via JWT handled in `backend/auth`.
