## WebNotes – Monorepo

A full‑stack web notes application with:

- FastAPI microservice that converts any public webpage into Markdown
- Next.js + TypeScript client that provides a Notion‑like document editor with auth and PostgreSQL via Prisma

This repository contains both services in a single workspace.

### Repository structure

```text
webnotes\
  api\                  # FastAPI service (Web → Markdown extractor)
    app\                # Application code
      api\              # Routers: extract, health
      core\             # Extractors, security, base classes
      main.py           # FastAPI app factory & router registration
      config.py         # App settings (pydantic-settings)
    requirements.txt    # Python dependencies
    Dockerfile
    README.md

  client\               # Next.js 15 app (App Router)
    app\                # Routes grouped by segments
    components\         # Shared UI and modals
    lib\                # Auth, Prisma, utils, data access
    prisma\             # Prisma schema & migrations
    public\             # Static assets
    package.json
    README.md

  README.md             # You are here (root overview)
```

### Tech stack

- Client: Next.js 15, React 19, TypeScript, Tailwind CSS, shadcn/ui, Zustand, TanStack Query, Auth.js (NextAuth v5), Prisma ORM (PostgreSQL)
- API: FastAPI, Uvicorn, Requests, BeautifulSoup4, html2text, Pydantic Settings
- Database: PostgreSQL (via Prisma client in `client`)

---

## API service (api/)

### Overview

The API exposes endpoints under `/api`:

- GET `/api/health` – basic health check
- POST `/api/extract` – fetches a URL and returns Markdown extracted from the page body

Security is by static API key header `X-API-Key` checked in `app/core/security.py` against the value from settings.

### Environment

Create `api/.env`:

```ini
API_KEY=supersecret            # Key required in X-API-Key header
EXTRACTOR_TYPE=heuristic       # or ml (placeholder)
```

Defaults are defined in `app/config.py` if unset.

### Install & run

```bash
cd api
python -m venv .venv && .\.venv\Scripts\activate  # Windows PowerShell
pip install -r requirements.txt

# Run the server
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

Server will be available at `http://localhost:8000`.

### Example requests

```bash
# Health
curl http://localhost:8000/api/health

# Extract
curl -X POST http://localhost:8000/api/extract \
  -H "Content-Type: application/json" \
  -H "X-API-Key: supersecret" \
  -d '{"url":"https://example.com"}'
```

---

## Client app (client/)

### Overview

Next.js 15 App Router app with GitHub OAuth via Auth.js, Prisma adapter, and a Notion‑like editor UI. Prisma models: `User`, `Account`, `Document` (see `client/prisma/schema.prisma`).

### Environment

Create `client/.env` with your values:

```ini
# Database
DATABASE_URL=postgresql://USER:PASSWORD@HOST:PORT/DBNAME

# Auth (Auth.js / NextAuth v5)
AUTH_SECRET=your_long_random_string

# GitHub OAuth (used in providers)
GITHUB_ID=xxx
GITHUB_SECRET=xxx
```

Note: Depending on your environment, `NEXTAUTH_SECRET` is also accepted by some setups; prefer `AUTH_SECRET` for v5.

### Install & run

```bash
cd client
yarn install

# Generate Prisma client & apply schema
npx prisma generate
npx prisma migrate dev --name init

# Start dev server
yarn dev
```

The client will run at `http://localhost:3000`.

### Useful scripts

- `yarn dev` – start Next.js dev server
- `yarn build` / `yarn start` – production build and start
- `npx prisma studio` – browse DB data in a UI

---

## Local development tips

- Ensure PostgreSQL is running and `DATABASE_URL` is valid before starting the client.
- The client and API are independent; run both to use extraction from the UI if you integrate them.
- When calling the API, include the `X-API-Key` header that matches `API_KEY` in `api/.env`.

## Licensing & contributions

This project is for learning and experimentation. Feel free to open issues or PRs.
