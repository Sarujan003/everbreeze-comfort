# Supabase setup: quote requests and admin

## 1. Create the Supabase project

Create a project in Supabase and save its project URL and publishable (or legacy `anon`) key. Never put the `service_role` key in this Vite app or any `VITE_` variable.

## 2. Create the database objects

Open **SQL Editor → New query**, paste and run [`supabase/migrations/202612080001_quote_requests.sql`](supabase/migrations/202612080001_quote_requests.sql). It creates the quote table, a public submission RPC, and row-level security that reserves viewing/updating records for users with the `admin` app metadata role.

## 3. Configure Auth

In **Authentication → Providers**, enable Email. In **Authentication → URL Configuration**, set the production Site URL and add your deployed origin and local development origin (for example `http://localhost:3000`) to Redirect URLs. Keep email confirmation enabled for admin accounts.

In **Authentication → Users**, invite the admin email address. Do not enable public sign-ups just for the admin panel. After the invited user exists, open **SQL Editor** and run this, replacing the email with the exact invited email:

```sql
update auth.users
set raw_app_meta_data = coalesce(raw_app_meta_data, '{}'::jsonb) || '{"role":"admin"}'::jsonb
where email = 'admin@example.com';
```

Have the admin sign out and back in after changing app metadata so the new JWT includes the role. Only trusted project owners should be able to modify `app_metadata`.

## 4. Configure this app

Copy `.env.example` to `.env.local` and set:

```dotenv
VITE_SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
VITE_SUPABASE_ANON_KEY=YOUR_PUBLISHABLE_OR_ANON_KEY
```

Set the same two environment variables in the hosting provider's project settings, then redeploy. The browser key is intended to be public; database policies are the access boundary. Do not configure a service role key in the website.

## 5. Configure quote email delivery

Quote submissions are handled by `supabase/functions/send-quote-request/index.ts`. The function saves the request, emails a full notification to the admin, and sends a confirmation with the reference number to the client. SMTP credentials stay in Supabase Edge Function secrets and are never included in the browser bundle.

Install the Supabase CLI and sign in. From the project directory, link the Supabase project using the project reference from its dashboard URL:

```sh
npx supabase login
npx supabase link --project-ref lixjjddummfyminygrzi
```

Configure SMTP credentials on the email account/provider you will send from. For Gmail, enable 2-Step Verification and create an App Password in Google Account security settings. Use the full Gmail address as `SMTP_USER`, the generated App Password as `SMTP_PASSWORD` (not your normal account password), `smtp.gmail.com` as `SMTP_HOST`, and port `465` for SSL. The sender address should be that same authenticated mailbox. For another mail provider, use its SMTP host, port and credentials.

Set the secrets without adding them to `.env` or committing them. Run these one by one in a terminal and enter the values when prompted:

```sh
npx supabase secrets set SMTP_HOST
npx supabase secrets set SMTP_PORT
npx supabase secrets set SMTP_USER
npx supabase secrets set SMTP_PASSWORD
npx supabase secrets set SMTP_FROM_EMAIL
npx supabase secrets set SMTP_FROM_NAME
npx supabase secrets set QUOTE_ADMIN_EMAIL
```

Deploy the function:

```sh
npx supabase functions deploy send-quote-request --no-verify-jwt
```

The function validates the submitted fields and handles public quote submissions itself. Keep the database function restricted to `service_role` by applying both migration files in order in the Supabase SQL Editor. If the first migration was already run, run `202612080002_restrict_quote_submission.sql` after it to remove direct anonymous RPC submission access. Do not expose the service-role key in frontend configuration.

Send a test request with an inbox you can check. Confirm the row appears in `/admin/quotes`, the admin notification arrives, and the client confirmation arrives. For Gmail, review Spam if a message is delayed.

## 6. Use the panel

Visit `/admin/quotes`, sign in with the invited admin credentials, and review or filter requests. Status changes are saved to Supabase. Public quote forms submit through `submit_quote_request`; the generated reference is returned only after the database confirms the insert.

For the demo email settings screen, run `supabase/migrations/202612080003_email_settings.sql` in SQL Editor, then deploy both Edge Functions:

```sh
npx supabase functions deploy admin-email-settings
npx supabase functions deploy send-quote-request --no-verify-jwt
```

Then visit `/admin/settings`, enter the SMTP host, port, sender mailbox, Google App Password, and admin notification address. The settings function checks the signed-in admin role before saving; the SMTP password is only selected server-side by the quote mailer and is never returned to the browser. This demo configuration stores the password in a server-only table, protected from public and authenticated table access by grants and RLS. For production, use managed Edge Function secrets instead.

## Security notes

- Anonymous users can execute only the validated quote submission function; they have no direct table access.
- Authenticated users can read/update requests only when their signed JWT has `app_metadata.role = admin`.
- Avoid storing passwords or payment details in the free-text request field. Add rate limiting/CAPTCHA at the edge before broad public launch if the endpoint attracts spam.
