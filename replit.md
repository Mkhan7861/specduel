# ElectroCompare

An Amazon-style electronics affiliate e-commerce site where users compare and buy smartphones, laptops, smartwatches, tablets, and accessories through Amazon and AliExpress affiliate links.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 8080)
- `pnpm --filter @workspace/electronics-store run dev` — run the frontend (port 19108)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: React + Vite + Tailwind CSS, wouter routing
- API: Express 5 + OpenAPI-first (Orval codegen)
- DB: PostgreSQL + Drizzle ORM (products table with JSONB specs)
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild (CJS bundle)

## Where things live

- `lib/api-spec/openapi.yaml` — OpenAPI spec (source of truth)
- `lib/db/src/schema/products.ts` — products table schema
- `artifacts/api-server/src/routes/` — products, categories, search, stats routes
- `artifacts/electronics-store/src/` — React frontend
  - `context/CompareContext.tsx` — global compare state (localStorage)
  - `components/` — Navbar, Footer, ProductCard, CompareBar, FilterSidebar, StarRating, SkeletonCard
  - `pages/` — Home, Category, ProductDetail, Compare, Search, Admin

## Architecture decisions

- Contract-first: OpenAPI spec gates all codegen; frontend uses only generated hooks from `@workspace/api-client-react`
- Comparison state stored in localStorage + React Context, persisted across page navigation
- JSONB specs column for flexible product specifications per category
- Affiliate click tracking stored as integer counter on each product row
- Category comparison restriction enforced client-side in CompareContext

## Product

- Home page with hero banner carousel, category grid, featured deals, all products grid
- Category pages with filter sidebar (brand, price range, rating) and sort
- Product detail with specs table, Amazon/AliExpress affiliate buttons (tracked), "Add to Compare"
- **Compare page** — side-by-side table up to 4 products, highlights best RAM/lowest price/best rating in green, shareable URL (`/compare?ids=1,2,3`)
- Floating compare bar fixed at bottom when 1+ products selected
- Search page with price/sort filters
- Admin panel — add/edit/delete products with full specs, affiliate links, badges

## User preferences

- Amazon-style color scheme: #131921 navbar, #FF9900 orange, #E62E04 AliExpress red
- USD + PKR dual currency display (1 USD = 278 PKR)
- No emojis in the main UI

## Gotchas

- Run `pnpm --filter @workspace/api-spec run codegen` after any OpenAPI spec change
- Endpoints with both path AND query params cause Orval TS2308 collisions — use query-only or path-only endpoints
- Product price/rating stored as `numeric` in Postgres, must be cast with `::numeric` in Drizzle SQL comparisons
- Frontend base path is `/` — all API calls go through the shared proxy at `/api`

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
