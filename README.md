# ElectroCompare

An Amazon-style electronics affiliate e-commerce site for comparing and buying smartphones, laptops, smartwatches, tablets, and accessories through Amazon and AliExpress affiliate links.

## Features

- **Product Comparison** — compare up to 4 products side-by-side with best-value highlights
- **5 Categories** — Mobiles, Laptops, Smartwatches, Tablets, Accessories
- **Affiliate Links** — Amazon + AliExpress buttons with click tracking
- **USD + PKR** dual currency display
- **Admin Panel** — password-protected at `/admin` (separate layout, localStorage session)
- **Search & Filter** — search, filter by brand/price/rating, sort
- **Shareable Compare URLs** — `/compare?ids=1,2,3`

## Stack

- **Frontend**: React + Vite + Tailwind CSS (port 3000 in prod build)
- **Backend**: Node.js + Express 5 + OpenAPI-first
- **Database**: PostgreSQL + Drizzle ORM
- **Package Manager**: pnpm (monorepo with pnpm workspaces)

## Prerequisites

- Node.js 18+ (recommended: Node.js 20 or 24)
- pnpm 9+ (`npm install -g pnpm`)
- PostgreSQL 14+ database

## Quick Start

### 1. Install dependencies

```bash
pnpm install
```

### 2. Configure environment variables

Copy the example file and fill in your values:

```bash
cp .env.example .env
```

Edit `.env` and set your `DATABASE_URL`.

### 3. Push the database schema

```bash
pnpm --filter @workspace/db run push
```

This creates the `products` table in your PostgreSQL database.

### 4. Run locally (development)

Start the API server:
```bash
pnpm --filter @workspace/api-server run dev
```

In a second terminal, start the frontend:
```bash
pnpm --filter @workspace/electronics-store run dev
```

- Frontend: http://localhost:5173
- API: http://localhost:8080
- Admin: http://localhost:5173/admin

### 5. Seed sample products (optional)

Use the Admin Panel at `/admin` (login: `admin` / `specduel2024`) to add products manually, or run your own seed SQL against the database.

## Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `DATABASE_URL` | PostgreSQL connection string | `postgresql://user:pass@localhost:5432/electrocompare` |
| `PORT` | API server port (optional, default 8080) | `8080` |
| `SESSION_SECRET` | Secret for session signing | `change-me-in-production` |

## Admin Panel

- URL: `/admin`
- Default credentials: `admin` / `specduel2024`
- Session stored in `localStorage` — persists until manual logout
- Change credentials in: `artifacts/electronics-store/src/admin/AdminLogin.tsx` (the `CREDENTIALS` constant)

## Production Build

```bash
# Build the API server
pnpm --filter @workspace/api-server run build

# Build the frontend
pnpm --filter @workspace/electronics-store run build
```

The frontend build output is at `artifacts/electronics-store/dist/` — serve these static files with Nginx or any static host (Hostinger, Netlify, Vercel, etc.).

The API server build is at `artifacts/api-server/dist/index.mjs` — run with:
```bash
node artifacts/api-server/dist/index.mjs
```

## Hosting on Hostinger

### Frontend (Static)
1. Run `pnpm --filter @workspace/electronics-store run build`
2. Upload contents of `artifacts/electronics-store/dist/` to your Hostinger public_html
3. Add a `.htaccess` for SPA routing:
```apache
Options -MultiViews
RewriteEngine On
RewriteCond %{REQUEST_FILENAME} !-f
RewriteRule ^ index.html [QSA,L]
```

### Backend (Node.js)
1. Hostinger supports Node.js hosting
2. Set the `DATABASE_URL` environment variable in Hostinger's control panel
3. Point the start command to: `node artifacts/api-server/dist/index.mjs`
4. Update the frontend's API base URL to point to your hosted backend

## Project Structure

```
electrocompare/
├── artifacts/
│   ├── electronics-store/     # React + Vite frontend
│   │   └── src/
│   │       ├── admin/         # Admin panel (login + dashboard)
│   │       ├── components/    # Shared UI components
│   │       ├── context/       # Compare state (localStorage)
│   │       └── pages/         # Home, Category, Product, Compare, Search
│   └── api-server/            # Express 5 API server
│       └── src/routes/        # products, categories, search, stats
├── lib/
│   ├── api-spec/              # OpenAPI spec + codegen config
│   ├── api-client-react/      # Generated React Query hooks
│   └── db/                    # Drizzle ORM schema + migrations
├── .env.example
└── pnpm-workspace.yaml
```

## Affiliate Setup

Replace the placeholder affiliate tags in the seeded product data or via the Admin Panel:
- **Amazon**: append `?tag=YOUR-ASSOCIATE-TAG` to product URLs
- **AliExpress**: use your affiliate link from the AliExpress affiliate program

## License

MIT — free to use and modify for personal and commercial projects.
