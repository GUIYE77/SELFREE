# Product

<!-- impeccable:product-schema 1 -->

> Facts below are taken from the owner's written brief (first message of the build session). Items marked *(inferred)* were not confirmed in an interview round and should be checked by the owner.

## Platform

web

## Users

- People anywhere in the world who want to depend less on external services: households considering solar, water collection, a vegetable garden or a move to the countryside. They arrive with a money question ("how much would it cost me, and how much do I need to earn?") before a product question.
- Specialised companies (solar installers, battery makers, water filtration, generators, agriculture, sustainable construction, storage) who want qualified contacts and visibility.
- The site owner and staff (admin, editor, sales roles) who maintain data, articles, products, companies and quote requests.
- *(inferred)* Primary launch markets are Spanish- and English-speaking: Spain, Latin America, US, UK, Australia.

## Product Purpose

An interactive platform, not a blog, that tells a household what self-sufficiency would cost them, what they would need to earn in their country, which equipment their plan implies, and which companies can install it. Success is a visitor finishing the 7-step calculator, understanding the three scenarios (economic, balanced, complete) and acting on them: reading a guide, following a product link, or sending a quote request to companies they chose.

## Positioning

The calculator is honest about its own data: every figure is marked verified, estimate, user-entered or missing, with its source, and the engine refuses to invent a value it does not have. Commercial data (prices, ratings, availability) only appears when it comes from an authorised source. Quote requests go only to companies the visitor selects, with explicit consent.

## Operating Context

Visitors use it on phones and desktops while planning at home, comparing against utility bills, land listings and installer quotes. Spanish at /es/, English at /en/, with country-specific currency, units and products.

## Capabilities and Constraints

- Built: Next.js 16 app, SQLite via Drizzle, calculator engine with tests, product catalogue, company directory with sponsor labels, quote requests with consent, blog with SEO, ES/EN routing with hreflang, admin panel with roles, cookie consent, affiliate click tracking.
- Prepared, not connected: Amazon PA-API price sync, Stripe payments, double opt-in newsletter, GDPR data export tool.
- Never invent prices, salaries, ratings, availability, testimonials, customer counts or partner logos.
- Sponsored placements must always be labelled as sponsored.

## Brand Commitments

- Name: SELFORA (provisional). Logo at `public/brand/selfora-logo.webp`: emblem with sun, house with solar panels, water, crops; tagline "Live Freely. Be Self-Sufficient." and "ENERGY • WATER • FOOD • INDEPENDENCE".
- Pinned palette from the brief: forest green #183D32, natural green #5B8C65, light beige #F4F1E8, white #FFFFFF, dark gray #292E2B.
- Pinned hero copy (ES): title «Construye una vida más libre, independiente y autosuficiente», subtitle «Descubre cuánto cuesta conseguirlo, qué necesitas y cómo empezar a depender menos de terceros», actions «Calcular mi autosuficiencia» and «Descubrir productos».
- Four areas: energy, water and resources, food and agriculture, housing and self-sufficient living.
- Must read as a professional technology startup, not a personal blog and not a generic online shop.

## Evidence on Hand

- Country structural data for 19 countries; prices and salaries are left missing until an owner enters them with a source.
- 19 generic product guides without prices; 3 articles per language citing PVGIS, OECD and WHO.
- No licensed photography yet (brief asks for it; owner adds photos from the admin). No testimonials, press, customer counts or partner companies exist: do not fabricate them.

## Product Principles

1. Numbers before products: the calculation comes first, shopping follows from it.
2. Show the source of every figure, and say plainly when a figure is missing.
3. The visitor controls who receives their data.
4. Advertising and sponsorship are visible as such and never disguised as advice.

## Accessibility & Inclusion

*(inferred)* WCAG 2.1 AA: keyboard-operable calculator, labelled inputs, sufficient contrast, colour never the only carrier of meaning in charts.
