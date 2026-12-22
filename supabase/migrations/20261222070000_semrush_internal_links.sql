-- 22 Dec 2026 (owner: "ya solve kro" on the Semrush issue export). Two link fixes in published articles.
-- 1) One article linked /pricing/ (trailing slash), which redirects (Semrush 214, permanent redirects).
-- 2) Newer guides had no link, or a single link, from other articles (Semrush 213). Related published
--    articles on the same market or topic now end with a "Read next" section. It is a heading of its own so
--    it never becomes part of the last FAQ answer. Links are skipped when the article already links there
--    or the target is not published. Idempotent; earlier bodies stay in the CMS revision history.
update public.blog_posts set body_html = replace(body_html, 'href="/pricing/"', 'href="/pricing"')
where body_html like '%href="/pricing/"%';

with wanted(source, target, ord) as (values
  ('online-quran-classes-for-kids-canada', 'online-quran-classes-for-adults-canada', 1),
  ('online-quran-lessons-canada-time-zones', 'online-quran-classes-for-adults-canada', 1),
  ('online-quran-lessons-canada-time-zones', 'online-quran-classes-europe-time-zones', 2),
  ('online-quran-classes-for-adults-canada', 'online-quran-classes-for-kids-canada', 1),
  ('online-quran-classes-for-adults-australia', 'best-online-tajweed-classes-in-australia', 1),
  ('online-quran-classes-for-adults-australia', 'best-online-quran-reading-and-tajweed-classes-in-australia', 2),
  ('quran-teacher-online-in-australia', 'best-online-tajweed-classes-in-australia', 1),
  ('quran-teacher-online-in-australia', 'best-online-quran-reading-and-tajweed-classes-in-australia', 2),
  ('quran-teacher-online-in-australia', 'online-quran-classes-for-adults-australia', 3),
  ('online-quran-classes-for-beginners-uk', 'online-quran-classes-uk-school-schedule', 1),
  ('online-quran-classes-for-beginners-uk', 'online-quran-classes-for-kids-uk', 2),
  ('online-quran-classes-for-kids-uk', 'online-quran-classes-uk-school-schedule', 1),
  ('online-quran-classes-for-kids-uk', 'online-quran-classes-for-beginners-uk', 2),
  ('online-quran-classes-uk-school-schedule', 'online-quran-classes-for-kids-uk', 1),
  ('native-arabic-speaking-quran-teacher', 'learn-quranic-arabic-online-beginners-guide', 1),
  ('online-tafseer-classes-what-you-learn', 'learn-quranic-arabic-online-beginners-guide', 1),
  ('choose-online-quran-teacher-usa', 'online-quran-classes-for-adults-usa', 1),
  ('choose-online-quran-teacher-usa', 'female-quran-teacher-online-usa', 2),
  ('online-quran-class-fees-usa-comparison', 'online-quran-classes-for-adults-usa', 1),
  ('online-quran-class-fees-usa-comparison', 'choose-online-quran-teacher-usa', 2),
  ('online-quran-classes-for-adults-usa', 'online-quran-classes-adults-reverts-usa', 1),
  ('female-quran-teacher-online-usa', 'online-quran-classes-adults-reverts-usa', 1),
  ('female-quran-teacher-online-usa', 'online-quran-classes-for-women-and-girls', 2),
  ('female-quran-teacher-online-for-women-and-girls', 'online-quran-classes-for-women-and-girls', 1),
  ('online-quran-lessons-usa-time-zones', 'online-quran-classes-new-zealand-time-zones', 1),
  ('online-quran-lessons-usa-time-zones', 'online-quran-classes-europe-time-zones', 2),
  ('choose-online-quran-classes-kids', 'online-quran-reading-lessons-for-children-with-qualified-teachers', 1),
  ('choose-online-quran-classes-kids', 'how-to-keep-children-engaged-during-online-quran-lessons', 2),
  ('online-quran-classes-kids-uae-school-routine', 'online-quran-lessons-uae-families', 1)
), additions as (
  select s.id, string_agg('<li><a href="/blog/' || t.slug || '">' || replace(replace(replace(t.title, '&', '&amp;'), '<', '&lt;'), '>', '&gt;') || '</a></li>', '' order by w.ord) as items
  from wanted w
  join public.blog_posts s on s.slug = w.source and s.locale = 'en' and s.status = 'published'
  join public.blog_posts t on t.slug = w.target and t.locale = 'en' and t.status = 'published'
  where s.body_html not like '%/blog/' || t.slug || '"%'
  group by s.id
)
update public.blog_posts p set body_html = p.body_html || '<h2>Read next</h2><ul>' || a.items || '</ul>'
from additions a where p.id = a.id and p.body_html not like '%<h2>Read next</h2>%';
