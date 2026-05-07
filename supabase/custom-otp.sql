-- Phase 2: Custom email OTP (no Supabase magic-link emails)
--
-- Apply this in Supabase SQL Editor.
-- Table stores ONLY hashed OTP + metadata (never store raw OTP).

create table if not exists public.email_otps (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  otp_hash text not null,
  created_at timestamptz not null default now(),
  expires_at timestamptz not null,
  last_sent_at timestamptz not null default now(),
  attempts int not null default 0,
  used_at timestamptz null
);

create index if not exists email_otps_email_idx on public.email_otps (email);
create index if not exists email_otps_expires_idx on public.email_otps (expires_at);

alter table public.email_otps enable row level security;

-- Only service role should access.
drop policy if exists "service role only" on public.email_otps;
create policy "service role only"
on public.email_otps
as restrictive
for all
to public
using (auth.role() = 'service_role')
with check (auth.role() = 'service_role');

