begin;

create table public.vindelton_profiles (
  user_id uuid primary key references auth.users(id) on delete cascade default auth.uid(),
  username text not null unique check (username ~ '^[a-z][a-z0-9_]{2,23}$'),
  nickname text not null check (nickname = btrim(nickname) and char_length(nickname) between 1 and 60)
);

alter table public.vindelton_profiles enable row level security;
revoke all on public.vindelton_profiles from public, anon, authenticated;
grant select, insert (username, nickname), update (nickname) on public.vindelton_profiles to authenticated;

create policy profile_read on public.vindelton_profiles for select to authenticated
  using (user_id = (select auth.uid()));
create policy profile_create on public.vindelton_profiles for insert to authenticated
  with check (user_id = (select auth.uid()));
create policy profile_change_nickname on public.vindelton_profiles for update to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));

create table public.vindelton_workspaces (
  user_id uuid primary key references public.vindelton_profiles(user_id) on delete cascade,
  revision integer not null check (revision > 0),
  snapshot jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.vindelton_workspaces enable row level security;
revoke all on public.vindelton_workspaces from public, anon, authenticated;
grant select on public.vindelton_workspaces to authenticated;
create policy workspace_read on public.vindelton_workspaces for select to authenticated
  using (user_id = (select auth.uid()));

-- The version check prevents stale clients from silently overwriting another device.
-- No caller supplies a target user ID or receives unrestricted table write access.
create function public.vindelton_save_workspace(expected_revision integer, new_snapshot jsonb)
returns integer
language plpgsql
security definer
set search_path = ''
as $$
declare
  caller uuid := auth.uid();
  saved_revision integer;
begin
  if caller is null or not exists (select 1 from public.vindelton_profiles where user_id = caller) then
    raise exception 'A Vindelton profile is required' using errcode = '42501';
  end if;
  if expected_revision is null or expected_revision < 0 or new_snapshot is null
    or pg_catalog.jsonb_typeof(new_snapshot) is distinct from 'object'
    or new_snapshot->'version' is distinct from '1'::jsonb
    or pg_catalog.jsonb_typeof(new_snapshot->'workspace') is distinct from 'object'
    or pg_catalog.jsonb_typeof(new_snapshot->'workspace'->'items') is distinct from 'array'
    or pg_catalog.jsonb_typeof(new_snapshot->'workspace'->'weeks') is distinct from 'object'
    or pg_catalog.jsonb_typeof(new_snapshot->'photos') is distinct from 'object'
    or pg_catalog.octet_length(new_snapshot::text) > 12000000 then
    raise exception 'Invalid or oversized Vindelton workspace' using errcode = '22023';
  end if;

  if expected_revision = 0 then
    insert into public.vindelton_workspaces (user_id, revision, snapshot)
    values (caller, 1, new_snapshot) on conflict (user_id) do nothing
    returning revision into saved_revision;
  else
    update public.vindelton_workspaces
      set snapshot = new_snapshot, revision = revision + 1, updated_at = now()
      where user_id = caller and revision = expected_revision
      returning revision into saved_revision;
  end if;
  if saved_revision is null then
    -- Allow a safe retry if the previous response was lost after commit.
    select revision into saved_revision from public.vindelton_workspaces
      where user_id = caller and revision = expected_revision + 1 and snapshot = new_snapshot;
  end if;
  return saved_revision;
end;
$$;

revoke all on function public.vindelton_save_workspace(integer, jsonb) from public, anon, authenticated;
grant execute on function public.vindelton_save_workspace(integer, jsonb) to authenticated;
commit;
