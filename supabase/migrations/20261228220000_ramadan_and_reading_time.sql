-- 28 Dec 2026 (owner, written request in chat: as strong as possible for the most traffic, solve what holds it back and take it live).
-- Ramadan 2027 begins around 8 February. The site had pages for the USA and Australia and none for "when is Ramadan 2027"; the general page
-- /ramadan-2027 is code (src/app/(site)/ramadan-2027/page.jsx). This file leads to it from the articles and country pages that speak of
-- Ramadan, and corrects Eid on the Australian pages: by the published rule of the Australian Fatwa Council 10 March is more likely than 9 March.
-- One article for a search without a page: how long it takes to read the Quran. Words are counted in the Hafs text of quran-json 3.1.2.
-- The article is added only if its address is free, a text changes only while its known words stand, and earlier versions stay in
-- content_revisions.

insert into public.blog_posts (slug, locale, title, excerpt, body_html, cover_url, cover_alt, category, tags, author_name, reading_minutes, status, seo_title, seo_description, seo_focus_keyword, published_at)
select 'how-long-does-it-take-to-read-the-quran', 'en', 'How long does it take to read the Quran? Hours, days and your own speed',
  'About 20 hours at two minutes a page. Time yourself on one short surah and work out your own hours, days and minutes for a juz.',
  $h$<p><strong>About 20 hours, if you read aloud at two minutes a page.</strong> A fast reader needs 10 hours, and somebody who still spells out the long words needs 50 or more. The usual Madinah print has 604 pages. Your own number depends on your speed, and you can find it in a few minutes with one short surah.</p>
<h2>The whole Quran, by reading speed</h2>
<table><thead><tr><th scope="col">Your speed</th><th scope="col">The whole Quran</th><th scope="col">One juz</th></tr></thead><tbody>
<tr><td>1 minute a page, fast and fluent</td><td>10 hours</td><td>20 minutes</td></tr>
<tr><td>2 minutes a page, steady</td><td>20 hours</td><td>40 minutes</td></tr>
<tr><td>3 minutes a page, careful</td><td>30 hours</td><td>1 hour</td></tr>
<tr><td>5 minutes a page, slow</td><td>50 hours</td><td>1 hour 40 minutes</td></tr>
<tr><td>10 minutes a page, still spelling</td><td>100 hours</td><td>3 hours 20 minutes</td></tr>
</tbody></table>
<p>These are hours of reading aloud, spread over days or weeks. Learning the letters first is another matter. That takes most people <a href="/blog/how-long-to-learn-noorani-qaida">between four months and a year</a>.</p>
<h2>Find your own speed with Surah Al-Mulk</h2>
<p>Al-Mulk has 333 words and the Quran has 77,428. The whole Quran is therefore about 232 times as long as this one surah.</p>
<ol>
<li>Read Al-Mulk aloud, the way you always read, and look at the clock before and after.</li>
<li>Multiply your minutes by 232.</li>
<li>Divide by 60. That is how many hours the whole Quran takes you.</li>
</ol>
<table><thead><tr><th scope="col">Al-Mulk takes you</th><th scope="col">The whole Quran</th><th scope="col">One juz</th></tr></thead><tbody>
<tr><td>4 minutes</td><td>15½ hours</td><td>31 minutes</td></tr>
<tr><td>5 minutes</td><td>19½ hours</td><td>39 minutes</td></tr>
<tr><td>6 minutes</td><td>23 hours</td><td>46 minutes</td></tr>
<tr><td>8 minutes</td><td>31 hours</td><td>1 hour 2 minutes</td></tr>
<tr><td>10 minutes</td><td>38½ hours</td><td>1 hour 17 minutes</td></tr>
<tr><td>15 minutes</td><td>58 hours</td><td>1 hour 56 minutes</td></tr>
</tbody></table>
<p>If you know Al-Mulk by heart, your time will be too good. Take a page you seldom read instead, time that, and multiply it by 604.</p>
<h2>How many days is that?</h2>
<table><thead><tr><th scope="col">You read each day</th><th scope="col">At 2 minutes a page</th><th scope="col">At 5 minutes a page</th></tr></thead><tbody>
<tr><td>15 minutes</td><td>81 days</td><td>202 days</td></tr>
<tr><td>30 minutes</td><td>41 days</td><td>101 days</td></tr>
<tr><td>1 hour</td><td>21 days</td><td>51 days</td></tr>
</tbody></table>
<p>Twenty minutes a day at a steady pace bring you to the end in two months. If you want to read one juz a day in Ramadan, our <a href="/ramadan-2027">calendar for Ramadan 2027</a> shows where each day begins.</p>
<h2>How long do single surahs take?</h2>
<table><thead><tr><th scope="col">Surah</th><th scope="col">Words</th><th scope="col">At 2 minutes a page</th><th scope="col">At 5 minutes a page</th></tr></thead><tbody>
<tr><td>Al-Baqarah</td><td>6,117</td><td>1 hour 35 minutes</td><td>4 hours</td></tr>
<tr><td>Al-Kahf</td><td>1,579</td><td>25 minutes</td><td>1 hour</td></tr>
<tr><td>Ya-Sin</td><td>724</td><td>11 minutes</td><td>28 minutes</td></tr>
<tr><td>Al-Waqi’ah</td><td>379</td><td>6 minutes</td><td>15 minutes</td></tr>
<tr><td>Ar-Rahman</td><td>351</td><td>5 minutes</td><td>14 minutes</td></tr>
<tr><td>Al-Mulk</td><td>333</td><td>5 minutes</td><td>13 minutes</td></tr>
<tr><td>Juz Amma, surahs 78 to 114</td><td>2,308</td><td>36 minutes</td><td>1 hour 30 minutes</td></tr>
</tbody></table>
<p>We counted the words in the text of the Hafs reading. The times follow the length of the surah and not the way a page is laid out.</p>
<h2>Getting faster without losing letters</h2>
<p>Speed comes when you stop spelling. It doesn’t come from leaving something out.</p>
<ul>
<li><strong>Read one page on three days running.</strong> On the first day you spell it, and on the third you read it.</li>
<li><strong>Listen to the page first.</strong> Then you know where the long vowels are before you reach them.</li>
<li><strong>Keep the long vowels long.</strong> They belong to the word, and a short one can turn it into another word. There are examples in <a href="/blog/common-tajweed-mistakes">common Tajweed mistakes</a>.</li>
<li><strong>Let somebody count your stops.</strong> Usually two or three letters hold you up again and again. A teacher hears which ones in <a href="/courses/quran-nazara">Quran reading classes</a>, and our <a href="/blog/online-quran-reading-improvement-classes-for-adults-and-children">four-week plan for slow readers</a> shows how to work on them.</li>
</ul>
<p>You can try a teacher for three days in the <a href="/free-trial">free trial</a>, without a card and on every plan except the Weekend plan.</p>
<h2>Questions about reading time</h2>
<h3>Can you read the Quran in one day?</h3><p>By the clock, yes. A very fast reader needs about ten hours. But the Prophet ﷺ said that whoever recites it in less than three days does not understand it (<a href="https://sunnah.com/abudawud:1394">Sunan Abi Dawud 1394</a>).</p>
<h3>How long does it take to read one juz?</h3><p>40 minutes at two minutes a page, and an hour at three. A juz is about 20 pages of the Madinah print, and <a href="/blog/how-many-juz-in-the-quran">all thirty</a> are nearly the same length.</p>
<h3>How long does it take to read Surah Al-Baqarah?</h3><p>About an hour and a half at two minutes a page. It is the longest surah and fills 48 pages.</p>
<h3>How long does it take to read Surah Al-Kahf?</h3><p>About 25 minutes for a steady reader and an hour for a slow one.</p>
<h3>Should I read slowly or quickly?</h3><p>At the speed at which every letter can still be heard. The Quran asks for a measured recitation (<a href="https://quran.com/73/4">73:4</a>), and it sets no number of pages.</p>$h$,
  '/images/plates/chart-reading-time-v1-1200.webp', 'Chart of the hours it takes to read the whole Quran aloud: 10 at one minute a page, 20 at two minutes, 30 at three minutes and 50 at five minutes',
  'Adult learning', array['Adults'], 'Online Quran College', 4, 'published',
  'How Long Does It Take to Read the Quran? Time by Speed',
  'About 20 hours at two minutes a page, 10 if you are fast and 50 if you read slowly. Time yourself on one short surah and work out your own hours and days.',
  'how long does it take to read the quran', now()
where not exists (select 1 from public.blog_posts where slug = 'how-long-does-it-take-to-read-the-quran');

do $m$
declare edit record;
begin
  for edit in select * from (values
    ('online-quran-lessons-usa-time-zones',
     $l$Ramadan begins around February 8 in 2027, so in its first weeks$l$,
     $l$<a href="/ramadan-2027/united-states">Ramadan begins around February 8 in 2027</a>, so in its first weeks$l$),
    ('online-quran-classes-for-adults-usa',
     $l$Start with the letters now, and in Ramadan you will have something to read.$l$,
     $l$Start with the letters now, and in <a href="/ramadan-2027/united-states">Ramadan</a> you will have something to read.$l$),
    ('online-quran-lessons-for-university-students-in-australia',
     $l$<p>Ramadan begins around 8 February and Eid falls around 10 March.$l$,
     $l$<p><a href="/ramadan-2027/australia">Ramadan begins around 8 February</a> and Eid falls around 10 March.$l$),
    ('how-to-choose-online-quran-class-timings-for-your-children',
     $l$In 2027 Ramadan begins around 8 February. Iftar will be close to eight in Sydney and later still in Melbourne,$l$,
     $l$In 2027 Ramadan begins around 8 February. <a href="/ramadan-2027/australia">Iftar will be close to eight in Sydney</a> and later still in Melbourne,$l$),
    ('online-quran-learning-for-school-age-children-in-australia',
     $l$In 2027 Ramadan begins around 8 February, just after school goes back,$l$,
     $l$In 2027 <a href="/ramadan-2027/australia">Ramadan begins around 8 February</a>, just after school goes back,$l$),
    ('online-quran-classes-for-adults-with-flexible-timings',
     $l$because other learners are asking at the same time.</p>$l$,
     $l$because other learners are asking at the same time. The <a href="/ramadan-2027">dates and iftar times for 2027</a> have a page of their own.</p>$l$),
    ('online-quran-classes-uk-school-schedule',
     $l$For Ramadan, which begins around 8 February in 2027, there is a$l$,
     $l$For Ramadan, which <a href="/ramadan-2027">begins around 8 February in 2027</a>, there is a$l$),
    ('family-quran-learning-weekly-routine',
     $l$There is a separate <a href="/blog/ramadan-quran-plan-for-families">Ramadan plan for families</a>.$l$,
     $l$There is a separate <a href="/blog/ramadan-quran-plan-for-families">Ramadan plan for families</a>, and a <a href="/ramadan-2027">calendar for Ramadan 2027</a> with the juz for each day.$l$),
    ('hafiz-meaning',
     $l$in the night prayers of Ramadan, one juz a night,$l$,
     $l$in the night prayers of Ramadan, <a href="/ramadan-2027">one juz a night</a>,$l$),
    ('hafiz-meaning',
     $l$At two minutes a page, reciting all of it takes about twenty hours.$l$,
     $l$At two minutes a page, <a href="/blog/how-long-does-it-take-to-read-the-quran">reciting all of it takes about twenty hours</a>.$l$),
    ('online-quran-classes-europe-time-zones',
     $l$school holidays and Ramadan 2027 dates for $l$,
     $l$school holidays and <a href="/ramadan-2027">Ramadan 2027 dates</a> for $l$),
    ('how-many-juz-in-the-quran',
     $l$To know how long this takes <em>you</em>, time yourself$l$,
     $l$To know <a href="/blog/how-long-does-it-take-to-read-the-quran">how long this takes <em>you</em></a>, time yourself$l$),
    ('how-many-juz-in-the-quran',
     $l$For Ramadan, our <a href="/blog/ramadan-quran-plan-for-families">Ramadan Quran plan for families</a> turns this into a daily timetable.$l$,
     $l$For Ramadan there is a <a href="/ramadan-2027">calendar with the juz for each day</a>, and our <a href="/blog/ramadan-quran-plan-for-families">Ramadan Quran plan for families</a> turns it into a daily timetable.$l$),
    ('ramadan-quran-plan-for-families',
     $l$Follow your local mosque.$l$,
     $l$Follow your local mosque. Who decides the date in your country, and the evenings of the last ten nights, are on the page <a href="/ramadan-2027">When is Ramadan 2027?</a>$l$),
    ('ramadan-quran-plan-for-families',
     $l$<li><strong>Eid al-Fitr:</strong> expected on Tuesday 9 March 2027.</li>$l$,
     $l$<li><strong>Eid al-Fitr:</strong> expected on Tuesday 9 March 2027, or on Wednesday 10 March if the month has 30 days.</li>$l$),
    ('ramadan-quran-plan-for-families',
     $l$helps you mark your place.</p>$l$,
     $l$helps you mark your place. How many minutes 20 pages are depends on you: <a href="/blog/how-long-does-it-take-to-read-the-quran">work out your reading time</a>.</p>$l$),
    ('online-quran-reading-improvement-classes-for-adults-and-children',
     $l$Fewer stops matter more than fewer minutes.</p>$l$,
     $l$Fewer stops matter more than fewer minutes. What your speed means for the whole Quran is in <a href="/blog/how-long-does-it-take-to-read-the-quran">how long it takes to read the Quran</a>.</p>$l$),
    ('how-many-surahs-in-the-quran',
     $l$<a href="/blog/most-common-words-in-the-quran">The most common words</a> have a page of their own.</p>$l$,
     $l$<a href="/blog/most-common-words-in-the-quran">The most common words</a> have a page of their own. Reading them all aloud takes <a href="/blog/how-long-does-it-take-to-read-the-quran">about 20 hours</a>.</p>$l$)
  ) as t(slug, old, new)
  loop
    update public.blog_posts set body_html = replace(body_html, edit.old, edit.new)
    where slug = edit.slug and locale = 'en' and position(edit.old in body_html) > 0 and position(edit.new in body_html) = 0;
  end loop;
end $m$;

do $m$
declare edit record;
begin
  for edit in select * from (values
    ('locations-united-states-chicago',
     $l$<li><strong>February 8 to March 8:</strong> Ramadan is expected in these weeks.$l$,
     $l$<li><strong>February 8 to March 8:</strong> <a href="/ramadan-2027/united-states">Ramadan is expected</a> in these weeks.$l$),
    ('locations-united-states-houston',
     $l$so that the surahs reviewed in Ramadan stay in place.$l$,
     $l$so that the surahs reviewed in <a href="/ramadan-2027/united-states">Ramadan</a> stay in place.$l$),
    ('locations-united-states-los-angeles',
     $l$<p>Ramadan is expected from February 8, with sunset$l$,
     $l$<p><a href="/ramadan-2027/united-states">Ramadan is expected from February 8</a>, with sunset$l$),
    ('locations-united-states-new-york',
     $l$Midwinter Recess, in the second week of Ramadan</td>$l$,
     $l$Midwinter Recess, in the second week of <a href="/ramadan-2027/united-states">Ramadan</a></td>$l$),
    ('locations-united-states-maryland',
     $l$Ramadan and Eid dates can move by a day with the moon.</p>$l$,
     $l$<a href="/ramadan-2027/united-states">Ramadan and Eid dates</a> can move by a day with the moon.</p>$l$),
    ('locations-united-states-massachusetts',
     $l$<p>The February week falls inside Ramadan, which is expected$l$,
     $l$<p>The February week falls inside <a href="/ramadan-2027/united-states">Ramadan</a>, which is expected$l$),
    ('locations-australia',
     $l$<p>Ramadan is expected to begin around Monday 8 February 2027, and Eid al-Fitr is expected around Tuesday 9 March.$l$,
     $l$<p><a href="/ramadan-2027/australia">Ramadan is expected to begin around Monday 8 February 2027</a>, and Eid al-Fitr is expected on Tuesday 9 or, more likely, Wednesday 10 March.$l$),
    ('locations-australia-sydney',
     $l$Ramadan is expected to begin on Monday 8 February, in the first full week,$l$,
     $l$<a href="/ramadan-2027/australia">Ramadan is expected to begin on Monday 8 February</a>, in the first full week,$l$),
    ('locations-australia-melbourne',
     $l$On Monday 8 February 2027, when Ramadan is expected to begin, sunset$l$,
     $l$On Monday 8 February 2027, when <a href="/ramadan-2027/australia">Ramadan is expected to begin</a>, sunset$l$),
    ('locations-australia-brisbane',
     $l$Ramadan is expected to begin on Monday 8 February, in the third week of school.$l$,
     $l$<a href="/ramadan-2027/australia">Ramadan is expected to begin on Monday 8 February</a>, in the third week of school.$l$),
    ('locations-australia-perth',
     $l$Ramadan is expected to begin on Monday 8 February, in the second week,$l$,
     $l$<a href="/ramadan-2027/australia">Ramadan is expected to begin on Monday 8 February</a>, in the second week,$l$),
    ('locations-australia-perth',
     $l$By Eid al-Fitr, expected around 9 March, it is$l$,
     $l$By Eid al-Fitr, expected on 9 or 10 March, it is$l$),
    ('locations-australia-adelaide',
     $l$<li><strong>8 February:</strong> Ramadan is expected to begin.$l$,
     $l$<li><strong>8 February:</strong> <a href="/ramadan-2027/australia">Ramadan is expected to begin</a>.$l$),
    ('locations-australia-adelaide',
     $l$<li><strong>Around 9 March:</strong> Eid al-Fitr is expected.</li>$l$,
     $l$<li><strong>9 or 10 March:</strong> Eid al-Fitr is expected.</li>$l$),
    ('locations-united-kingdom',
     $l$<li><strong>Ramadan</strong> is expected to begin around Monday 8 February and Eid al-Fitr is expected around Tuesday 9 March.$l$,
     $l$<li><strong><a href="/ramadan-2027">Ramadan</a></strong> is expected to begin around Monday 8 February and Eid al-Fitr is expected on Tuesday 9 or Wednesday 10 March.$l$),
    ('locations-canada',
     $l$<p>Ramadan is expected to begin on Monday 8 February 2027, in the middle of winter,$l$,
     $l$<p><a href="/ramadan-2027">Ramadan is expected to begin on Monday 8 February 2027</a>, in the middle of winter,$l$),
    ('locations-united-arab-emirates',
     $l$<li><strong>Ramadan</strong> is expected to begin on Monday 8 February, subject to the UAE moon-sighting announcement. Eid al-Fitr is expected around Tuesday 9 March.$l$,
     $l$<li><strong><a href="/ramadan-2027">Ramadan</a></strong> is expected to begin on Monday 8 February, subject to the UAE moon-sighting announcement. Eid al-Fitr is expected on Tuesday 9 or Wednesday 10 March.$l$),
    ('locations-ireland-dublin',
     $l$The second week of Ramadan, which is expected to begin on 8 February</td>$l$,
     $l$The second week of <a href="/ramadan-2027">Ramadan</a>, which is expected to begin on 8 February</td>$l$),
    ('locations-spain-barcelona',
     $l$<p>Ramadan is expected to begin on Monday 8 February 2027. Iftar$l$,
     $l$<p><a href="/ramadan-2027">Ramadan is expected to begin on Monday 8 February 2027</a>. Iftar$l$),
    ('locations-sweden-stockholm',
     $l$Ramadan is expected to end on 8 March, and Eid al-Fitr$l$,
     $l$<a href="/ramadan-2027">Ramadan is expected to end on 8 March</a>, and Eid al-Fitr$l$),
    ('locations-austria-vienna',
     $l$Ramadan is expected to begin two days later, on Monday 8 February,$l$,
     $l$<a href="/ramadan-2027">Ramadan is expected to begin</a> two days later, on Monday 8 February,$l$),
    ('locations-belgium-antwerp',
     $l$and Ramadan is expected to begin on Monday 8 February.$l$,
     $l$and <a href="/ramadan-2027">Ramadan is expected to begin on Monday 8 February</a>.$l$),
    ('locations-belgium-brussels',
     $l$both carnival breaks fall inside Ramadan, which is expected$l$,
     $l$both carnival breaks fall inside <a href="/ramadan-2027">Ramadan</a>, which is expected$l$),
    ('free-quran-learning-resources',
     $l$in our <a href="/blog/ramadan-quran-plan-for-families">Ramadan Quran plan for families</a>.$l$,
     $l$in our <a href="/blog/ramadan-quran-plan-for-families">Ramadan Quran plan for families</a>. The juz for each date is in the <a href="/ramadan-2027">Ramadan 2027 calendar</a>.$l$)
  ) as t(slug, old, new)
  loop
    update public.pages set body_html = replace(body_html, edit.old, edit.new)
    where slug = edit.slug and locale = 'en' and position(edit.old in body_html) > 0 and position(edit.new in body_html) = 0;
  end loop;
end $m$;
