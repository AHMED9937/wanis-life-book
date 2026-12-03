# وانيس | Wanis Life Book

> A private digital life-book for care homes: preserve residents' memories as searchable, readable, printable stories.

Wanis (ونيس) helps caregivers build a personal life book for every resident. Each book can contain resident details, recorded stories, polished story text, Arabic text-to-speech playback, and a print-friendly version for families and care teams.

The application is designed for Arabic-first use and supports right-to-left reading experiences while keeping the codebase and deployment workflow familiar to modern TypeScript teams.

## Contents

- [Why Wanis](#why-wanis)
- [Features](#features)
- [How it works](#how-it-works)
- [Technology](#technology)
- [Prerequisites](#prerequisites)
- [Getting started](#getting-started)
- [Environment variables](#environment-variables)
- [Database](#database)
- [Available scripts](#available-scripts)
- [API overview](#api-overview)
- [Project structure](#project-structure)
- [Deployment](#deployment)
- [Troubleshooting](#troubleshooting)
- [Contributing](#contributing)
- [License](#license)

## Why Wanis

Important memories are often scattered across conversations, paper notes, and family recollections. Wanis gives caregivers one private, durable place to collect those memories and turn them into a book that can be revisited, shared, and printed.

## Features

- **Private care-home workspaces** with Clerk authentication.
- **Resident library** with searchable resident records.
- **One life book per resident**, including a configurable title, cover style and language.
- **Arabic or English books**: the language is chosen when the book is created and drives
  speech-to-text, the read-aloud voice, text direction and date formats.
- **Story recording flow** with transcript and literary-content fields.
- **Story management**: create, edit, delete, and browse stories.
- **Arabic reading experience** with RTL-friendly layouts and typography (English books read LTR).
- **Text-to-speech playback** through the browser and the `/api/tts` endpoint.
- **Print views** for individual stories and complete life books.
- **Responsive caregiver UI** built with React and Tailwind CSS.
- **PostgreSQL persistence** through Prisma, with tenant-aware care-home data isolation.
- **Vercel-ready deployment** with an Express API exposed through a serverless function.

## How it works

1. A caregiver signs in with Clerk.
2. Wanis associates the account with a private care-home workspace.
3. The caregiver creates or searches for a resident.
4. The resident's life book is opened to add, edit, read, or print stories.
5. Resident and story data is stored in PostgreSQL and loaded through the authenticated API.

## Technology

| Area | Technology |
| --- | --- |
| UI | React 19, React Router, TypeScript |
| Build | Vite 7, Tailwind CSS 4 |
| Authentication | Clerk |
| API | Express, TypeScript |
| Database | PostgreSQL |
| ORM | Prisma |
| Hosting | Vercel |
| Voice | Browser speech synthesis and server-side TTS integration (Arabic and English voices) |

## Prerequisites

- Node.js 20 or newer
- npm
- A PostgreSQL database (Neon is recommended for Vercel deployments)
- A Clerk application with a publishable key and secret key

## Getting started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

```bash
cp .env.example .env
```

Fill in the values described in [Environment variables](#environment-variables).

### 3. Apply the database schema

For an existing database with committed migrations:

```bash
npx prisma migrate deploy
```

For local schema development, use Prisma's normal migration workflow:

```bash
npx prisma migrate dev
```

### 4. Start the application

Run the frontend and local API in separate terminals:

```bash
# Terminal 1
npm run dev:server

# Terminal 2
npm run dev
```

The Vite development server runs on `http://localhost:5173`. The local Express API runs on port `4000` by default.

## Environment variables

Copy `.env.example` to `.env` and set:

| Variable | Required | Purpose |
| --- | --- | --- |
| `DATABASE_URL` | Yes | PostgreSQL connection string, including `?sslmode=require` when required by the provider |
| `CLERK_SECRET_KEY` | Yes | Server-side Clerk authentication |
| `CLERK_PUBLISHABLE_KEY` | Yes | Clerk publishable key used by the server integration |
| `VITE_CLERK_PUBLISHABLE_KEY` | Yes | Clerk publishable key exposed to the Vite client |
| `PORT` | Local only | Express port; defaults to `4000` in the local workflow |
| `NODE_ENV` | Recommended | Runtime environment, such as `development` or `production` |

Never commit `.env` or real credentials. Use separate Clerk and database credentials for development and production.

## Database

The Prisma schema models the main domain:

- `CareHome` — tenant/workspace boundary.
- `User` — authenticated caregiver or administrator.
- `Resident` — resident profile.
- `LifeBook` — one book belonging to a resident.
- `Story` — a recorded or written memory in a life book.
- `ShareLink` — scoped links for a story or complete book.

Generate the Prisma client manually when needed:

```bash
npx prisma generate
```

The production build generates the client automatically. Database migrations should be applied explicitly with `npx prisma migrate deploy`; they are not run as part of the Vercel build.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run dev:server` | Start the Express API with watch mode |
| `npm run build` | Generate Prisma client and build the frontend |
| `npm run vercel-build` | Build command used by Vercel |
| `npm run preview` | Preview the production frontend build |
| `npm run build:server` | Compile the local Express server |
| `npm run start:server` | Start the compiled Express server |
| `npm run migrate:tenants` | Run the tenant migration utility |
| `npm run seed:demo-empty` | Seed empty demo homes |

## API overview

The API is mounted under `/api` and requires authentication for protected resources.

| Route | Purpose |
| --- | --- |
| `GET /api/health` | Health check |
| `GET /api/me` | Current user and care-home profile |
| `GET /api/residents` | List residents for the current care home |
| `POST /api/residents` | Create a resident and life book |
| `PUT /api/residents/:id` | Update a resident |
| `DELETE /api/residents/:id` | Delete a resident and cascading book data |
| `POST /api/stories` | Create a story |
| `PUT /api/stories/:id` | Update a story |
| `DELETE /api/stories/:id` | Delete a story |
| `POST /api/tts` | Generate text-to-speech audio |

For request and response shapes, see the typed client in `src/lib/api.ts` and the route implementations in `server/src/routes`.

## Project structure

```text
.
├── api/                 # Vercel serverless entry point
├── prisma/              # Prisma schema, migrations, and seed utilities
├── public/              # Static assets
├── server/src/          # Express app, auth middleware, and API routes
├── src/components/      # React UI components
├── src/lib/             # API client, routes, search, and TTS helpers
├── src/types/           # Shared frontend/API types
├── src/App.tsx          # Public/authenticated route boundary
├── DEPLOY.md            # Detailed Vercel and Clerk deployment steps
└── package.json         # Scripts and dependencies
```

## Deployment

Wanis is configured for Vercel:

1. Import the repository into Vercel.
2. Add all production environment variables from `.env.example`.
3. Run `npx prisma migrate deploy` against the production database.
4. Deploy or redeploy the project.
5. Add the deployed Vercel domain to the allowed domains and redirect URLs in Clerk.

Vercel serves the Vite build from `dist/` and routes `/api/*` to `api/index.ts`. See [`DEPLOY.md`](./DEPLOY.md) for the complete deployment checklist and troubleshooting table.

## Troubleshooting

- **Clerk errors or a blank app:** confirm `VITE_CLERK_PUBLISHABLE_KEY` is set at build time, then redeploy.
- **API returns `401`:** verify `CLERK_SECRET_KEY` and the active Clerk domain/session configuration.
- **Database connection or Prisma build errors:** verify `DATABASE_URL`, regenerate Prisma, and run migrations explicitly.
- **Client-side route refresh returns `404`:** keep the rewrites in `vercel.json` when changing the deployment configuration.
- **Local API requests fail:** start `npm run dev:server` alongside `npm run dev`.

## Contributing

Before opening a pull request:

1. Keep changes focused and preserve the Arabic RTL experience.
2. Update related documentation when behavior or setup changes.
3. Run `npm run build`.
4. Test authenticated flows, resident isolation, and print views when relevant.
5. Do not commit credentials, production data, or generated secrets.

## License

No license file is currently included in this repository. Until a license is added, all rights remain with the copyright holder and reuse should be treated as unauthorized.
