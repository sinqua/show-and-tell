-- 서비스와 피드백
create table public.services (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  title text not null check (char_length(btrim(title)) between 1 and 60),
  url text not null check (url ~* '^https?://[^\s]+$' and char_length(url) <= 2000),
  description text not null check (char_length(btrim(description)) between 1 and 500),
  created_at timestamptz not null default now()
);
create index services_created_at_idx on public.services (created_at desc);
create index services_owner_id_idx on public.services (owner_id);

create type public.feedback_kind as enum ('praise', 'suggestion');

create table public.feedback (
  id uuid primary key default gen_random_uuid(),
  service_id uuid not null references public.services (id) on delete cascade,
  -- 익명 피드백은 null
  author_id uuid references auth.users (id) on delete set null,
  kind public.feedback_kind not null,
  body text not null check (char_length(btrim(body)) between 1 and 1000),
  created_at timestamptz not null default now()
);
create index feedback_service_id_idx on public.feedback (service_id, created_at desc);
create index feedback_author_id_idx on public.feedback (author_id);

-- 권한: 읽기는 누구나, 쓰기는 본인 것만
alter table public.services enable row level security;
alter table public.feedback enable row level security;

revoke all on public.services, public.feedback from anon, authenticated;
grant select on public.services, public.feedback to anon, authenticated;
grant insert (title, url, description), update (title, url, description), delete
  on public.services to authenticated;
grant insert (service_id, author_id, kind, body), delete on public.feedback to authenticated;
grant all on public.services, public.feedback to service_role;

create policy "services: anyone can read" on public.services
  for select to anon, authenticated using (true);
create policy "services: owner can insert" on public.services
  for insert to authenticated with check (owner_id = (select auth.uid()));
create policy "services: owner can update" on public.services
  for update to authenticated
  using (owner_id = (select auth.uid())) with check (owner_id = (select auth.uid()));
create policy "services: owner can delete" on public.services
  for delete to authenticated using (owner_id = (select auth.uid()));

create policy "feedback: anyone can read" on public.feedback
  for select to anon, authenticated using (true);
create policy "feedback: author can insert" on public.feedback
  for insert to authenticated with check (author_id = (select auth.uid()));
create policy "feedback: author can delete" on public.feedback
  for delete to authenticated using (author_id = (select auth.uid()));

-- 익명(anon) 쓰기 정책은 일부러 두지 않는다. 공개 키로 누구나 대량 등록할 수 있으므로,
-- 익명 피드백은 스팸 확인을 거친 뒤 서버가 service_role로 저장한다.

create view public.service_board with (security_invoker = on) as
select
  s.id, s.title, s.url, s.description, s.created_at,
  count(f.id) filter (where f.kind = 'praise') as praise_count,
  count(f.id) filter (where f.kind = 'suggestion') as suggestion_count
from public.services s
left join public.feedback f on f.service_id = s.id
group by s.id;

revoke all on public.service_board from anon, authenticated;
grant select on public.service_board to anon, authenticated;
