# EverBreeze Comfort Project Guide

## Overview

EverBreeze Comfort is a React and TypeScript website for a Toronto-area condominium and multi-residential building maintenance provider. It presents the company's services, operating approach, career opportunities, client feedback, and contact/quote request flow.

## Technology

- React 19 with TypeScript
- Vite 8 for development and production builds
- Tailwind CSS 4 through `@tailwindcss/vite`
- Lucide React for interface icons
- Motion is available as a dependency
- ESM project (`"type": "module"`)

## Local commands

- `npm install` installs dependencies.
- `npm run dev` serves the app on port 3000.
- `npm run build` creates a production build in `dist`.
- `npm run preview` serves the production build locally.
- `npm run lint` runs TypeScript with `tsc --noEmit`.

## Application structure

- `src/main.tsx` mounts the React application and imports the global stylesheet.
- `src/App.tsx` owns the client-side page selection, navigation history, page titles, and quote-query state.
- `src/components/` contains the shared header/footer and page sections.
- `src/data/siteContent.ts` is the source for company details, service records, selling points, testimonials, and career role data.
- `src/assets/images/` contains project photography used by sections.
- `public/` contains static public assets.
- `vite.config.ts` configures React, Tailwind, and copies `src/assets` into the production output for root-relative asset URLs.

## Routes

The app currently uses lightweight History API routing in `src/App.tsx`; no routing package is configured.

| URL | Page content |
| --- | --- |
| `/` | Home hero and company overview |
| `/services` | Interactive service selector and service details |
| `/estimator` | Building maintenance scope estimator |
| `/why-us` | Reasons to choose EverBreeze Comfort |
| `/about` | Company information and careers/application form |
| `/reviews` | Client testimonials |
| `/contact` | Quote request and emergency dispatch contact details |

Header and footer links use these paths. The app listens for `popstate`, so browser back/forward navigation updates the rendered page. If routes are deployed behind a static host, configure that host to serve `index.html` for these paths.

## Key user flows

- Service detail action opens `/contact?service=...` with the selected service preselected.
- Estimator action opens `/contact?service=...&notes=...` with the selected service and generated scope summary prefilled.
- The quote form validates required name, email, and North American phone details client-side, then displays a generated reference number. It currently does not submit to a backend.
- Career application form is implemented client-side in `AboutAndCareersSection`; review that component for its current submission behavior before changing it.

## Content and implementation notes

- Keep business facts and repeated service details in `src/data/siteContent.ts` rather than duplicating them across components.
- Use the existing section components for page content and the shared `Header`/`Footer` for site-wide navigation.
- When adding a route, update route normalization/allowlisting and the page-title map in `src/App.tsx`, and add a navigation link where appropriate.
- When changing quote flow, preserve URL encoding through `URLSearchParams` and keep `ContactSection`'s prefill props in sync.
- Images include root-relative paths such as `/src/assets/images/...`; the Vite copy hook supports those paths in production.
- TypeScript uses bundler module resolution and the `@/*` alias configured in `tsconfig.json` and `vite.config.ts`.

