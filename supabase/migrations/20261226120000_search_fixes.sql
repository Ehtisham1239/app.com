-- Owner, 26 Dec 2026, written request in chat: solve the search issues on the site and take them live. An audit of all 178
-- sitemap pages and Search Console gave the list. Each change waits for the old words, so nothing an
-- editor has changed since is overwritten, and a second run changes nothing.

-- People search for "in USA", "UK" and "UAE" (Search Console: "online quran classes in usa", "online quran classes uk"), and the
-- page titles already say so. The headings on the pages now use the same short names.
update public.pages set title = 'Online Quran classes in the USA' where slug = 'locations-united-states' and title = 'Online Quran classes in the United States';
update public.pages set title = 'Online Quran classes in the UK' where slug = 'locations-united-kingdom' and title = 'Online Quran classes in the United Kingdom';
update public.pages set title = 'Online Quran classes in the UAE' where slug = 'locations-united-arab-emirates' and title = 'Online Quran classes in the United Arab Emirates';

-- One sentence that says what the college is. Search engines and assistants look for it on this page.
update public.pages set excerpt = $oqc$Online Quran College is an online Quran school for children and adults. We teach live and one-to-one, from the first Arabic letters to Tajweed, Hifz and Islamic studies, and the teacher listens to every line.$oqc$
where slug = 'about' and excerpt = $oqc$We teach the Quran live and one-to-one, from the first Arabic letters to Tajweed, Hifz and Islamic studies. Children and adults learn at home, with a teacher who listens to every line.$oqc$;

-- The guide for parents opened with a list of what it covers; now it opens with the answer.
update public.pages set excerpt = $oqc$Most children can start online Quran classes from about 4½ to 5 years old. They learn the Arabic letters first, then read aloud to a teacher of their own. Here is what to look for in the first lesson and how to tell whether your child is getting on.$oqc$
where slug = 'learning-quran-for-kids' and excerpt = $oqc$When to start, what to look for in the first lesson, and how to tell whether your child is getting on.$oqc$;

-- The page said that every article shows one writer's name. 64 of 110 articles carry the name of the college.
update public.pages set body_html = replace(body_html,
  $oqc$<p>Articles show the name of their writer, <strong>Qari Bilal</strong>, and are published by Online Quran College, which is responsible for them.$oqc$,
  $oqc$<p>An article carries the name of its writer, <a href="/authors/qari-bilal">Qari Bilal</a>, or the name of the college (“Online Quran College” or “OQC Editorial Team”). Online Quran College publishes all of them and is responsible for every one.$oqc$)
where slug = 'editorial-standards' and position($oqc$<p>Articles show the name of their writer, <strong>Qari Bilal</strong>, and are published by Online Quran College, which is responsible for them.$oqc$ in body_html) > 0;
update public.pages set body_html = replace(body_html,
  $oqc$and are checked against those sources before publishing.$oqc$,
  $oqc$and are checked against those sources before publishing. The reference is a link to Quran.com or Sunnah.com, so you can open the source yourself.$oqc$)
where slug = 'editorial-standards' and position($oqc$and are checked against those sources before publishing. Where scholars$oqc$ in body_html) > 0;
update public.pages set body_html = replace(body_html, 'Last updated: 25 December 2026', 'Last updated: 26 December 2026')
where slug = 'editorial-standards' and position('Last updated: 25 December 2026' in body_html) > 0;

-- The search title promised an accessibility guide; the page is about sound, screen and seat.
update public.blog_posts set seo_title = 'How to Set Up an Online Quran Lesson: Sound, Screen, Seat'
where slug = 'online-quran-lesson-setup-accessibility' and seo_title = 'Online Quran Lesson Setup: An Accessibility Guide | OQC';

-- Hifz: people look for an "online hifz program", a "quran memorization program" and "hifz quran for adults". The page used none
-- of these words and gave no example of the plan it describes.
update public.courses set
  seo_title = 'Online Hifz Classes | Quran Memorization Program',
  seo_description = 'Online Hifz classes with a teacher of your own. See what the Quran memorization program covers, an example week and how long it takes, for kids and adults.'
where slug = 'hifz-quran' and seo_title = 'Online Hifz Classes | Quran Memorisation and Revision';
update public.courses set description_html = description_html || $oqc$
<h3>What the online Hifz program covers</h3>
<ul>
<li><strong>Your reading first.</strong> The teacher hears you read and puts right what would otherwise be memorised wrongly.</li>
<li><strong>New lines.</strong> A few at a time, recited to the teacher until they are correct.</li>
<li><strong>Revision.</strong> Every lesson goes back to this week’s lines and to an older part.</li>
<li><strong>A goal you choose.</strong> The whole Quran, one Juz or the surahs you recite in prayer.</li>
</ul>
<h3>An example week with four lessons</h3>
<p>This is one way to use four 30-minute lessons. Your teacher makes a plan from what you can read and how much time you have.</p>
<table><thead><tr><th scope="col">Day</th><th scope="col">With the teacher</th><th scope="col">At home</th></tr></thead><tbody>
<tr><td>Monday</td><td>Last week’s lines, then five new ones</td><td>The new lines ten times from the page, then from memory</td></tr>
<tr><td>Tuesday</td><td>No lesson</td><td>Monday’s lines and one older page</td></tr>
<tr><td>Wednesday</td><td>Monday’s lines, then five new ones</td><td>All ten lines together</td></tr>
<tr><td>Thursday</td><td>Revision only: this week’s lines and an older part</td><td>The places where you stopped</td></tr>
<tr><td>Friday</td><td>No lesson</td><td>One older page</td></tr>
<tr><td>Saturday</td><td>A test on an older part, then five new lines</td><td>The new lines ten times</td></tr>
<tr><td>Sunday</td><td>No lesson</td><td>Rest, or recite the week’s lines in prayer</td></tr>
</tbody></table>
<h3>Can adults do Hifz online?</h3>
<p>Yes. The course is the same and the plan is different. Set the number of new lines by the days on which you can really revise, not by the days you hope for. The surahs you already recite in prayer, or <a href="/blog/how-many-juz-in-the-quran">the last juz</a>, are a good place to begin. If your reading is still slow, take <a href="/courses/quran-nazara">reading with Tajweed</a> first and begin to memorise when the lines come easily.</p>$oqc$
where slug = 'hifz-quran' and position('What the online Hifz program covers' in description_html) = 0 and position('<h3>Sabaq, Sabqi and Manzil</h3>' in description_html) > 0;
