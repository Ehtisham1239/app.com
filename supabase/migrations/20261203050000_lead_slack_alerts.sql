-- One internal Slack alert per saved lead (owner request, 3 Dec 2026).
-- The row is the dedupe record: the browser-triggered route and the retry worker
-- both claim it before posting, so a retry or an overlapping call cannot post twice.
-- It stores only the reference, Slack channel id, message timestamp and an error code.

create table if not exists public.lead_slack_alerts (
  reference text primary key,
  status text not null default 'claimed' check (status in ('claimed', 'sent', 'failed')),
  channel_id text,
  message_ts text,
  error text,
  claimed_at timestamptz not null default now(),
  sent_at timestamptz
);
alter table public.lead_slack_alerts enable row level security;
revoke all on table public.lead_slack_alerts from public, anon, authenticated;
grant select on table public.lead_slack_alerts to authenticated;

create policy lead_slack_alerts_staff_read on public.lead_slack_alerts
  for select to authenticated using (true);

-- Returns true when the caller may post now: no row yet, a failed row, or a claim older than 5 minutes.
create or replace function public.claim_lead_slack_alert_service(p_reference text)
returns boolean
language sql
security definer
set search_path = ''
as $$
  with claimed as (
    insert into public.lead_slack_alerts as a (reference) values (p_reference)
    on conflict (reference) do update
      set status = 'claimed', claimed_at = now(), error = null
      where a.status = 'failed' or (a.status = 'claimed' and a.claimed_at < now() - interval '5 minutes')
    returning 1
  )
  select exists (select 1 from claimed)
$$;

create or replace function public.record_lead_slack_alert_service(p_reference text, p_ok boolean, p_channel text, p_ts text, p_error text default null)
returns void
language sql
security definer
set search_path = ''
as $$
  update public.lead_slack_alerts
     set status = case when p_ok then 'sent' else 'failed' end,
         channel_id = left(p_channel, 40), message_ts = left(p_ts, 40),
         error = case when p_ok then null else left(coalesce(p_error, 'unknown'), 80) end,
         sent_at = case when p_ok then now() else null end
   where reference = p_reference
$$;

-- Browser path: same one-time proof token as the CRM and email calls.
create or replace function public.claim_lead_slack_alert(p_reference text, p_email text, p_token text)
returns boolean
language sql
security definer
set search_path = ''
as $$
  select case when public.lead_for_notification(p_reference, p_email, p_token) is null then false
              else public.claim_lead_slack_alert_service(p_reference) end
$$;

create or replace function public.record_lead_slack_alert(p_reference text, p_email text, p_token text, p_ok boolean, p_channel text, p_ts text, p_error text default null)
returns void
language sql
security definer
set search_path = ''
as $$
  select case when public.lead_for_notification(p_reference, p_email, p_token) is null then null
              else public.record_lead_slack_alert_service(p_reference, p_ok, p_channel, p_ts, p_error) end
$$;

revoke all on function public.claim_lead_slack_alert_service(text) from public, anon, authenticated;
revoke all on function public.record_lead_slack_alert_service(text, boolean, text, text, text) from public, anon, authenticated;
revoke all on function public.claim_lead_slack_alert(text, text, text) from public, anon, authenticated;
revoke all on function public.record_lead_slack_alert(text, text, text, boolean, text, text, text) from public, anon, authenticated;
grant execute on function public.claim_lead_slack_alert_service(text) to service_role;
grant execute on function public.record_lead_slack_alert_service(text, boolean, text, text, text) to service_role;
grant execute on function public.claim_lead_slack_alert(text, text, text) to anon, service_role;
grant execute on function public.record_lead_slack_alert(text, text, text, boolean, text, text, text) to anon, service_role;
