-- 익명 피드백 횟수 제한. 접속 주소 원문은 저장하지 않고, 서버가 만든 해시만 하루 보관한다.
create table public.anonymous_feedback_log (
  id bigint generated always as identity primary key,
  sender_hash text not null,
  created_at timestamptz not null default now()
);
create index anonymous_feedback_log_sender_idx
  on public.anonymous_feedback_log (sender_hash, created_at);
create index anonymous_feedback_log_created_at_idx
  on public.anonymous_feedback_log (created_at);

-- 정책을 두지 않아 서버(service_role)만 읽고 쓸 수 있다.
alter table public.anonymous_feedback_log enable row level security;
revoke all on public.anonymous_feedback_log from anon, authenticated;
grant all on public.anonymous_feedback_log to service_role;

-- 10분에 5개까지 저장한다. 저장했으면 true, 제한에 걸렸으면 false.
create function public.post_anonymous_feedback(
  p_service_id uuid,
  p_kind public.feedback_kind,
  p_body text,
  p_sender_hash text
) returns boolean
language plpgsql
security invoker
set search_path = ''
as $$
begin
  -- 같은 사람이 동시에 여러 번 보내도 횟수를 정확히 센다.
  perform pg_advisory_xact_lock(hashtextextended(p_sender_hash, 0));

  delete from public.anonymous_feedback_log
    where created_at < now() - interval '1 day';

  if (
    select count(*) from public.anonymous_feedback_log
    where sender_hash = p_sender_hash and created_at > now() - interval '10 minutes'
  ) >= 5 then
    return false;
  end if;

  insert into public.feedback (service_id, author_id, kind, body)
    values (p_service_id, null, p_kind, p_body);
  insert into public.anonymous_feedback_log (sender_hash) values (p_sender_hash);
  return true;
end;
$$;

revoke execute on function
  public.post_anonymous_feedback(uuid, public.feedback_kind, text, text)
  from public, anon, authenticated;
grant execute on function
  public.post_anonymous_feedback(uuid, public.feedback_kind, text, text)
  to service_role;
