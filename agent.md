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

## Supabase quote and email system

The site saves client quote requests to Supabase. The admin console uses Supabase Auth and includes `/admin` (overview), `/admin/quotes` (request management), and `/admin/settings` (SMTP configuration). The public form invokes the `send-quote-request` Supabase Edge Function. That function writes the quote using the restricted `submit_quote_request` database function and sends an admin notification plus a client confirmation. The SMTP password is only handled by the Edge Functions and is not sent back to the browser.

Important files:

- `src/lib/supabase.ts`: browser Supabase client, initialized from Vite public URL/key variables.
- `src/components/ContactSection.tsx`: quote submission invokes `send-quote-request`.
- `src/components/AdminQuotesPage.tsx`: admin routes, quote list, and email settings form.
- `supabase/migrations/202612080001_quote_requests.sql`: quote table, status policies, and submission RPC.
- `supabase/migrations/202612080002_restrict_quote_submission.sql`: removes direct public execution of the submission RPC; Edge Function service role only.
- `supabase/migrations/202612080003_email_settings.sql`: server-only SMTP settings table.
- `supabase/functions/send-quote-request/index.ts`: public quote submission, persistence, and both emails.
- `supabase/functions/admin-email-settings/index.ts`: verifies the admin JWT role and reads/writes SMTP settings.
- `.vscode/settings.json`: enables Deno language support for Supabase Edge Function files. The functions run in Deno, not in the Vite browser TypeScript environment.

### Initial Supabase project setup

1. Create a Supabase project. Project reference is the dashboard URL segment after `/project/`. The API URL is `https://PROJECT_REF.supabase.co`.
2. In **Project Settings → API Keys** or the project **Connect** dialog, get the Project URL and publishable key (or legacy anon key). Put them in the local ignored `.env` or `.env.local`:

   ```dotenv
   VITE_SUPABASE_URL=https://PROJECT_REF.supabase.co
   VITE_SUPABASE_ANON_KEY=YOUR_PUBLISHABLE_OR_ANON_KEY
   ```

   These are browser values; never add the Supabase `service_role` key to a `VITE_` variable or ship it to the browser. Restart Vite after editing environment variables.

3. Run the three SQL files, in numeric order, in Supabase **SQL Editor → New query**. Run each file once, sequentially: `202612080001_quote_requests.sql`, then `202612080002_restrict_quote_submission.sql`, then `202612080003_email_settings.sql`. If migration 001 has already been run, do not rerun it unnecessarily; run the missing later migrations. Migration 003 must be applied before using `/admin/settings` or sending email.
4. In **Authentication → Sign In / Providers**, enable Email. Under **Authentication → URL Configuration**, use the production site origin for Site URL and add the production origin and local origin (usually `http://localhost:3000`) to Redirect URLs.
5. In **Authentication → Users**, invite the intended admin. Do not enable public sign-ups for this. After the user exists, set the admin role from trusted SQL Editor:

   ```sql
   update auth.users
   set raw_app_meta_data = coalesce(raw_app_meta_data, '{}'::jsonb) || '{"role":"admin"}'::jsonb
   where email = 'admin@example.com';
   ```

   Replace the email exactly. Sign out and back in after changing the role so the new JWT carries `app_metadata.role = admin`. Admin table access and the settings function both rely on that claim.

### Supabase CLI login, link, and function deployment

Run commands from the project root. On Windows PowerShell, do **not** append `\` to a command; it is not a PowerShell line continuation and may become part of the project reference or function name.

1. Install/sign in through the interactive CLI flow:

   ```powershell
   npx supabase logout
   npx supabase login
   ```

   Open the browser URL printed by the CLI and approve the request. The short code on the authorization page is a verification code to enter into the waiting CLI prompt; it is not an access token. Wait for the terminal to say login succeeded. If using `--token`, it must be a Supabase Personal Access Token in the `sbp_...` format, not the short verification code. Never paste a PAT into chat or commit it.

2. Link the local project (replace the ref with the correct one if using another project):

   ```powershell
   npx supabase link --project-ref lixjjddummfyminygrzi
   ```

3. Deploy both functions after migrations 001–003 have been applied:

   ```powershell
   npx supabase functions deploy admin-email-settings --project-ref lixjjddummfyminygrzi
   npx supabase functions deploy send-quote-request --project-ref lixjjddummfyminygrzi --no-verify-jwt
   ```

   The settings function keeps default JWT verification enabled. The quote function is intentionally deployed with `--no-verify-jwt` because visitors submit requests without signing in; it validates the payload itself. Do not disable JWT verification on the settings function.

### Configure demo SMTP settings and test

1. For Gmail SMTP, enable Google 2-Step Verification and create an App Password in Google Account security settings. Use the full mailbox address, not the ordinary Gmail password. Do not send the App Password in chat, add it to `.env`, or commit it.
2. Sign in as the authorized administrator and open `/admin/settings`. Enter:
   - SMTP server: `smtp.gmail.com`
   - SMTP port: `465` (SSL)
   - Sender email: the Gmail mailbox used to generate the App Password
   - Google App Password: the generated app password
   - Admin notification email: mailbox that should receive new quote alerts
3. Save, then submit a test request using a client email inbox you can check. Confirm the record appears at `/admin/quotes`, the admin notification arrives, and the client confirmation includes its reference. Check spam/junk if delayed. Check Supabase **Edge Functions → Logs** if function calls fail.
4. For production, prefer managed Edge Function secrets or a transactional email provider rather than storing an email account password in the settings table. The current panel/table workflow is intended as a demo convenience; rotate/revoke the App Password when the demo is over.

### Frontend deployment checklist

1. Run `npm run lint` and `npm run build` from the project root.
2. In the frontend host (for example Vercel), configure `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` for the production environment, then redeploy. Never configure a service-role key in frontend environment variables.
3. Configure SPA fallback/rewrites so direct navigation and refresh work for `/admin`, `/admin/quotes`, `/admin/settings`, and the public routes. `vercel.json` currently contains the Vercel routing configuration; preserve the SPA rewrite when changing hosting.
4. Open the deployed site, sign in at `/admin`, check all three admin routes, and submit one end-to-end test request. Client and server configuration are separate: setting local `.env` does not configure the production host or Supabase function.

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
| `/admin` | Authenticated operations overview |
| `/admin/quotes` | Authenticated quote inbox and status management |
| `/admin/settings` | Authenticated SMTP demo settings |

Header and footer links use these paths. The app listens for `popstate`, so browser back/forward navigation updates the rendered page. If routes are deployed behind a static host, configure that host to serve `index.html` for these paths.

## Key user flows

- Service detail action opens `/contact?service=...` with the selected service preselected.
- Estimator action opens `/contact?service=...&notes=...` with the selected service and generated scope summary prefilled.
- The quote form validates client details and calls the `send-quote-request` Edge Function; the returned database reference is shown after successful persistence and email delivery.
- Career application form is implemented client-side in `AboutAndCareersSection`; review that component for its current submission behavior before changing it.

## Content and implementation notes

- Keep business facts and repeated service details in `src/data/siteContent.ts` rather than duplicating them across components.
- Use the existing section components for page content and the shared `Header`/`Footer` for site-wide navigation.
- When adding a route, update route normalization/allowlisting and the page-title map in `src/App.tsx`, and add a navigation link where appropriate.
- When changing quote flow, preserve URL encoding through `URLSearchParams` and keep `ContactSection`'s prefill props in sync.
- Keep secrets out of browser code and `VITE_` environment variables. Never expose the Supabase service-role key or SMTP App Password to clients.
- When changing Supabase schema, add a numbered SQL file under `supabase/migrations/` and document whether it is a fresh-project or follow-up migration.
- Images include root-relative paths such as `/src/assets/images/...`; the Vite copy hook supports those paths in production.
- TypeScript uses bundler module resolution and the `@/*` alias configured in `tsconfig.json` and `vite.config.ts`.

