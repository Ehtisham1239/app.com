-- 25 Dec 2026 (owner, written request in chat, same as 20261225090000). On 14 Dec the text of the country hubs was
-- extended with sections that repeat each other and the page itself. In the weeks around the December core update
-- the hubs were then shown less often in their own countries.
-- Each hub now keeps one short local guide: local clocks and sunset, 2027 dates, school week, and links to that
-- country's own articles. Courses, fees, trial terms and FAQs already come from the page code and are not repeated.
-- Titles, descriptions and indexing are unchanged. The old text stays in content_revisions. Sunset times are our own
-- calculation, rounded to 5 minutes and marked "about". Each update runs only while the 14 Dec text is in place.

update public.pages set body_html = $h$<h2>Quran lesson times across the United States</h2>
<p>Tell us your city and the hour you want on your own clock. Your teacher may join from another country, so the coordinator does the time conversion and confirms the lesson in your local time. The last column helps with winter evenings: Maghrib begins at sunset, and a 5 pm lesson that works in Dallas may run into prayer in Chicago.</p>
<table><thead><tr><th scope="col">Time zone</th><th scope="col">Cities</th><th scope="col">Sunset in early February 2027</th></tr></thead><tbody>
<tr><td>Eastern</td><td>New York, Boston, Baltimore, Charlotte</td><td>New York about 5:20 pm</td></tr>
<tr><td>Central</td><td>Chicago, Dallas, Houston, Minneapolis</td><td>Chicago about 5:15 pm, Dallas about 6:05 pm</td></tr>
<tr><td>Mountain</td><td>Denver, Phoenix</td><td>Denver about 5:25 pm, Phoenix about 6:05 pm</td></tr>
<tr><td>Pacific</td><td>Los Angeles, Seattle, San Diego</td><td>Los Angeles about 5:30 pm, Seattle about 5:20 pm</td></tr>
</tbody></table>
<h2>Dates American families should plan around in 2027</h2>
<ul>
<li><strong>Ramadan</strong> is expected to begin on Monday, February 8, and Eid al-Fitr is expected on Tuesday, March 9. Moon sighting can move either one by a day.</li>
<li><strong>Clocks go forward</strong> on Sunday, March 14, only a few days after Eid, so set the after-Ramadan lesson time with that in mind. They go back on Sunday, November 7.</li>
<li><strong>Most of Arizona does not change its clocks.</strong> If you live there and share a schedule with family in another state, check the hour again after each change.</li>
<li><strong>Summer break</strong> is a good time to add a lesson, or to begin Hifz while there is no homework.</li>
</ul>
<p>Many families change their lesson hour for Ramadan, for example to early afternoon before iftar preparation or to after Fajr at the weekend. Ask for the change in January, before the calendar fills up.</p>
<h2>If your child already goes to a weekend Islamic school</h2>
<p>Keep going. Weekend school gives children friends, a community and Islamic studies that a screen cannot replace. What it often cannot give is reading time. In a one-hour class of fifteen children, each child might read aloud for about four minutes. In a one-to-one lesson, one child reads for the whole session.</p>
<p>The two work best when they do not compete. Tell us which Qaida or Quran print the school uses, what page your child is on and which surahs are being memorized. The teacher can then practice the same pages instead of starting a second system.</p>
<h2>Homeschoolers, shift workers and college students</h2>
<p>An after-school slot is not the only choice. If you homeschool, ask about a morning lesson when your child is fresh. If you work nights or rotating shifts, tell the coordinator which days stay the same each week and build the lesson on those. College students often prefer a fixed evening in term time and a different plan for finals and summer. The coordinator confirms what is available before you enroll.</p>
<h2>Local pages for your city or state</h2>
<p>All lessons are online, with no branch or classroom to visit. These pages cover local time and planning details: <a href="/locations/united-states/new-york">New York</a>, <a href="/locations/united-states/chicago">Chicago</a>, <a href="/locations/united-states/dallas">Dallas</a>, <a href="/locations/united-states/houston">Houston</a>, <a href="/locations/united-states/los-angeles">Los Angeles</a>, <a href="/locations/united-states/maryland">Maryland</a> and <a href="/locations/united-states/massachusetts">Massachusetts</a>.</p>
<h2>Guides written for American families</h2>
<ul>
<li><a href="/blog/online-quran-classes-for-kids-usa">Online Quran classes for kids in the USA</a>: starting well with a young child</li>
<li><a href="/blog/online-quran-classes-for-adults-usa">Online Quran classes for adults in the USA</a>: starting late, starting calmly</li>
<li><a href="/blog/online-quran-classes-adults-reverts-usa">Classes for adults and new Muslims in the USA</a>: where to begin</li>
<li><a href="/blog/female-quran-teacher-online-usa">Female Quran teacher online in the USA</a>: for yourself or your daughter</li>
<li><a href="/blog/ramadan-quran-plan-for-families">Ramadan 2027 Quran plan for families</a></li>
</ul>$h$
where slug = 'locations-united-states' and body_html like '%More quick answers for US learners%';

update public.pages set body_html = $h$<h2>After school or after Maghrib? What UK daylight does to lesson times</h2>
<p>A 4:30 pm lesson feels very different in December and in June. Maghrib begins at sunset, which moves by more than five hours over the year. Use the table to choose an hour that will still work next season, and ask to move the slot when it no longer does.</p>
<table><thead><tr><th scope="col">City</th><th scope="col">Sunset, 21 December</th><th scope="col">Sunset, 8 February</th><th scope="col">Sunset, 21 June</th></tr></thead><tbody>
<tr><td>London</td><td>About 3:55 pm</td><td>About 5:00 pm</td><td>About 9:20 pm</td></tr>
<tr><td>Birmingham</td><td>About 3:55 pm</td><td>About 5:05 pm</td><td>About 9:35 pm</td></tr>
<tr><td>Manchester</td><td>About 3:50 pm</td><td>About 5:05 pm</td><td>About 9:40 pm</td></tr>
<tr><td>Glasgow</td><td>About 3:45 pm</td><td>About 5:05 pm</td><td>About 10:05 pm</td></tr>
</tbody></table>
<p>In winter, many families do best with a lesson after Maghrib and before dinner. In summer the hour straight after school is free of prayer times, and a child is less tired than at eight o’clock.</p>
<h2>Dates UK families should plan around in 2027</h2>
<ul>
<li><strong>Ramadan</strong> is expected to begin around Monday 8 February and Eid al-Fitr is expected around Tuesday 9 March. UK mosques follow different moon-sighting announcements, so your local date may differ by a day.</li>
<li><strong>February half-term</strong> falls inside Ramadan. In Birmingham, for example, it is 15 to 19 February. Check your own council or school. A daytime lesson that week can be easier than an evening one.</li>
<li><strong>The clocks</strong> go forward on Sunday 28 March and back on Sunday 31 October. Your lesson stays at the UK time you agreed, and the teacher adjusts.</li>
<li><strong>GCSE and A-level season</strong> runs through May and June. Tell your teacher early, so that revision of memorised surahs continues while new work slows down.</li>
</ul>
<h2>If your child already attends a madrasah or mosque class</h2>
<p>You do not have to choose between them. The madrasah gives your child classmates, routine and a place in the community. A one-to-one lesson gives them time to read aloud and be corrected. It helps most when a child is behind the class, is shy about reading in front of others, or needs Tajweed corrected before the next stage.</p>
<p>Before the first lesson, tell us which Qaida or Quran print the madrasah uses. Many UK classes use South Asian prints, where some signs and page numbers differ from the Madinah print. If both teachers work from the same copy, your child does not have to learn two systems. Our article on <a href="/blog/online-quran-classes-or-mosque-classes">online or mosque classes</a> compares the two fairly.</p>
<h2>One UK clock and no centre to travel to</h2>
<p>England, Scotland, Wales and Northern Ireland share one time, so a lesson booked for 6 pm is 6 pm wherever you are. We teach online only and have no classroom in London, Birmingham, Bradford or anywhere else in the UK. If you searched for “Quran classes near me” and need a place to attend, your local mosque is the right first call. If you need a teacher at home without the journey, that is what we do.</p>
<h2>Guides written for UK families</h2>
<ul>
<li><a href="/blog/online-quran-classes-for-kids-uk">Online Quran classes for kids in the UK</a>: school, half-terms and clock changes</li>
<li><a href="/blog/online-quran-classes-uk-school-schedule">Fitting lessons around the UK school day</a></li>
<li><a href="/blog/online-quran-classes-for-beginners-uk">Online Quran classes for beginners in the UK</a>: a calm first month</li>
<li><a href="/blog/online-quran-class-fees-uk-comparison">Comparing Quran class fees in the UK</a></li>
<li><a href="/blog/ramadan-quran-plan-for-families">Ramadan 2027 Quran plan for families</a></li>
</ul>$h$
where slug = 'locations-united-kingdom' and body_html like '%More quick answers for UK learners%';

update public.pages set body_html = $h$<h2>Canadian clocks changed in November 2026</h2>
<p>If you arrange lessons, or share a lesson time with relatives in another province, old habits about time zones no longer hold. Most of British Columbia, Alberta and Manitoba have stopped changing their clocks. Ontario, Quebec, the Atlantic provinces and Newfoundland still change theirs, on 14 March and 7 November 2027. The gap between them therefore moves twice a year.</p>
<table><thead><tr><th scope="col">City</th><th scope="col">Compared with Toronto until 13 March 2027</th><th scope="col">Compared with Toronto from 14 March 2027</th></tr></thead><tbody>
<tr><td>Vancouver</td><td>2 hours behind</td><td>3 hours behind</td></tr>
<tr><td>Calgary, Edmonton</td><td>1 hour behind</td><td>2 hours behind</td></tr>
<tr><td>Regina, Saskatoon</td><td>1 hour behind</td><td>2 hours behind</td></tr>
<tr><td>Winnipeg</td><td>Same time</td><td>1 hour behind</td></tr>
<tr><td>Ottawa, Montreal</td><td>Same time</td><td>Same time</td></tr>
<tr><td>Halifax</td><td>1 hour ahead</td><td>1 hour ahead</td></tr>
<tr><td>St. John’s</td><td>1.5 hours ahead</td><td>1.5 hours ahead</td></tr>
</tbody></table>
<p>The provinces explain the change on their own pages: <a href="https://www2.gov.bc.ca/gov/content/governments/celebrating-british-columbia/daylight-saving-time" target="_blank" rel="noopener noreferrer">British Columbia</a>, <a href="https://www.alberta.ca/albertas-new-time-system-abt" target="_blank" rel="noopener noreferrer">Alberta</a> and <a href="https://www.gov.mb.ca/timechange/" target="_blank" rel="noopener noreferrer">Manitoba</a>. For lessons the rule is simple: give us your city, and agree the hour on your own clock.</p>
<h2>Winter evenings, Maghrib and Ramadan 2027</h2>
<p>Ramadan is expected to begin on Monday 8 February 2027, in the middle of winter, and Eid al-Fitr is expected on Tuesday 9 March. Moon sighting can move either by a day. The fast is shorter than in summer, but iftar lands right in the after-school hours, and it lands at a different time in each city.</p>
<table><thead><tr><th scope="col">City</th><th scope="col">Sunset on 8 February 2027</th><th scope="col">What it means for a weekday lesson</th></tr></thead><tbody>
<tr><td>Montreal</td><td>About 5:10 pm</td><td>Finish by 4:45 pm, or start after dinner</td></tr>
<tr><td>Halifax</td><td>About 5:30 pm</td><td>Finish by 5 pm, or start after dinner</td></tr>
<tr><td>Toronto</td><td>About 5:35 pm</td><td>A 4:30 pm lesson still fits before iftar</td></tr>
<tr><td>Vancouver</td><td>About 6:20 pm</td><td>A 5 pm lesson fits</td></tr>
<tr><td>Winnipeg, Calgary</td><td>About 6:35 pm</td><td>A 5 pm or 5:30 pm lesson fits</td></tr>
</tbody></table>
<p>One quiet advantage of learning from home is that a snowstorm or a frozen road does not cancel the lesson. If the power or the internet goes down, message the coordinator and ask about the make-up rules for your package.</p>
<h2>More than one language at home</h2>
<p>Many Canadian children switch between English, French and a family language in a single day. For Quran reading this is less of a problem than parents expect, because the sounds of Arabic are learned directly and not through English letters. What matters is the language of explanation. Our teachers explain in English, and some also teach in Arabic or Urdu. If your child is in French immersion or studies in French, tell the coordinator how comfortable they are with instructions in English before you book the trial.</p>
<p>If your family is new to Canada, you may wonder whether to wait until school has settled. You do not have to. A short lesson twice a week at the same hour can be the most familiar part of a week in which everything else is new.</p>
<h2>Fees for learners in Canada</h2>
<p>We quote Canadian learners in US dollars. Your bank decides the final amount in Canadian dollars on the day it is charged, so treat any conversion as an estimate. Compare the lesson length and the number of lessons, not only the monthly figure, on the <a href="/pricing">pricing page</a>.</p>
<h2>Guides written for Canadian families</h2>
<ul>
<li><a href="/blog/online-quran-lessons-canada-time-zones">Planning lessons across Canadian time zones in 2027</a></li>
<li><a href="/blog/online-quran-classes-for-kids-canada">Online Quran classes for kids in Canada</a>: school terms and winter routines</li>
<li><a href="/blog/online-quran-classes-for-adults-canada">Online Quran classes for adults in Canada</a>: beginners, returners and new Muslims</li>
<li><a href="/blog/ramadan-quran-plan-for-families">Ramadan 2027 Quran plan for families</a></li>
</ul>$h$
where slug = 'locations-canada' and body_html like '%More quick answers for Canadian learners%';

update public.pages set body_html = $h$<h2>Lesson times by state and territory in 2027</h2>
<p>Australia runs on several clocks, and only some of them change. If you live in Queensland, Western Australia or the Northern Territory, your lesson time stays put all year. Elsewhere, daylight saving ends on Sunday 4 April and begins again on Sunday 3 October 2027. Give us your city and we agree the hour on your own clock.</p>
<table><thead><tr><th scope="col">Where you live</th><th scope="col">Clocks change?</th><th scope="col">Sunset in early February</th><th scope="col">Sunset in late June</th></tr></thead><tbody>
<tr><td>Sydney</td><td>Yes</td><td>About 7:55 pm</td><td>About 4:55 pm</td></tr>
<tr><td>Canberra</td><td>Yes</td><td>About 8:05 pm</td><td>About 5:00 pm</td></tr>
<tr><td>Melbourne</td><td>Yes</td><td>About 8:25 pm</td><td>About 5:10 pm</td></tr>
<tr><td>Hobart</td><td>Yes</td><td>About 8:30 pm</td><td>About 4:40 pm</td></tr>
<tr><td>Adelaide</td><td>Yes</td><td>About 8:15 pm</td><td>About 5:10 pm</td></tr>
<tr><td>Brisbane</td><td>No</td><td>About 6:40 pm</td><td>About 5:00 pm</td></tr>
<tr><td>Darwin</td><td>No</td><td>About 7:20 pm</td><td>About 6:30 pm</td></tr>
<tr><td>Perth</td><td>No</td><td>About 7:15 pm</td><td>About 5:20 pm</td></tr>
</tbody></table>
<p>Maghrib begins at sunset. In winter that is close to the end of an after-school lesson in most southern cities, so a 4 pm start is safer than 4:30 pm. In summer there is plenty of daylight, and the heat of the afternoon is usually the bigger problem.</p>
<h2>Ramadan 2027 falls in summer, at the start of the school year</h2>
<p>Ramadan is expected to begin around Monday 8 February 2027, and Eid al-Fitr is expected around Tuesday 9 March. The exact dates depend on moon sighting and on the announcement your community follows. That puts the whole month in Term 1, with long, hot days and iftar as late as 8:25 pm in Melbourne.</p>
<p>A tired, fasting child will not read well at five in the afternoon. Three changes help:</p>
<ul>
<li>Move the lesson to a weekend morning for those four weeks.</li>
<li>Keep the lesson short and revise what is already known instead of starting something new.</li>
<li>Agree now which day the normal time returns. Daylight saving ends a few weeks later, on 4 April, so choose an hour that suits both sides of the change.</li>
</ul>
<h2>Term 1 dates to build around</h2>
<table><thead><tr><th scope="col">State</th><th scope="col">Term 1, 2027 in public schools</th></tr></thead><tbody>
<tr><td>New South Wales</td><td>3 February to 9 April</td></tr>
<tr><td>Victoria</td><td>28 January to 25 March</td></tr>
<tr><td>Queensland</td><td>27 January to 25 March</td></tr>
<tr><td>South Australia</td><td>27 January to 9 April</td></tr>
<tr><td>Western Australia</td><td>1 February to 9 April</td></tr>
</tbody></table>
<p>Islamic, Catholic and independent schools often set their own dates, so check your school calendar. The weeks before Term 1 are the easiest time of the year to begin, because a child can settle in with the teacher before homework starts.</p>
<h2>City pages</h2>
<p>We teach online only, with no centre in any Australian city. These pages have local times and planning details: <a href="/locations/australia/sydney">Sydney</a>, <a href="/locations/australia/melbourne">Melbourne</a>, <a href="/locations/australia/brisbane">Brisbane</a> and <a href="/locations/australia/adelaide">Adelaide</a>.</p>
<h2>Guides written for Australian families</h2>
<ul>
<li><a href="/blog/best-online-quran-classes-for-kids-in-australia">Choosing online Quran classes for kids in Australia</a></li>
<li><a href="/blog/online-quran-classes-for-adults-australia">Classes for adults around work, shifts and daylight saving</a></li>
<li><a href="/blog/online-quran-classes-for-teenagers-in-australia">Online Quran classes for teenagers</a></li>
<li><a href="/blog/online-quran-classes-for-girls-with-female-teachers-in-australia">Classes for girls with female teachers</a></li>
<li><a href="/blog/best-online-tajweed-classes-in-australia">Choosing online Tajweed classes in Australia</a></li>
<li><a href="/blog/ramadan-quran-plan-for-families">Ramadan 2027 Quran plan for families</a></li>
</ul>$h$
where slug = 'locations-australia' and body_html like '%More quick answers for Australian learners%';

-- The UAE hub was indexable but had no CMS page, so it had no local text at all.
insert into public.pages (slug, locale, title, excerpt, template, body_html, show_in_footer, sort_order, status, seo_title, seo_description, seo_focus_keyword, seo_noindex, canonical_url, published_at)
select 'locations-united-arab-emirates', 'en', 'Online Quran classes in the United Arab Emirates',
  'Learn Quran, Tajweed, Hifz and Arabic online in the UAE. One-to-one lessons for children and adults in Gulf Standard Time.',
  'standard', $h$<h2>Online Quran classes in Dubai, Abu Dhabi, Sharjah and beyond</h2>
<p>All seven emirates share Gulf Standard Time, and the clocks never change. A lesson booked for 5 pm is 5 pm in Dubai, Abu Dhabi, Sharjah, Ajman, Ras Al Khaimah, Fujairah and Umm Al Quwain, in January and in July. That makes it easy to keep one fixed hour all year. Lessons are live, one-to-one and online only, so nobody has to cross Sheikh Zayed Road at rush hour to reach a class.</p>
<h2>Choosing lesson days around the UAE week</h2>
<p>The best days depend on your emirate and your school.</p>
<table><thead><tr><th scope="col">Day</th><th scope="col">Most of the UAE</th><th scope="col">Sharjah private schools</th></tr></thead><tbody>
<tr><td>Monday to Thursday</td><td>Full school days. Early evening usually works best.</td><td>Full, sometimes longer, school days</td></tr>
<tr><td>Friday</td><td>Short school day, then Jumu'ah. Late afternoon is often free.</td><td>Day off. The morning is a good quiet slot.</td></tr>
<tr><td>Saturday and Sunday</td><td>Weekend. Good for a longer lesson or revision.</td><td>Weekend</td></tr>
</tbody></table>
<p>Sunset moves only from about 5:30 pm in December to about 7:10 pm in June, so one slot after Maghrib can work all year.</p>
<h2>Dates to plan around in 2027</h2>
<ul>
<li><strong>Ramadan</strong> is expected to begin on Monday 8 February, subject to the UAE moon-sighting announcement. Eid al-Fitr is expected around Tuesday 9 March. Sunset in Dubai is about 6:10 pm at the start of the month and 6:25 pm at the end. School days are normally shorter, which opens an early afternoon slot.</li>
<li><strong>There is no February half-term</strong> in the Ministry of Education calendar this year, although some private schools may move days from their October break. Spring break runs from 5 to 11 April, and the school year ends on 2 July. Private schools with Indian, Pakistani or Bangladeshi curricula, and private schools in Sharjah, have their own calendars.</li>
<li><strong>Summer travel.</strong> Many families leave the UAE in July and August. Lessons can continue from another country. Tell the coordinator the new time zone before you fly.</li>
</ul>
<h2>Alongside Islamic Education at school</h2>
<p>Islamic Education is a required subject for Muslim pupils in UAE schools. It covers beliefs, manners, the life of the Prophet and some surahs, for a full class at once. A one-to-one lesson does a different job. It gives one learner time to read aloud, be corrected and revise. If the school has set surahs for this term, share the list, and the teacher can hear the same ones.</p>
<h2>If your child speaks Arabic but does not read with Tajweed</h2>
<p>This is common in the UAE. A child may chat in Arabic all day and still shorten long vowels, drop the nasal sounds or read ق as it is said in their dialect. Those learners rarely need to start from the alphabet. Ask for a reading check first, then short Tajweed corrections on surahs they already know. Our charts for the <a href="/blog/heavy-letters-in-arabic">heavy letters</a> and the <a href="/blog/noon-sakinah-and-tanween-rules">noon sakinah rules</a> show what the teacher will listen for.</p>
<p>For a child who speaks English, Urdu, Hindi or Malayalam at home, tell us which language they learn in best. Our teachers explain in English, and some also teach in Arabic or Urdu.</p>
<h2>Guides written for families in the UAE</h2>
<ul>
<li><a href="/blog/online-quran-lessons-uae-families">Online Quran lessons for families in the UAE</a>: a planning guide</li>
<li><a href="/blog/online-quran-classes-kids-uae-school-routine">Quran classes for kids in the UAE</a>: a school-week plan</li>
<li><a href="/blog/online-hifz-classes-uae-routine">Online Hifz classes in the UAE</a>: building a memorisation routine</li>
<li><a href="/blog/online-tajweed-classes-adults-uae">Online Tajweed classes for adults in the UAE</a></li>
<li><a href="/blog/ramadan-quran-plan-for-families">Ramadan 2027 Quran plan for families</a></li>
</ul>$h$, false, 0, 'published',
  'Online Quran Classes UAE: Dubai, Abu Dhabi & Sharjah', 'Live one-to-one online Quran classes in the UAE for kids and adults. Lessons in Gulf Standard Time, female or male teacher on request, 3-day free trial.', 'online Quran classes UAE', false, '/locations/united-arab-emirates', now()
where not exists (select 1 from public.pages where slug = 'locations-united-arab-emirates');

-- One teacher profile stored three languages as a single value, which the structured data then repeated.
update public.teachers set languages = array['Urdu','English','Arabic'] where slug = 'mirafzal-qasmi' and languages = array['Urdu English Arabic'];
