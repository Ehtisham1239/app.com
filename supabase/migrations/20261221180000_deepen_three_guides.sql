-- 21 Dec 2026 (owner: "sara kam kro ... jo improvement krni haan wo bi kro"). Live audit: three target-keyword guides
-- had only 460-500 words. Each gets extra practical sections (no rulings, prices, outcome promises or local-office
-- claims; only existing routes; the single /free-trial link is kept). Inserts only where the body is unedited and
-- the marker is present, so CMS edits are never overwritten. Idempotent.

update public.blog_posts
set body_html = replace(body_html, '<h2>Common questions</h2>',
$h$<h2>A simple first month</h2><ol><li><strong>Week 1:</strong> recognise the letters and the short vowel marks. Read a few lines aloud every day.</li><li><strong>Week 2:</strong> join letters into words and read short words without transliteration.</li><li><strong>Week 3:</strong> read a short surah slowly with your teacher, then learn five or six words from it.</li><li><strong>Week 4:</strong> review everything, read the same surah again and notice what has become easier.</li></ol>
<p>This is an example, not a fixed timetable: a teacher sets the pace from how you read. If you are still learning the letters, <a href="/blog/noorani-qaida-or-quran-reading">choosing between Noorani Qaida and Quran reading</a> helps you start at the right level.</p>
<h2>Start with words you already know</h2><p>Many learners hear the same short surahs every day in prayer. Those are the best place to begin vocabulary, because you already know how they sound. Take one verse, read it slowly, then ask your teacher for the meaning of each word and write the words in a small notebook. Revisit the notebook a few times a week instead of learning long lists at once.</p>
<h2>Common mistakes to avoid</h2><ul><li><strong>Starting grammar too early.</strong> Grammar makes more sense once you can read fluently and recognise common words.</li><li><strong>Relying on transliteration.</strong> It slows down learning the real script and often hides pronunciation errors.</li><li><strong>Studying only by watching.</strong> Reading aloud and being corrected is what builds accuracy.</li><li><strong>Skipping revision.</strong> A short review at the start of every session keeps old words from fading.</li></ul>
<p>If pronunciation is the part you find hardest, <a href="/blog/tajweed-rules-for-beginners">Tajweed rules for beginners</a> is a good companion to this guide.</p>
<h2>Common questions</h2>$h$)
where slug = 'learn-quranic-arabic-online-beginners-guide' and locale = 'en'
  and body_html like '%<h2>Common questions</h2>%'
  and body_html not like '%A simple first month%';

update public.blog_posts
set body_html = replace(body_html, '<h2>Turn a correction into a small practice task</h2>',
$h$<h2>What Tajweed looks like in a real lesson</h2><p>Most of the rules above show up in ordinary reading, not only in theory. When a student meets a noon with no vowel followed by another letter, the teacher points to which of the four rules applies: <strong>izhar</strong> (a clear pronunciation, used before the throat letters), <strong>idgham</strong> (merging into the next letter), <strong>iqlab</strong> (the noon sound turning into a meem sound before the letter ba) or <strong>ikhfa</strong> (a light, hidden sound). Madd works the same way: the teacher marks where a vowel is held, and the student repeats until the length is steady.</p>
<h2>Common beginner difficulties</h2><ul><li><strong>Similar-sounding letters.</strong> Some letters sound alike to new learners but come from different places, so listening to the teacher and repeating matters more than reading about them. See <a href="/blog/makharij-explained-for-beginners">makharij explained for beginners</a>.</li><li><strong>Rushing.</strong> Fast reading hides errors. Slow, accurate reading comes first and speed follows.</li><li><strong>Learning rules without recitation.</strong> A rule is only useful once it is heard and applied in verses.</li></ul>
<p>Our guide to <a href="/blog/common-tajweed-mistakes">common Tajweed mistakes</a> lists errors teachers hear most often, and <a href="/blog/tajweed-rules-for-beginners">Tajweed rules for beginners</a> explains the first rules in order.</p>
<h2>A simple practice routine</h2><p>Ten to fifteen minutes a day is enough to begin: recite a short passage slowly, mark one place to improve, repeat that place three or four times, then read the passage once more from the start. Share the marked place at your next lesson so the teacher can check it.</p>
<h2>Turn a correction into a small practice task</h2>$h$)
where slug = 'importance-of-reciting-quran-with-tajweed' and locale = 'en'
  and body_html like '%<h2>Turn a correction into a small practice task</h2>%'
  and body_html not like '%What Tajweed looks like in a real lesson%';

update public.blog_posts
set body_html = replace(body_html, '<h2>Signs the plan is working</h2>',
$h$<h2>An example week</h2><p>Plans differ by student, so treat this as a picture of the rhythm, not a rule. On most days the student recites the sabaq to the teacher, revises the sabqi and recites a share of the manzil. One day each week can be lighter, used to repeat weaker places and rest. Many families keep a short written log of the day's sabaq so the teacher and parent see the same record.</p>
<h2>Mistakes that slow hifz down</h2><ul><li><strong>Adding new portions while revision is weak.</strong> It is better to pause new material and rebuild revision first.</li><li><strong>Irregular times.</strong> A different time each day makes the habit harder to keep.</li><li><strong>Memorising with errors.</strong> Always recite to the teacher before memorising, so mistakes are not learned.</li><li><strong>Comparing progress.</strong> Each student's pace is different.</li></ul>
<p>To judge readiness, read <a href="/blog/is-my-child-ready-for-hifz">is my child ready for hifz</a>; for school-age students, <a href="/blog/hifz-revision-with-school">hifz revision alongside school</a> shows how to protect revision during term time, and <a href="/blog/how-long-does-hifz-take-online">how long hifz takes online</a> explains why timing varies.</p>
<h2>Signs the plan is working</h2>$h$)
where slug = 'online-hifz-classes-how-it-works' and locale = 'en'
  and body_html like '%<h2>Signs the plan is working</h2>%'
  and body_html not like '%An example week%';
