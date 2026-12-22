-- 22 Dec 2026 (owner: "ab sari seo dakho or jitna bi kam haan wo kro"). The site crawl of 21 Dec 2026 found
-- four blog addresses answering 404, linked from seven published articles (9 links). None of the four was
-- ever published. Point each link at the published page on the same topic. Only the href changes.
-- Idempotent: once replaced, the old addresses no longer match.
update public.blog_posts
set body_html = replace(replace(replace(replace(body_html,
      'href="/blog/female-quran-teachers-for-online-reading-and-tajweed-lessons"', 'href="/blog/female-quran-teacher-online-for-women-and-girls"'),
      'href="/blog/online-quran-learning-for-adults-returning-after-a-long-break"', 'href="/blog/returning-to-quran-study-adults"'),
      'href="/blog/online-quran-recitation-classes-with-personalised-feedback"', 'href="/blog/tajweed-practice-with-feedback"'),
      'href="/blog/what-to-look-for-in-one-to-one-online-tajweed-lessons"', 'href="/courses/tajweed"')
where body_html like any (array[
  '%/blog/female-quran-teachers-for-online-reading-and-tajweed-lessons%',
  '%/blog/online-quran-learning-for-adults-returning-after-a-long-break%',
  '%/blog/online-quran-recitation-classes-with-personalised-feedback%',
  '%/blog/what-to-look-for-in-one-to-one-online-tajweed-lessons%']);
