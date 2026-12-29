-- 29 December 2026 (owner, written request in chat: as strong as possible for the most traffic, and live). Two articles got a tool:
-- five things to read aloud that show where to begin, and a calculator for Hifz (src/lib/practice). Their search titles say so, and
-- the pages of the two courses lead to them. Texts somebody has changed since keep their words; a second run changes nothing.
update public.blog_posts as post
set seo_title = t.title, seo_description = t.description
from (values
    ('how-long-does-hifz-take-online', 'How Long Does It Take to Memorize the Quran? Hifz Pace', 'How Long Does It Take to Memorize the Quran? Calculator',
     'At five new lines on five days a week, the whole Quran takes about seven years. Enter your own pace and your weeks off, and see how long it would take you.'),
    ('noorani-qaida-or-quran-reading', 'Noorani Qaida or Quran Reading: Where to Start? | OQC', 'Noorani Qaida or Quran Reading? Check Your Level Online',
     'Not sure where to start? Five short things to read aloud show whether you need Noorani Qaida, Quran reading, the Tajweed rules or Hifz. For all ages.')
  ) as t(slug, before, title, description)
where post.slug = t.slug and post.locale = 'en' and post.seo_title = t.before;

update public.courses as course
set description_html = replace(course.description_html, t.before, t.after)
from (values
    ('hifz-quran', '(<a href="/blog/how-long-does-hifz-take-online">the arithmetic</a>)',
     '(<a href="/blog/how-long-does-hifz-take-online#your-hifz-time">work out your own time</a>)'),
    ('noorani-qaida', 'Not sure whether the Qaida is right at all? Compare <a href="/blog/noorani-qaida-or-quran-reading">Noorani Qaida and Quran reading</a>,',
     'Not sure whether the Qaida is right at all? <a href="/blog/noorani-qaida-or-quran-reading#check-your-level">Check it in five short steps</a>,')
  ) as t(slug, before, after)
where course.slug = t.slug and position(t.before in course.description_html) > 0;
