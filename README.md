# Delala Website

![CI](https://github.com/bonsaabilu/Delala-Website/actions/workflows/frontend-ci.yml/badge.svg)
# Delala Website

Delala Website is a platform connecting job seekers and companies for international work and study opportunities. This repository contains the frontend (Next.js) and backend (NestJS + Prisma) for the project.

## Quick Links
- Frontend: `frontend/`
- Backend: `backend/`

## Short Description
Delala helps users discover opportunities abroad, submit applications, and manage company promotions and subscriptions.

## Status
Active development.

---

*(This README will be expanded in incremental commits)*

## Features
- Browse curated work & study abroad opportunities
- Apply to positions and track application status
- Company dashboards to post promotions and manage applicants
- Subscriptions and payments for premium listings

## Tech Stack
- Frontend: Next.js (App Router), React, Tailwind CSS
- Backend: NestJS, Prisma ORM, PostgreSQL
- Authentication: JWT / Supabase (helpers exist)
- Deployment: Vercel (frontend), Render/Heroku or self-hosted (backend)

## Local Setup
1. Install dependencies for both projects:

```bash
cd backend && npm install
cd ../frontend && npm install
```

2. Configure environment variables (see `backend/.env.example` and `frontend/.env.example` if present).

## Backend details
- The backend lives in `backend/` and uses NestJS with Prisma for DB access.
- Database schema is in `backend/prisma/schema.prisma` and migrations are in `backend/prisma/migrations/`.
- To run the backend locally:

```bash
cd backend
npm run start:dev
```

## Frontend details
- The frontend lives in `frontend/` and is a Next.js app using the App Router.
- To run frontend locally:

```bash
cd frontend
npm run dev
```

## Database & Seeding
- Uses Prisma with a PostgreSQL database. Update `DATABASE_URL` in `backend/.env` before running migrations.
- Run Prisma migrations:

```bash
cd backend
npx prisma migrate deploy
npx prisma db seed --preview-feature || node prisma/seed-admin.ts
```


## Environment Variables
- `DATABASE_URL` — PostgreSQL connection string for backend
- `JWT_SECRET` — secret for signing JWTs
- `NEXT_PUBLIC_API_URL` — frontend API base URL
- `SUPABASE_URL` / `SUPABASE_KEY` — if using Supabase features

## Useful Scripts
- `cd backend && npm run start:dev` — run backend in dev mode
- `cd frontend && npm run dev` — run frontend locally
- `cd backend && npm run build` — build backend
- `cd frontend && npm run build` — build frontend for production

## Contributing
- Contributions are welcome. Please open issues for bugs or feature requests.
- Fork the repo, create a feature branch, and open a pull request targeting `main`.
- Keep commits small and descriptive; follow the existing commit message style.

## License
- This repository currently does not include a license file. Add a `LICENSE` when ready to set terms.


