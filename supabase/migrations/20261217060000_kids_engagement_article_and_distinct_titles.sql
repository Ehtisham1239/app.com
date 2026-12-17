-- 17 Dec 2026 (owner, written request in chat: "ab hr cheez fix kro"), from the Semrush Site Audit of 12 Dec 2026.
-- 1. Publishes the parent guide that 11 Australian articles linked to before their bodies were corrected on
--    15 Dec: /blog/how-to-keep-children-engaged-during-online-quran-lessons. Practical guidance only: no
--    rulings, prices, credentials or outcome promises. Published under the organisation name.
-- 2. Gives three articles a search title that no longer repeats their H1 word for word (Semrush issue
--    "Duplicate content in h1 and title"). Each update only changes the old value, so CMS edits are kept.
-- Idempotent.

insert into public.blog_posts (slug, locale, title, excerpt, body_html, cover_url, cover_alt, category, tags, author_name, reading_minutes, status, seo_title, seo_description, seo_focus_keyword, published_at)
select 'how-to-keep-children-engaged-during-online-quran-lessons', 'en',
  'How to Keep Children Engaged During Online Quran Lessons',
  'Practical ways parents can keep a child focused and happy in online Quran classes: short lessons, a ready space, small goals, praise and a routine that fits school.',
  $h$<p><strong>Short answer:</strong> children stay engaged in online Quran classes when the lesson is short and at a regular time, the space is ready before the teacher joins, each lesson has one small goal, and a parent shows interest in what was learned. Tell the teacher what your child enjoys and what they find hard, and adjust the plan together.</p>
<p>Young learners can lose focus quickly on a screen, even with a kind and patient teacher. Most of what keeps them involved happens around the lesson: the time it is held, how the space is set up, and how the family talks about it afterwards.</p>
<h2>Pick a time your child can manage</h2><p>A tired or hungry child will struggle whatever the teacher does. Choose a slot after a snack and before the end of the day, and keep it the same each week so it becomes part of the routine. Our guide to <a href="/blog/how-to-choose-online-quran-class-timings-for-your-children">choosing online Quran class timings for your children</a> covers school days, weekends and time zones.</p>
<h2>Get the space ready before the lesson</h2><ul><li>Charge the device and test the microphone and headphones a few minutes early.</li><li>Use a quiet corner with the Qaida or Mushaf, a pencil and nothing else on the table.</li><li>Close other apps and games, and turn off notifications.</li><li>For young children, sit nearby without answering for them.</li></ul><p><a href="/blog/prepare-child-first-online-quran-trial">Preparing your child for a first online Quran lesson</a> has a short checklist you can reuse every week.</p>
<h2>Keep lessons short and goals small</h2><p>A short lesson that ends well is better than a long one that ends in tears. Ask the teacher for one clear goal each time, such as three new letters, one line read without help, or a short surah revised. Small wins give children a reason to come back.</p>
<h2>Tell the teacher what works for your child</h2><p>Teachers can only adapt if they know your child. Share what they enjoy, what makes them shy, and anything that helps them concentrate. If your child is more comfortable with a female teacher, you can say so when you request lessons. Ask the teacher to mix reading with repetition, questions and short breaks for younger learners.</p>
<h2>Praise effort, not only results</h2><p>Notice when your child tries hard, sits through the whole lesson or practises without being asked. Specific praise ("you read that line slowly and clearly") helps more than general praise. Avoid comparing them with siblings or cousins; each child moves at their own pace.</p>
<h2>Practise a little between lessons</h2><p>Five to ten minutes on non-lesson days keeps what was learned fresh and makes the next lesson easier. A simple chart helps: our <a href="/blog/printable-weekly-quran-practice-planner">printable weekly Quran practice planner</a> lets children tick off each day themselves.</p>
<h2>Follow progress together</h2><p>Ask your child to read to you what they learned, and ask the teacher for short updates on what to practise. <a href="/blog/how-can-parents-monitor-their-child-s-online-quran-learning-progress">How parents can monitor their child's online Quran learning progress</a> explains what to look for without adding pressure. Brothers and sisters learning at the same time? See <a href="/blog/online-quran-lessons-for-siblings-individual-or-shared-classes">individual or shared lessons for siblings</a>.</p>
<h2>Where to start</h2><p>If your child is new to Arabic letters, <a href="/courses/noorani-qaida">Noorani Qaida</a> is the usual first step. Our parent guide to <a href="/learn/quran-for-kids">online Quran classes for kids</a> explains how lessons are arranged. When you are ready, you can <a href="/free-trial">request a 3-day free trial on an eligible plan</a> and mention what keeps your child interested.</p>$h$,
  '/images/learning/blog-kids-learning-r2-1200.webp',
  'A parent helping a child adjust a headset before an online lesson',
  'Parents', array['Parents','Kids','Online learning','online Quran classes for kids'], 'Online Quran College', 4, 'published',
  'Keep Kids Engaged in Online Quran Classes: Parent Tips',
  'Practical tips to keep children focused in online Quran classes for kids: the right time, a ready space, small goals, praise and practice between lessons.',
  'online quran classes for kids', now()
where not exists (select 1 from public.blog_posts where slug = 'how-to-keep-children-engaged-during-online-quran-lessons' and locale = 'en');

update public.blog_posts set seo_title = 'Online Quran Teacher Qualifications: Safety Checklist'
where slug = 'online-quran-teacher-qualifications-child-safety-checks' and locale = 'en'
  and seo_title = 'Online Quran Teacher: Qualifications and Child Safety Checks';

update public.blog_posts set seo_title = 'Kids'' Online Quran Classes in the UAE: Weekly Plan'
where slug = 'online-quran-classes-kids-uae-school-routine' and locale = 'en'
  and seo_title = 'Online Quran Classes for Kids in the UAE: A School-Week Plan';

update public.blog_posts set seo_title = 'Quran Practice Planner: Free Weekly Printable'
where slug = 'printable-weekly-quran-practice-planner' and locale = 'en'
  and seo_title = 'Free Printable Weekly Quran Practice Planner for Parents';
