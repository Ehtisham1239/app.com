-- 21 Dec 2026 (owner: "sara kam kro ... internal links ... bnao"). Three short guides (430-500 words) get one practical
-- section plus related reading each. No prices, rulings, outcome promises or local-office claims; existing routes only.
-- Inserted only where the marker heading is present and the new section is not, so CMS edits are kept. Idempotent.

update public.blog_posts
set body_html = replace(body_html, '<h2>Tracking progress</h2>',
$h$<h2>Revision in a UAE school week</h2><p>Revision is the part that slips first when school, activities and travel crowd the week. Many families protect a short fixed revision slot, even on a busy day, and move new memorisation to the days with more time. If revision weakens, the teacher can slow the new portion until it is steady again. The guide to <a href="/blog/sabaq-sabqi-manzil-explained">sabaq, sabqi and manzil</a> explains how the three parts fit together, and <a href="/blog/hifz-revision-with-school">hifz revision alongside school</a> adds ideas for term time.</p>
<h2>Readiness and pace</h2><p>Not sure whether to start now? <a href="/blog/is-my-child-ready-for-hifz">Is my child ready for hifz</a> lists what to look for, and <a href="/blog/online-hifz-classes-how-it-works">how online hifz classes work</a> describes a full lesson. Timing differs for every learner, which is why <a href="/blog/how-long-does-hifz-take-online">how long hifz takes online</a> avoids fixed promises.</p>
<h2>Tracking progress</h2>$h$)
where slug = 'online-hifz-classes-uae-routine' and locale = 'en'
  and body_html like '%<h2>Tracking progress</h2>%'
  and body_html not like '%Revision in a UAE school week%';

update public.blog_posts
set body_html = replace(body_html, '<h2>Keep it positive</h2>',
$h$<h2>Reviewing the week with the teacher</h2><p>At the start of the next lesson, show the sheet and let your child say which day felt easiest and which felt hardest. Ask the teacher one question only, for example which row to repeat next week. A short, specific question gets a more useful answer than a general one. For a fuller review routine, see <a href="/blog/parent-teacher-quran-progress-review">parent and teacher progress reviews</a>.</p>
<h2>When a child loses interest</h2><p>If rows stay empty for several days, shorten the session instead of dropping it: five calm minutes is better than none. Changing the time, adding a small reward such as choosing the next surah to read, or sitting together for the first minute can help. Our guide to <a href="/blog/how-to-keep-children-engaged-during-online-quran-lessons">keeping children engaged during online Quran lessons</a> has more ideas.</p>
<h2>Keep it positive</h2>$h$)
where slug = 'printable-weekly-quran-practice-planner' and locale = 'en'
  and body_html like '%<h2>Keep it positive</h2>%'
  and body_html not like '%Reviewing the week with the teacher%';

update public.blog_posts
set body_html = replace(body_html, '<h2>A short checklist before the trial</h2>',
$h$<h2>Questions to ask when comparing options</h2><ul><li>Who will teach the lesson, and in what language?</li><li>How is a missed or moved lesson handled?</li><li>How will you see progress: notes, a short update or a review call?</li><li>What happens if the first teacher is not the right match?</li></ul>
<p>For school-age children, <a href="/blog/online-quran-classes-kids-uae-school-routine">online Quran classes for kids in a UAE school routine</a> shows how families fit lessons around the day. Adults can read <a href="/blog/online-tajweed-classes-adults-uae">online Tajweed classes for adults in the UAE</a>, and families interested in memorisation can read <a href="/blog/online-hifz-classes-uae-routine">online Hifz classes in the UAE</a>.</p>
<h2>A short checklist before the trial</h2>$h$)
where slug = 'online-quran-lessons-uae-families' and locale = 'en'
  and body_html like '%<h2>A short checklist before the trial</h2>%'
  and body_html not like '%Questions to ask when comparing options%';
