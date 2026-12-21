-- 21 Dec 2026 (owner, "ab sari site ko optimize kro"). A live crawl of all 163 sitemap pages found two blog search
-- titles that Google cuts off (page title with the " · OQC" suffix was 71 and 81 characters). Shortened to the head of
-- the same title; the article headings, slugs and bodies are unchanged. Runs only if the CMS value is still the old one.
update public.blog_posts
set seo_title = 'Online Quran Classes for Reverts in Australia'
where slug = 'online-quran-classes-for-reverts-finding-the-right-learning-support'
  and seo_title = 'Online Quran Classes for Reverts: Finding the Right Learning Support in Australia';

update public.blog_posts
set seo_title = 'Online Quran Learning for Adults Who Cannot Read Arabic'
where slug = 'online-quran-learning-for-adults-who-cannot-read-arabic'
  and seo_title = 'Online Quran Learning for Adults Who Cannot Read Arabic: Beginner Guide';
