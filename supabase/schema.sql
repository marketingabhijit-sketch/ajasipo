-- AJASIPO Business Requirement Discovery Survey — Supabase Postgres Schema (v2 w/ Record-Only Voice Notes)
-- Security model:
--   * Public visitors CANNOT read, update, or delete any inquiry rows or voice notes.
--   * Public submissions (and optional audio recordings) go through the Edge Function (/functions/v1/submit-inquiry).
--   * Only authenticated users explicitly added to public.studio_admins can view/manage inquiries & play audio via signed URLs.

create extension if not exists pgcrypto;

-- 1. Studio admin allow-list
create table if not exists public.studio_admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  role text not null default 'admin' check (role in ('owner', 'admin', 'reviewer')),
  created_at timestamptz not null default now()
);

alter table public.studio_admins enable row level security;

drop policy if exists "studio_admins_self_read" on public.studio_admins;
create policy "studio_admins_self_read"
  on public.studio_admins
  for select
  to authenticated
  using ((select auth.uid()) = user_id);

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

revoke execute on function public.is_studio_admin() from public, anon;
grant execute on function public.is_studio_admin() to authenticated;

-- 2. Discovery inquiries table
create table if not exists public.discovery_inquiries (
  id uuid primary key default gen_random_uuid(),
  submission_code text not null unique,
  language text not null default 'en' check (language in ('en', 'as')),
  status text not null default 'new' check (status in ('new', 'reviewing', 'contacted', 'qualified', 'archived')),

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

  answers jsonb not null default '{}'::jsonb,

  internal_notes text not null default '',
  source_path text not null default '/start',
  ip_hash text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_discovery_inquiries_created_at on public.discovery_inquiries (created_at desc);
create index if not exists idx_discovery_inquiries_status on public.discovery_inquiries (status);
create index if not exists idx_discovery_inquiries_industry on public.discovery_inquiries (industry);
create index if not exists idx_discovery_inquiries_ip_hash_created on public.discovery_inquiries (ip_hash, created_at desc);

create or replace function public.touch_updated_at()
returns trigger
language plpgsql
set search_path = public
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

alter table public.discovery_inquiries enable row level security;
revoke all on public.discovery_inquiries from anon;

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

-- 3. Optional voice notes (record-only, no AI transcription)
create table if not exists public.discovery_voice_notes (
  id uuid primary key default gen_random_uuid(),
  inquiry_id uuid not null references public.discovery_inquiries(id) on delete cascade,
  storage_path text not null unique,
  mime_type text not null,
  duration_sec integer not null check (duration_sec >= 0 and duration_sec <= 600),
  file_size_bytes integer not null check (file_size_bytes > 0 and file_size_bytes <= 15728640),
  language text not null default 'en' check (language in ('en', 'as')),
  created_at timestamptz not null default now()
);

create index if not exists idx_discovery_voice_notes_inquiry_id on public.discovery_voice_notes (inquiry_id);

alter table public.discovery_voice_notes enable row level security;
revoke all on public.discovery_voice_notes from anon;

drop policy if exists "admins_select_voice_notes" on public.discovery_voice_notes;
create policy "admins_select_voice_notes"
  on public.discovery_voice_notes
  for select
  to authenticated
  using (public.is_studio_admin());

drop policy if exists "admins_delete_voice_notes" on public.discovery_voice_notes;
create policy "admins_delete_voice_notes"
  on public.discovery_voice_notes
  for delete
  to authenticated
  using (public.is_studio_admin());

-- 4. Private Storage bucket for discovery voice recordings
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'discovery-audio',
  'discovery-audio',
  false,
  15728640,
  array['audio/webm', 'audio/mp4', 'audio/ogg', 'audio/mpeg', 'audio/wav', 'audio/x-wav']
)
on conflict (id) do update
set public = false,
    file_size_limit = excluded.file_size_limit,
    allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "admins_read_discovery_audio" on storage.objects;
create policy "admins_read_discovery_audio"
  on storage.objects
  for select
  to authenticated
  using (bucket_id = 'discovery-audio' and public.is_studio_admin());

drop policy if exists "admins_delete_discovery_audio" on storage.objects;
create policy "admins_delete_discovery_audio"
  on storage.objects
  for delete
  to authenticated
  using (bucket_id = 'discovery-audio' and public.is_studio_admin());
