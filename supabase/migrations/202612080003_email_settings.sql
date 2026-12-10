create table if not exists public.quote_email_settings (
  id boolean primary key default true check (id),
  smtp_host text not null default 'smtp.gmail.com',
  smtp_port integer not null default 465 check (smtp_port between 1 and 65535),
  smtp_user text not null,
  smtp_password text not null,
  admin_email text not null,
  updated_at timestamptz not null default now()
);

alter table public.quote_email_settings enable row level security;
revoke all on public.quote_email_settings from public, anon, authenticated;
grant select, insert, update on public.quote_email_settings to service_role;
