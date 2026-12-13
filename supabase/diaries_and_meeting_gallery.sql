-- ==============================================================================
-- MAMI CONSULTANT — CONTACT DIARIES, CAMPAIGN LOGS & CLIENT MEETING GALLERY
-- Separate, isolated tables for Job Seekers, Hospitals & Clinics, Campaigns & Meeting Media
-- ==============================================================================

create extension if not exists "pgcrypto";

-- 1. Diary 1: Job Seekers
create table if not exists public.job_seekers_diary (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  whatsapp_number text not null,
  email text not null,
  notes text default '',
  consent_whatsapp boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create unique index if not exists idx_job_seekers_unique_whatsapp
  on public.job_seekers_diary (whatsapp_number);

-- 2. Diary 2: Hospitals & Clinics
create table if not exists public.hospitals_diary (
  id uuid primary key default gen_random_uuid(),
  hospital_name text not null,
  whatsapp_number text not null,
  hr_email text not null,
  notes text default '',
  consent_whatsapp boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create unique index if not exists idx_hospitals_unique_whatsapp
  on public.hospitals_diary (whatsapp_number);

-- 3. Client Meeting Gallery (Strictly separate from ordinary website images)
create table if not exists public.client_meeting_gallery (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text default '',
  category text not null check (
    category in (
      'Client Meeting Photos',
      'Client Meeting Videos',
      'Hospital Meeting Photos',
      'Hospital Meeting Videos',
      'General Photos',
      'General Videos'
    )
  ),
  meeting_name text default '',
  media_type text not null check (media_type in ('image', 'video')),
  url text not null,
  public_id text default '',
  format text default '',
  size_bytes bigint default 0,
  created_at timestamptz not null default now()
);

-- 4. Bulk Campaign Activity Logs (Email & WhatsApp)
create table if not exists public.campaign_logs (
  id uuid primary key default gen_random_uuid(),
  diary_type text not null check (diary_type in ('job_seekers', 'hospitals')),
  channel text not null check (channel in ('email', 'whatsapp')),
  subject text default '',
  message_body text not null,
  recipient_count integer not null default 0,
  success_count integer not null default 0,
  failed_count integer not null default 0,
  status text not null default 'Pending',
  details jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

-- Enable RLS
alter table public.job_seekers_diary enable row level security;
alter table public.hospitals_diary enable row level security;
alter table public.client_meeting_gallery enable row level security;
alter table public.campaign_logs enable row level security;

-- Policies
drop policy if exists "Permissive job_seekers_diary" on public.job_seekers_diary;
create policy "Permissive job_seekers_diary" on public.job_seekers_diary for all using (true) with check (true);

drop policy if exists "Permissive hospitals_diary" on public.hospitals_diary;
create policy "Permissive hospitals_diary" on public.hospitals_diary for all using (true) with check (true);

drop policy if exists "Permissive client_meeting_gallery" on public.client_meeting_gallery;
create policy "Permissive client_meeting_gallery" on public.client_meeting_gallery for all using (true) with check (true);

drop policy if exists "Permissive campaign_logs" on public.campaign_logs;
create policy "Permissive campaign_logs" on public.campaign_logs for all using (true) with check (true);

grant all on table public.job_seekers_diary to anon, authenticated, service_role;
grant all on table public.hospitals_diary to anon, authenticated, service_role;
grant all on table public.client_meeting_gallery to anon, authenticated, service_role;
grant all on table public.campaign_logs to anon, authenticated, service_role;

-- Realtime
alter publication supabase_realtime add table public.job_seekers_diary;
alter publication supabase_realtime add table public.hospitals_diary;
alter publication supabase_realtime add table public.client_meeting_gallery;
alter publication supabase_realtime add table public.campaign_logs;
