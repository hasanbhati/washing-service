# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Next.js full-stack (App Router, TypeScript), chosen by the user on 1 Dec 2026. One app serves the public site, Stripe checkout and the admin panel, backed by one database (SQLite locally, Postgres in production).

## Users

- **Homeowners** in and around Jelenia Góra (Poland) with a house, flat, garden, roof or driveway that needs washing, painting, garden care or fitting work.
- **Housing communities and property managers** (wspólnoty mieszkaniowe) who need facades, roofs and graffiti dealt with on shared buildings.
- **Small businesses and landlords** who need the same work with VAT invoices.
- **DIY renters** who only want to rent the trailer, dehumidifier or generator for a day.
- **The owner (admin)**, who updates services and prices and handles orders and quote requests without a developer.

## Product Purpose

The website lets local customers see everything Washing service does, buy fixed-price items online (rentals and set-price services), and request a quote for jobs that need a site visit. Success means more booked jobs and rentals from Jelenia Góra, fewer "what do you do / how much" phone calls, and an owner who can change the offer and prices himself.

## Positioning

**One crew, outside to inside.** One local team covers pressure washing (roofs, facades, paving, solar panels, graffiti), painting, garden and lawn care, interior fitting (floors, kitchens, doors, showers) and equipment rental — one phone call for the whole property.

## Operating Context

- Customers mostly arrive from Facebook and local search on phones; the business is reached by phone (603 545 855, 794 990 703) and email (washingservice@wp.pl).
- Work is done on site; most prices depend on area and condition, so quotes after a visit are normal. Rentals have fixed daily prices and refundable deposits; transport costs extra.
- The business issues VAT invoices (FV VAT).
- The admin is a small owner-operator, not a technical user.

## Capabilities and Constraints

- Site language: **Polish only**.
- Payments: Stripe Checkout in PLN (cards, BLIK, Przelewy24), test mode until live keys are added; quote requests for services without a fixed price.
- Admin-only platform: add, edit, hide, delete and reorder services; change prices; view orders and quote requests.
- Services with no owner-confirmed price are shown as "cena do ustalenia" (price on request) — never an invented price.
- Undecided: production hosting (default assumption Vercel + managed Postgres).

## Brand Commitments

- Name: **Washing service** (kept from the existing Facebook Page, created 6 May 2025).
- Logo: approved concept **A · Clean Passes** — a lowercase w drawn as one continuous wash pass (`brand/`).
- Voice taken from the owner's own posts: direct, practical, friendly; talks about *metamorfoza* (transformation) and "competitive prices"; reviews call the team "konkretni i bardzo profesjonalni".

## Evidence on Hand

- Owner-approved media from the Facebook Page: 9 photo posts, cover flyer, 5 reels (downloaded into `public/media/`).
- Real prices: trailer 50 zł/day; dehumidifier 70 zł/day (300 zł deposit); 3 kW generator 60 zł/day (300 zł deposit).
- One public review (Małgorzata Chmiel, 10 May 2026, recommends); Page shows 2 reviews, no star rating.
- 206 Facebook followers. No other testimonials, client logos, certifications, guarantees or years-in-business figures exist — do not invent them.

## Product Principles

1. One call covers the whole property: make the breadth of services obvious and easy to browse.
2. Honest prices: show real prices where they exist and say "price on request" where they don't.
3. Proof over promises: real photos and reels of their work beat claims.
4. Phone-first: every page works one-handed on a phone and the call button is never far away.
5. The owner runs it: anything the offer depends on is editable in admin.

## Accessibility & Inclusion

WCAG 2.2 AA (from the user's best-practices reference). Reduced-motion users get a static site with no 3D or scroll motion.
