-- 21 Dec 2026 (owner: full authority, "internal or external ... links"). Three thin posts (427-497 words) get practical
-- sections and internal links to related guides. The UAE Hifz post also had internal links marked rel="nofollow"
-- with target=_blank, which stops link equity flowing inside the site; those are now plain internal links.
-- One reputable external link (Quran.com) is added to the Hifz post. Inserts only where the body is unedited and
-- the marker is present, so CMS edits are never overwritten. No prices, promises or local-office claims. Idempotent.

update public.blog_posts
set body_html = replace(body_html, 'target="_blank" rel="noopener noreferrer nofollow" href="/', 'href="/')
where slug = 'online-hifz-classes-uae-routine' and locale = 'en'
  and body_html like '%target="_blank" rel="noopener noreferrer nofollow" href="/%';

update public.blog_posts
set body_html = replace(body_html, '<h2>Free trial</h2>',
$h$<h2>An example week in Gulf Standard Time</h2><p>This is a picture of the rhythm, not a fixed timetable. Many families give most weekdays to a short lesson and daily revision, and keep one lighter day for repeating weaker places and rest. Listening to a good recitation of the new portion before the lesson, for example on <a href="https://quran.com/" rel="noopener" target="_blank">Quran.com</a>, helps the student arrive prepared. Write the day's sabaq in the notebook so the teacher and parent see the same record.</p>
<h2>Mistakes that slow Hifz down</h2><ul><li><strong>Adding new portions while revision is weak.</strong> Pause new material and rebuild revision first.</li><li><strong>A different time every day.</strong> A fixed slot makes the habit easier to keep after school.</li><li><strong>Memorising before reciting to the teacher.</strong> Mistakes learned early are hard to undo.</li><li><strong>Skipping holiday planning.</strong> Decide in advance how revision will continue during travel and Eid.</li></ul>
<p>To understand each layer in detail, read <a href="/blog/online-hifz-classes-how-it-works">how online Hifz classes work</a>; for timing, see <a href="/blog/how-long-does-hifz-take-online">how long Hifz takes online</a>; and for school-day planning, <a href="/blog/online-quran-classes-kids-uae-school-routine">online Quran classes for kids around a UAE school routine</a>.</p>
<h2>Free trial</h2>$h$)
where slug = 'online-hifz-classes-uae-routine' and locale = 'en'
  and body_html like '%<h2>Free trial</h2>%'
  and body_html not like '%An example week in Gulf Standard Time%';

update public.blog_posts
set body_html = replace(body_html, '<h2>Keep it positive</h2>',
$h$<h2>A sample filled-in week</h2><p>Here is how one row might look: <em>Monday, Qaida page 12, new, 10 minutes, “read slowly, mixed up two letters”</em>; <em>Tuesday, Qaida page 12, revision, 8 minutes, “confident”</em>; <em>Wednesday, new line of the next page, 10 minutes, “needed help with stopping”</em>. Short, honest notes like these give the teacher something precise to work on in the next lesson.</p>
<h2>Questions parents ask</h2><p><strong>What if my child refuses to practise?</strong> Shorten the session and keep the time fixed; five calm minutes are better than a long struggle. Our guide to <a href="/blog/how-to-keep-children-engaged-during-online-quran-lessons">keeping children engaged in online Quran lessons</a> has more ideas.</p><p><strong>Do I need to read Arabic to help?</strong> No. Listening, pointing to the line and writing the note is enough.</p><p><strong>Can the whole family use one routine?</strong> Yes; <a href="/blog/family-quran-learning-weekly-routine">a family Quran learning weekly routine</a> shows how to share the week between children.</p>
<h2>Keep it positive</h2>$h$)
where slug = 'printable-weekly-quran-practice-planner' and locale = 'en'
  and body_html like '%<h2>Keep it positive</h2>%'
  and body_html not like '%A sample filled-in week%';

update public.blog_posts
set body_html = replace(body_html, '<h2>A short checklist before the trial</h2>',
$h$<h2>A short message you can send the coordinator</h2><p>You can write something like: “Emirate: Dubai. Learner: a 9-year-old who reads a few lines slowly. Preferred time: 5:00 pm GST on weekdays, with a Saturday alternative. Explanations in English, female teacher preferred. Please confirm the course, lessons per week and the fee in AED.” Short, specific details let the coordinator suggest a real slot at once.</p>
<h2>Related guides for UAE families</h2><p>Parents planning around school can read <a href="/blog/online-quran-classes-kids-uae-school-routine">online Quran classes for kids and the UAE school routine</a>. For memorisation, see <a href="/blog/online-hifz-classes-uae-routine">online Hifz classes in the UAE</a>, and adults can read about <a href="/blog/online-tajweed-classes-adults-uae">online Tajweed classes for adults in the UAE</a>.</p>
<h2>A short checklist before the trial</h2>$h$)
where slug = 'online-quran-lessons-uae-families' and locale = 'en'
  and body_html like '%<h2>A short checklist before the trial</h2>%'
  and body_html not like '%A short message you can send the coordinator%';
