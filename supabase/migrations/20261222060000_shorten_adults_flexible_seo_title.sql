-- Audit (Ubersuggest, 22 Dec 2026): SEO title was 66 characters (too long for search results).
update public.blog_posts
set seo_title = 'Flexible Online Quran Classes for Adults in Australia'
where slug = 'online-quran-classes-for-adults-with-flexible-timings'
  and seo_title = 'Online Quran Classes for Adults with Flexible Timings in Australia';
