-- 21 Dec 2026 (owner, "identify and fix all issues or jo app ko best lga wo kro"). The 17 Nov 2026 owner decision
-- (next.config.mjs) kept the Nazara course and unpublished the duplicate "Quran Recitation" course, which 301s to
-- /courses/quran-nazara. A live crawl on 21 Dec found it published again: listed in the sitemap, with a card on the
-- home page and /courses that only leads to a redirect. Archived (not deleted), so it can be restored from the CMS.
update public.courses
set status = 'archived'
where slug = 'quran-recitation' and status = 'published';
