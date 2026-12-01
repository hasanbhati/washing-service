# Washing service — website, shop and admin

Website for **Washing service**, a home-services business in Jelenia Góra (pressure washing, painting, garden care, renovation fitting, equipment rental). Polish-language public site with a 3D hero, service catalogue, cart and Stripe checkout, quote requests, and an admin panel where the owner manages services, prices, orders and quote requests.

- Product brief: [PRODUCT.md](PRODUCT.md) · Brand guidelines: [brand/BRAND.md](brand/BRAND.md) · Architecture: [docs/architecture.md](docs/architecture.md) · Deployment: [docs/deployment.md](docs/deployment.md)
- Owner/maintainer: _to be named at handover_

## Requirements

- Node.js 24 (see `.nvmrc`; minimum 20.9)
- npm

## Local setup

```bash
npm install
cp .env.example .env.local      # then fill in SESSION_SECRET, ADMIN_EMAIL, ADMIN_PASSWORD
npm run db:setup                # creates data/local.db, applies migrations, seeds services + first admin
npm run dev                     # http://localhost:3000, admin at /admin
```

`db:seed` is safe to re-run: it never overwrites services the owner has edited and never changes an existing admin password.

## Environment variables

| Name | Purpose |
|---|---|
| `DATABASE_URL` | `file:data/local.db` locally; a libSQL/Turso URL in production |
| `DATABASE_AUTH_TOKEN` | Token for the hosted database (production only) |
| `SESSION_SECRET` | 32+ random bytes; signs the admin session cookie |
| `ADMIN_EMAIL`, `ADMIN_PASSWORD` | First admin account, created by `npm run db:seed` (password ≥ 12 chars) |
| `SITE_URL` | Public base URL (canonical links, sitemap, Stripe return URLs) |
| `STRIPE_SECRET_KEY` | Enables online payment. Empty = orders are saved for payment on site |
| `STRIPE_WEBHOOK_SECRET` | Verifies Stripe webhooks at `/api/stripe/webhook` (marks orders paid) |

Never commit `.env.local`. Only `.env.example` (names, no values) is in git.

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Development server |
| `npm run build` / `npm start` | Production build / serve |
| `npm run lint` · `npm run typecheck` · `npm run format:check` | Static checks |
| `npm test` | Unit tests (Vitest) — pricing, cart re-pricing, Polish plurals |
| `npm run test:e2e` | End-to-end tests (Playwright) on Chromium, Firefox, WebKit and a mobile profile, against a production build and an isolated test database, including axe accessibility scans. First run: `npx playwright install` |
| `npm run db:generate` | New SQL migration after editing `src/db/schema.ts` |
| `npm run db:migrate` · `npm run db:seed` | Apply migrations · seed |
| `node scripts/reel-posters.mjs` | Regenerate reel poster frames (needs the dev server) |

## Project structure

```
src/app/(site)/      public pages: home, /uslugi, /uslugi/[slug], /koszyk, /zamowienie/[id], legal pages
src/app/admin/       admin panel: /admin/logowanie, dashboard, uslugi, zamowienia, zapytania
src/app/actions/     server actions: shop.ts (checkout, quotes), admin.ts (auth, CRUD) — all input validated with zod
src/app/api/stripe/  Stripe webhook
src/components/      UI (home sections, 3D hero, catalogue posters, cart, forms)
src/db/              Drizzle schema, client, seed data (from the business's Facebook Page)
src/lib/             pricing, session, rate limiting, catalogue queries, business facts
brand/               logo SVGs, exports, fonts, brand guidelines, build script
public/media/        owner's photos and reels (used with permission)
tests/e2e/           Playwright tests
docs/                architecture and deployment notes
```

## Content the owner must still provide

- **Prices** for the 20 services that show "Cena do ustalenia" (set them in Admin → Usługi i ceny). Only rental prices were published.
- **Legal details** in `/regulamin` and `/polityka-prywatnosci` (company name, address, NIP, return and complaint rules) — drafts are marked on the pages.
- **Stripe account** and keys when online payment should go live; enable BLIK and Przelewy24 in the Stripe dashboard.
