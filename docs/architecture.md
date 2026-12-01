# Architecture record

Follows section 2 of the *Web Development Best Practices Reference 2026*.

| Topic | Decision |
|---|---|
| Rendering | Next.js 16 App Router. Public pages are server-rendered from the database and statically cached; any admin change calls `revalidatePath('/', 'layout')`. Order confirmation is dynamic. The 3D hero is a client island loaded after first paint behind a static SVG poster (the LCP element). |
| Major dependencies | next, react, drizzle-orm + @libsql/client, zod, bcryptjs, jose, stripe, three + @react-three/fiber, Playwright, Vitest, axe-core |
| Hosted services | Stripe (payments, optional); a libSQL host such as Turso in production; any Node host for the app |
| Auth / sessions | One admin role. Password hashed with bcrypt (cost 12). Session = HS256 JWT (jose) in an HttpOnly, SameSite=Lax, Secure (prod) cookie, 8 h. `requireAdmin()` runs in every admin page and server action; there is no reliance on route guards. Login rate-limited per IP (20/15 min) and per email (5/15 min); failures and admin actions are written to `audit_log`. |
| Data and ownership | One database owned by the business. Tables: categories, services, orders, order_items, quote_requests, admin_users, rate_limits, audit_log. Money in grosze (integers). Prices are always re-read on the server at checkout. |
| Personal data | Customers' name, phone, email, address, optional NIP; no card data (Stripe). Kept in the database; retention to be set by the owner (privacy draft). No analytics or tracking cookies. |
| Caching | Static pages + on-demand revalidation; hashed static assets cached by Next.js; admin responses `Cache-Control: no-store`. |
| Security headers | CSP (script `'unsafe-inline'` because static pages carry Next's inline bootstrap — see shortcut note in `next.config.ts`), `frame-ancestors 'none'`, nosniff, strict referrer, permissions policy; admin pages `X-Robots-Tag: noindex`. |
| Uploads | Admin image upload: type allow-list, 5 MB limit, magic-byte check, random file names in `public/uploads`. **Shortcut:** on a serverless host move uploads to object storage (Vercel Blob, S3). |
| Browser support | Next.js 16 baseline: Chrome/Edge/Firefox 111+, Safari 16.4+. 3D needs WebGL2; without it, or with reduced motion or Save-Data, the static poster is shown. |
| Monitoring | Not set up yet. Recommended: Sentry (or similar) for errors and a free uptime check on `/` and `/uslugi`. |
| Backup and rollback | Turso point-in-time restore or a nightly `sqlite3 .backup`; app rollback = redeploy the previous build. |
| Known trade-offs | CSP allows inline scripts; uploads on local disk; Stripe deposits are not collected online (shown as information); single admin role. |
