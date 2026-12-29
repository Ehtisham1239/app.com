-- Owner, 29 Dec 2026 (written request in chat): no page of the site stays hidden from search engines.
-- Each of these places has a text of its own since today (src/lib/place-guides), which its page shows until staff write one in
-- the CMS. So the pages open.
update public.pages
set seo_noindex = false
where seo_noindex is distinct from false
  and slug in (
    'locations-austria', 'locations-belgium', 'locations-canada-calgary', 'locations-canada-montreal',
    'locations-canada-ottawa', 'locations-canada-toronto', 'locations-canada-vancouver', 'locations-czechia',
    'locations-denmark', 'locations-denmark-aarhus', 'locations-finland', 'locations-finland-helsinki',
    'locations-france', 'locations-germany', 'locations-germany-frankfurt', 'locations-germany-munich',
    'locations-ireland', 'locations-ireland-cork', 'locations-italy', 'locations-malta', 'locations-malta-sliema',
    'locations-netherlands', 'locations-netherlands-rotterdam', 'locations-norway', 'locations-poland',
    'locations-russia', 'locations-russia-moscow', 'locations-spain', 'locations-sweden', 'locations-switzerland',
    'locations-switzerland-geneva', 'locations-switzerland-zurich', 'locations-turkey', 'locations-turkey-istanbul',
    'locations-ukraine', 'locations-united-kingdom-birmingham', 'locations-united-kingdom-bradford',
    'locations-united-kingdom-glasgow', 'locations-united-kingdom-leeds', 'locations-united-kingdom-leicester',
    'locations-united-kingdom-london', 'locations-united-kingdom-manchester',
    'locations-united-kingdom-wolverhampton', 'locations-united-states-arizona',
    'locations-united-states-connecticut', 'locations-united-states-indiana', 'locations-united-states-minnesota',
    'locations-united-states-missouri', 'locations-united-states-north-carolina', 'locations-united-states-tennessee',
    'locations-united-states-wisconsin'
  );

-- Eight state pages still held the text of 4 Dec, nearly the same words for every state, which is why they were hidden on
-- 25 Dec. It goes, and the guides take its place. A page that staff have rewritten since keeps its words. The old texts stay
-- in content_revisions.
update public.pages
set body_html = '', excerpt = '', seo_description = null
where body_html like '%Why Do Families Choose Online Quran Classes in%'
  and slug in (
    'locations-united-states-arizona', 'locations-united-states-connecticut', 'locations-united-states-indiana',
    'locations-united-states-minnesota', 'locations-united-states-missouri', 'locations-united-states-north-carolina',
    'locations-united-states-tennessee', 'locations-united-states-wisconsin'
  );
