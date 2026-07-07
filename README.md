# Aradhana Bachat — Public Website (Phase 1)

A modern, premium, responsive public website for **Aradhana Bachat**, built with Next.js, TypeScript, and Tailwind CSS. This is the Phase 1 public-facing frontend.

## Tech stack

- **Framework:** Next.js 16 (App Router, Turbopack)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4 (CSS-first `@theme` config)
- **Forms & validation:** React Hook Form + Zod
- **Icons:** lucide-react (+ local SVGs for brand icons)
- **HTTP:** Axios (service layer)
- **Fonts:** Inter (body) + Playfair Display (headings) via `next/font`

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
```

Other scripts:

```bash
npm run build      # production build
npm run start      # serve the production build
npm run lint       # eslint
npm run format     # prettier --write
```

## Environment variables

Copy `.env.example` to `.env.local` and fill in as needed:

| Variable                   | Purpose                                                                  |
| -------------------------- | ------------------------------------------------------------------------ |
| `NEXT_PUBLIC_API_BASE_URL` | Backend API base URL. **When empty, the app serves isolated mock data.** |
| `NEXT_PUBLIC_SITE_URL`     | Public site URL, used for SEO metadata, canonical, sitemap.              |

## Data & mock fallback

All data flows through the service layer in [`src/services`](src/services). Each service uses
`withFallback`: it calls the backend when `NEXT_PUBLIC_API_BASE_URL` is set, and otherwise returns
isolated mock data from [`src/lib/mock`](src/lib/mock). If a live API call fails, it degrades to mock
so the UI keeps rendering. This means the site works fully with **no backend** during development.

To go live: set `NEXT_PUBLIC_API_BASE_URL` and ensure the backend exposes the endpoints referenced
in the service files (`/plans`, `/legal-documents`, `/gallery`, `/videos`, `/events`,
`/contact/enquiry`, `/auth/login`).

## Project structure

```txt
src/
  app/            # routes (App Router): pages, layout, loading, error, not-found, sitemap, robots
  components/
    cards/        # PlanCard, EventCard
    common/       # Logo, DataTable, EmptyState, PageSkeleton, SocialIcons
    forms/        # ContactForm, LoginForm, MaturityCalculator
    layout/       # Header, Footer, Providers, LanguageSwitcher
    sections/     # Hero, PlansPreview, GalleryGrid, VideoGallery, PageHeader, ...
  constants/      # site, nav, plans, i18n
  lib/            # i18n context, calculator, mock/
  services/       # apiClient + per-domain services
  types/          # shared TypeScript types
  utils/          # formatting helpers
```

## Internationalization

Language support for **English / Hindi / Gujarati** via a lightweight React context
([`src/lib/i18n.tsx`](src/lib/i18n.tsx)) with dictionaries in
[`src/constants/i18n.ts`](src/constants/i18n.ts). The selected locale is persisted to
`localStorage`. Currently covers common chrome labels (nav, footer, CTAs); page body content can be
translated by extending the dictionaries.

## Before production — replace placeholders

- **Contact & social details** in [`src/constants/site.ts`](src/constants/site.ts)
- **Plan numbers & the calculator formula** (currently indicative) in
  [`src/constants/plans.ts`](src/constants/plans.ts) and [`src/lib/calculator.ts`](src/lib/calculator.ts)
- **Legal PDFs** (placeholder in `public/docs`) and **gallery/video assets** (YouTube IDs)
- Set the environment variables and point at the real backend.

## Deployment

Standard Next.js build. `npm run build` produces an optimized, mostly static/SSG output and is
deployment-ready for any Next.js-compatible host (Vercel, Node server, container).
