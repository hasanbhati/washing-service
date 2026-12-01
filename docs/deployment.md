# Deployment

## Option A — Vercel + Turso (recommended, serverless)

1. Create a Turso database; note its URL and token.
2. Import the repository in Vercel. Set the environment variables from `.env.example` (production values).
3. Run migrations and seed once from your machine against production:
   `DATABASE_URL=… DATABASE_AUTH_TOKEN=… ADMIN_EMAIL=… ADMIN_PASSWORD=… npm run db:setup`
4. Move image uploads to object storage before the owner uploads photos (see `src/app/actions/admin.ts`, `saveImage`).
5. Stripe: add `STRIPE_SECRET_KEY`, create a webhook to `https://<domain>/api/stripe/webhook` for `checkout.session.completed` and `checkout.session.async_payment_succeeded`, set `STRIPE_WEBHOOK_SECRET`. Enable BLIK and Przelewy24 in the dashboard. Test with test keys first.

## Option B — any Node host / VPS

`npm ci && npm run build && npm start` behind HTTPS (Caddy or nginx). A local SQLite file works here (`DATABASE_URL=file:/var/lib/washing/site.db`); back it up nightly.

## Release checklist (from the best-practices guide, §18C)

- [ ] `npm run lint && npm run typecheck && npm test && npm run test:e2e` pass
- [ ] `SITE_URL` is the real domain; `/sitemap.xml` and `/robots.txt` correct
- [ ] Security headers verified on the public URL
- [ ] Stripe test payment completes and the order shows "Opłacone" in admin
- [ ] Legal pages completed and draft notes removed
- [ ] Backups configured and one restore tested
- [ ] Error monitoring and uptime check active

## Rollback

Redeploy the previous build (Vercel: "Promote" an earlier deployment). Migrations are additive; never drop columns in the same release that stops using them.
