-- Deploy both notification routes with a configured server client before applying.
-- Public enquiry submission and proof-bound lead lookups retain their existing grants.
revoke execute on function public.record_lead_crm_sync(text, text, text, boolean, text)
  from public, anon, authenticated;
grant execute on function public.record_lead_crm_sync(text, text, text, boolean, text)
  to service_role;
