-- AJASIPO Business Requirement Discovery Survey — Supabase Postgres Schema
-- Run this in Supabase SQL Editor on a fresh project.
-- Security model:
--   * Public visitors CANNOT read, update, or delete any inquiry rows.
--   * Public submissions are written through the Edge Function (/functions/v1/submit-inquiry)
--     using the server-side service role key (with validation, honeypot, and rate limiting).
--   * Only authenticated users explicitly added to public.studio_admins can view/manage inquiries.

create extension if not exists pgcrypto;

-- 1. Studio admin allow-list (managed by database owner)
create table if not exists public.studio_admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  role text not null default 'admin' check (role in ('owner', 'admin', 'reviewer')),
  created_at timestamptz not null default now()
);

alter table public.studio_admins enable row level security;

-- Admins can verify their own membership only
drop policy if exists "studio_admins_self_read" on public.studio_admins;
create policy "studio_admins_self_read"
  on public.studio_admins
  for select
  to authenticated
  using (auth.uid() = user_id);

-- Helper function checking admin membership without recursive RLS issues
create or replace function public.is_studio_admin()
returns boolean
language sql
security definer
set search_path = public
stable
as $$
  select exists (
    select 1 from public.studio_admins sa
    where sa.user_id = auth.uid()
  );
$$;

-- 2. Discovery inquiries table
create table if not exists public.discovery_inquiries (
  id uuid primary key default gen_random_uuid(),
  submission_code text not null unique,
  language text not null default 'en' check (language in ('en', 'as')),
  status text not null default 'new' check (status in ('new', 'reviewing', 'contacted', 'qualified', 'archived')),

  -- Indexed top-level summary fields for fast filtering & search
  full_name text not null,
  business_name text not null,
  industry text not null,
  location text,
  role text,
  email text not null,
  phone text,
  timeline text,
  budget_status text,
  budget_range text,
  primary_problem text,
  requested_solutions text[] not null default '{}',

  -- Complete structured answers payload (stages 1–7 + conditional answers)
  answers jsonb not null default '{}'::jsonb,

  -- Internal studio workflow fields
  internal_notes text not null default '',
  source_path text not null default '/start',
  ip_hash text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_discovery_inquiries_created_at
  on public.discovery_inquiries (created_at desc);

create index if not exists idx_discovery_inquiries_status
  on public.discovery_inquiries (status);

create index if not exists idx_discovery_inquiries_industry
  on public.discovery_inquiries (industry);

create index if not exists idx_discovery_inquiries_ip_hash_created
  on public.discovery_inquiries (ip_hash, created_at desc);

-- Auto-update updated_at
create or replace function public.touch_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_discovery_inquiries_updated on public.discovery_inquiries;
create trigger trg_discovery_inquiries_updated
  before update on public.discovery_inquiries
  for each row
  execute function public.touch_updated_at();

-- Strict Row Level Security
alter table public.discovery_inquiries enable row level security;

-- Revoke direct anonymous access completely
revoke all on public.discovery_inquiries from anon;

-- Only authenticated studio admins may SELECT or UPDATE inquiries
drop policy if exists "admins_select_inquiries" on public.discovery_inquiries;
create policy "admins_select_inquiries"
  on public.discovery_inquiries
  for select
  to authenticated
  using (public.is_studio_admin());

drop policy if exists "admins_update_inquiries" on public.discovery_inquiries;
create policy "admins_update_inquiries"
  on public.discovery_inquiries
  for update
  to authenticated
  using (public.is_studio_admin())
  with check (public.is_studio_admin());

-- After creating your admin user in Supabase Authentication > Users, run:
-- insert into public.studio_admins (user_id, email, role)
-- values ('YOUR-AUTH-USER-UUID', 'your-email@ajasipo.com', 'owner');
