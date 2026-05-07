-- Phase 3: Core SaaS tables (Dashboard + Reddit connection)
-- Apply in Supabase SQL editor.
--
-- Notes:
-- - Tokens are stored as text for now; for production, prefer encryption (Vault/KMS) and rotate secrets.
-- - RLS is enabled on all tables with user-scoped policies via auth.uid().

-- Helpers
create extension if not exists pgcrypto;

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- reddit_accounts
create table if not exists public.reddit_accounts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  reddit_username text not null,
  reddit_user_id text not null,
  access_token text not null,
  refresh_token text not null,
  expires_at timestamptz not null,
  connected_at timestamptz not null default now(),
  last_sync_at timestamptz null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id, reddit_user_id)
);

create index if not exists reddit_accounts_user_idx on public.reddit_accounts (user_id);

drop trigger if exists reddit_accounts_set_updated_at on public.reddit_accounts;
create trigger reddit_accounts_set_updated_at
before update on public.reddit_accounts
for each row execute function public.set_updated_at();

alter table public.reddit_accounts enable row level security;

drop policy if exists "reddit_accounts_select_own" on public.reddit_accounts;
create policy "reddit_accounts_select_own"
on public.reddit_accounts
for select
to authenticated
using (auth.uid() = user_id);

drop policy if exists "reddit_accounts_insert_own" on public.reddit_accounts;
create policy "reddit_accounts_insert_own"
on public.reddit_accounts
for insert
to authenticated
with check (auth.uid() = user_id);

drop policy if exists "reddit_accounts_update_own" on public.reddit_accounts;
create policy "reddit_accounts_update_own"
on public.reddit_accounts
for update
to authenticated
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

drop policy if exists "reddit_accounts_delete_own" on public.reddit_accounts;
create policy "reddit_accounts_delete_own"
on public.reddit_accounts
for delete
to authenticated
using (auth.uid() = user_id);

-- keywords
create table if not exists public.keywords (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  keyword text not null,
  subreddit text null,
  enabled boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists keywords_user_idx on public.keywords (user_id);
create index if not exists keywords_enabled_idx on public.keywords (enabled);

drop trigger if exists keywords_set_updated_at on public.keywords;
create trigger keywords_set_updated_at
before update on public.keywords
for each row execute function public.set_updated_at();

alter table public.keywords enable row level security;

drop policy if exists "keywords_crud_own" on public.keywords;
create policy "keywords_crud_own"
on public.keywords
for all
to authenticated
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

-- leads
create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  reddit_account_id uuid null references public.reddit_accounts(id) on delete set null,
  username text not null,
  subreddit text not null,
  keyword text not null,
  post_title text not null,
  post_url text null,
  detected_at timestamptz not null default now(),
  status text not null default 'new', -- new | contacted | replied | ignored | qualified | disqualified
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists leads_user_idx on public.leads (user_id);
create index if not exists leads_detected_at_idx on public.leads (detected_at desc);
create index if not exists leads_status_idx on public.leads (status);

drop trigger if exists leads_set_updated_at on public.leads;
create trigger leads_set_updated_at
before update on public.leads
for each row execute function public.set_updated_at();

alter table public.leads enable row level security;

drop policy if exists "leads_crud_own" on public.leads;
create policy "leads_crud_own"
on public.leads
for all
to authenticated
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

-- campaigns
create table if not exists public.campaigns (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  status text not null default 'draft', -- draft | active | paused | archived
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists campaigns_user_idx on public.campaigns (user_id);

drop trigger if exists campaigns_set_updated_at on public.campaigns;
create trigger campaigns_set_updated_at
before update on public.campaigns
for each row execute function public.set_updated_at();

alter table public.campaigns enable row level security;

drop policy if exists "campaigns_crud_own" on public.campaigns;
create policy "campaigns_crud_own"
on public.campaigns
for all
to authenticated
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

-- user_settings
create table if not exists public.user_settings (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  timezone text null,
  theme text not null default 'dark',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id)
);

drop trigger if exists user_settings_set_updated_at on public.user_settings;
create trigger user_settings_set_updated_at
before update on public.user_settings
for each row execute function public.set_updated_at();

alter table public.user_settings enable row level security;

drop policy if exists "user_settings_crud_own" on public.user_settings;
create policy "user_settings_crud_own"
on public.user_settings
for all
to authenticated
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

