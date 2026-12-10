create extension if not exists pgcrypto;

create table if not exists public.quote_requests (
  id uuid primary key default gen_random_uuid(),
  reference text not null unique default ('EBC-' || upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 8))),
  name text not null check (char_length(name) between 1 and 120),
  organization text check (organization is null or char_length(organization) <= 180),
  email text not null check (char_length(email) <= 254),
  phone text not null check (char_length(phone) between 7 and 40),
  service text not null check (char_length(service) between 1 and 160),
  urgency text not null check (urgency in ('standard', 'emergency')),
  details text check (details is null or char_length(details) <= 5000),
  status text not null default 'new' check (status in ('new', 'in_progress', 'completed', 'archived')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists quote_requests_created_at_idx on public.quote_requests (created_at desc);
create index if not exists quote_requests_status_idx on public.quote_requests (status, created_at desc);

alter table public.quote_requests enable row level security;
revoke all on public.quote_requests from anon, authenticated;
grant select, update on public.quote_requests to authenticated;

drop policy if exists "Admins can view quote requests" on public.quote_requests;
create policy "Admins can view quote requests" on public.quote_requests
  for select to authenticated using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

drop policy if exists "Admins can update quote requests" on public.quote_requests;
create policy "Admins can update quote requests" on public.quote_requests
  for update to authenticated
  using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
  with check ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

create or replace function public.submit_quote_request(
  p_name text, p_organization text, p_email text, p_phone text,
  p_service text, p_urgency text, p_details text
) returns text
language plpgsql security definer
set search_path = ''
as $$
declare v_reference text;
begin
  if nullif(trim(p_name), '') is null or char_length(trim(p_name)) > 120 then raise exception 'Invalid name'; end if;
  if nullif(trim(p_email), '') is null or char_length(trim(p_email)) > 254 then raise exception 'Invalid email'; end if;
  if nullif(trim(p_phone), '') is null or char_length(trim(p_phone)) > 40 then raise exception 'Invalid phone'; end if;
  if nullif(trim(p_service), '') is null or char_length(trim(p_service)) > 160 then raise exception 'Invalid service'; end if;
  if p_urgency not in ('standard', 'emergency') then raise exception 'Invalid urgency'; end if;
  if p_details is not null and char_length(p_details) > 5000 then raise exception 'Details are too long'; end if;

  insert into public.quote_requests (name, organization, email, phone, service, urgency, details)
  values (trim(p_name), nullif(trim(p_organization), ''), trim(p_email), trim(p_phone), trim(p_service), p_urgency, nullif(trim(p_details), ''))
  returning reference into v_reference;
  return v_reference;
end;
$$;

revoke all on function public.submit_quote_request(text,text,text,text,text,text,text) from public;
revoke execute on function public.submit_quote_request(text,text,text,text,text,text,text) from anon, authenticated;
grant execute on function public.submit_quote_request(text,text,text,text,text,text,text) to service_role;

create or replace function public.set_quote_updated_at()
returns trigger language plpgsql set search_path = '' as $$
begin new.updated_at = now(); return new; end;
$$;

drop trigger if exists quote_requests_updated_at on public.quote_requests;
create trigger quote_requests_updated_at before update on public.quote_requests
for each row execute function public.set_quote_updated_at();
