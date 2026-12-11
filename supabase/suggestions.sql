create table if not exists public.skatelib_suggestions (
  id text primary key,
  name text not null check (char_length(name) between 1 and 80),
  group_name text not null,
  subgroup text not null default '',
  description text not null default '',
  submitter text not null default '',
  status text not null default 'pending' check (status in ('pending','accepted','rejected')),
  created_at timestamptz not null default now()
);

-- The website never accesses this table directly. The Edge Function uses
-- the server-only service role key; keep RLS enabled and expose no table policies.
alter table public.skatelib_suggestions enable row level security;
revoke all on public.skatelib_suggestions from anon, authenticated;
