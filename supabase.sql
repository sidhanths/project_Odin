-- Run once in Supabase: SQL Editor, New query, paste, Run. Safe to run again.
create table if not exists public.docs (
  user_id    uuid not null default auth.uid() references auth.users (id) on delete cascade,
  id         text not null check (char_length(id) <= 64),
  data       jsonb not null,
  updated_at timestamptz not null default now(),
  primary key (user_id, id)
);

-- Each person can only ever reach their own rows. Signed-out visitors reach nothing.
alter table public.docs enable row level security;
drop policy if exists "own docs" on public.docs;
create policy "own docs" on public.docs for all to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);
revoke all on public.docs from anon;
grant select, insert, update, delete on public.docs to authenticated;

-- Lets the daily job keep the free project awake. It returns 1 and reads nothing.
create or replace function public.ping() returns int language sql stable set search_path = '' as 'select 1';
grant execute on function public.ping() to anon, authenticated;
