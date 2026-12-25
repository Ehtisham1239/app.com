-- 25 Dec 2026 (owner, answered in chat "full authority, solve all of these" to the question whether these eight
-- pages should be hidden from Google until each has its own text). The pages published on 4 Dec share most of
-- their text with each other. They stay live for visitors, carry noindex and leave the sitemap. Set
-- seo_noindex back to false for a state once it has its own local text. Maryland and Massachusetts are unchanged.
update public.pages set seo_noindex = true
where slug in (
  'locations-united-states-north-carolina',
  'locations-united-states-minnesota',
  'locations-united-states-arizona',
  'locations-united-states-wisconsin',
  'locations-united-states-missouri',
  'locations-united-states-connecticut',
  'locations-united-states-indiana',
  'locations-united-states-tennessee'
) and seo_noindex is distinct from true;
