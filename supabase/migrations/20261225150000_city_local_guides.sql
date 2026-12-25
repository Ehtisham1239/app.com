-- 25 Dec 2026 (owner, in chat: full authority to solve every remaining issue end to end).
-- City pages get a local guide of their own: school dates, Ramadan 2027, sunset, languages and the questions families
-- there ask. No two guides share a section, and none repeats the courses, fees and FAQs that the page already shows.
--  1) Nine open city pages (US and Australia) carried one pattern with the city name changed. Their titles,
--     descriptions and indexing stay. The earlier text is kept in content_revisions.
--  2) Seven more cities families already reach us from (Vienna, Brussels, Antwerp, Stockholm, Dublin, Barcelona and
--     Perth) had a three-line placeholder and were hidden from search. With real local text they are opened
--     (owner rule of 20 Nov 2026: the CMS opens a page once it has unique local value).
-- Every other city page stays hidden. Dates come from the school authorities linked on the pages; sunset times are our
-- own calculation (src/lib/sunset.js), rounded to five minutes. Each update runs only while the old text is in place.

update public.pages set body_html = $g$<h2>Booking around a New York school day</h2>
<p>The dismissal bell is the wrong time to count from. Many children still have a bus or subway ride ahead of them, and some stay for a club. Count from the minute your child is usually through the door, add half an hour for food, and book that. A slot chosen this way survives a slow train.</p>
<p>Clocks are the other thing to plan for. When they go back on November 7, sunset moves from about 5:45 pm to about 4:45 pm overnight, and a 4:30 pm lesson that worked in October runs into Maghrib. Agree on two lesson times with your teacher at the start: one for the short days, such as 6 pm, and one for the rest of the year.</p>
<h2>Dates in the 2027 public school calendar</h2>
<table><thead><tr><th scope="col">Date</th><th scope="col">What happens</th><th scope="col">What to do with the lesson</th></tr></thead><tbody>
<tr><td>February 15 to 19</td><td>Midwinter Recess, in the second week of Ramadan</td><td>Ask for a late-morning slot that week</td></tr>
<tr><td>March 9</td><td>Schools closed for Eid al-Fitr</td><td>Take the day off and tell the coordinator early</td></tr>
<tr><td>March 14</td><td>Clocks go forward and sunset jumps from about 6 pm to about 7 pm</td><td>Return to an after-school hour</td></tr>
<tr><td>April 22 to 30</td><td>Spring Recess</td><td>Use the free mornings to review memorized surahs</td></tr>
<tr><td>May 17</td><td>Schools closed for Eid al-Adha</td><td>Another day off</td></tr>
<tr><td>June 28</td><td>Last day of school</td><td>Settle the summer schedule before this date</td></tr>
</tbody></table>
<p>Charter, private and Islamic schools set their own dates. The full public school list is on the <a href="https://www.schools.nyc.gov/calendar/2026-2027-school-year-calendar" target="_blank" rel="noopener noreferrer">NYC Public Schools calendar</a>.</p>
<h2>Reading aloud in a busy apartment</h2>
<p>Quran lessons are spoken, so the microphone matters more than the room. Earphones with a small microphone let the teacher hear a child over the television next door. Put the phone or tablet at eye level, because the teacher needs to see the lips and tongue to correct letters such as <span lang="ar" dir="rtl">ث</span> and <span lang="ar" dir="rtl">ف</span>. If two children share one device, leave ten minutes between their lessons, so that one late finish does not cut into the other.</p>
<h2>If you want a class you can walk to</h2>
<p>We teach online only and have no classroom in Manhattan, Brooklyn, Queens, the Bronx or Staten Island. For a room with other children in it, ask at your local masjid first. One-to-one lessons at home suit families who want reading time without the trip, or who want both.</p>
<h2>Guides for New York families</h2>
<ul>
<li><a href="/blog/online-quran-classes-for-kids-usa">Online Quran classes for kids in the USA</a>: starting well with a young child</li>
<li><a href="/blog/online-quran-classes-adults-reverts-usa">Where adults and new Muslims in the USA can start</a></li>
<li><a href="/blog/online-quran-class-fees-usa-comparison">How to compare Quran class fees in the USA</a></li>
</ul>$g$
where slug = 'locations-united-states-new-york' and locale = 'en' and body_html like '%How Much Do Online Quran Classes Cost%';

update public.pages set body_html = $g$<h2>Winter lessons in Chicago start after Maghrib</h2>
<p>In early December the sun sets in Chicago at about 4:20 pm. That is earlier than in New York, Dallas, Houston or Los Angeles, and it comes before many children are home and fed. Two plans work from November to January: a weekday lesson after Maghrib and dinner, at 6 or 6:30 pm, or a weekend morning. By June sunset is about 8:30 pm, and the whole stretch after school is free again.</p>
<h2>Write “Chicago time”, especially near Indiana</h2>
<p>Naperville, Schaumburg, Aurora and Milwaukee share your clock. Indiana is split: Gary and Hammond keep Chicago time, while Indianapolis and most of the state are one hour ahead. If your child spends part of the week there with family, tell the coordinator, so that the lesson does not move by an hour with them.</p>
<h2>2027 dates for Chicago Public Schools families</h2>
<ul>
<li><strong>February 8 to March 8:</strong> Ramadan is expected in these weeks. Sunset moves from about 5:15 pm to 5:50 pm, so a 4 pm lesson ends in time for iftar.</li>
<li><strong>March 9:</strong> Eid al-Fitr is expected. Moon sighting can move it by a day.</li>
<li><strong>March 14:</strong> clocks go forward.</li>
<li><strong>March 22 to 26:</strong> CPS spring break, two weeks after Eid. It is a good moment to go over what was read in Ramadan before it fades.</li>
<li><strong>June 11:</strong> last day of school for kindergarten to grade 12.</li>
</ul>
<p>Suburban districts publish their own calendars, so check yours.</p>
<h2>Looking for yourself, not for a child?</h2>
<p>Adults usually arrive at one of three points, and each one starts in a different place.</p>
<table><thead><tr><th scope="col">Where you are now</th><th scope="col">Where to start</th></tr></thead><tbody>
<tr><td>You never learned the Arabic letters</td><td><a href="/courses/noorani-qaida">Noorani Qaida</a>, letter by letter</td></tr>
<tr><td>You learned as a child and now read slowly or guess</td><td><a href="/courses/quran-nazara">Guided Quran reading</a></td></tr>
<tr><td>You read fluently, but nobody has corrected you</td><td><a href="/courses/tajweed">Tajweed classes</a>, beginning with a reading check</td></tr>
</tbody></table>
<p>Say which line fits you when you request the trial. Nobody else is in the lesson, so there is no class to keep up with. Our guide for <a href="/blog/online-quran-classes-for-adults-usa">adult learners in the USA</a> covers practice, working hours and the worries most beginners have.</p>
<p>We teach online only and have no classroom in Chicago or the suburbs. For a class with other people in the room, ask your local masjid.</p>$g$
where slug = 'locations-united-states-chicago' and locale = 'en' and body_html like '%How Much Do Online Quran Classes Cost%';

update public.pages set body_html = $g$<h2>Eid week is spring break in Houston ISD</h2>
<p>Houston ISD takes spring break from March 8 to 12, 2027, and Eid al-Fitr is expected on Tuesday, March 9. Children in HISD schools should have the whole week free. Rest for Eid, then take one lesson at the end of the week, so that the surahs reviewed in Ramadan stay in place. Katy, Cypress-Fairbanks and Fort Bend have their own calendars, so check the dates for your district.</p>
<h2>One after-school hour can last the year</h2>
<p>Sunset in Houston never comes before about 5:20 pm. A half-hour lesson at 4:30 pm therefore ends before Maghrib in every month, which is not true in Chicago or New York. Summer is the harder season here: children are home, the heat keeps everyone inside and the routine disappears. Pick a morning hour for June and July, and keep it until school returns in August.</p>
<h2>Lessons for women and girls</h2>
<p>Women and girls can ask for a female teacher. Choose this on the trial form, and tell the coordinator if the learner is a beginner, so that the first lesson starts at the right level. The teachers’ profiles are on the <a href="/teachers">teachers page</a>, and our guide to <a href="/learn/female-quran-teacher">learning with a female teacher</a> answers the usual questions.</p>
<h2>Storm days and lost internet</h2>
<p>Gulf storms can take out power or internet for a day or longer. If only the home connection is down, a phone on mobile data is often enough to keep the lesson. If everything is down, message the coordinator when you can and ask how your package treats the missed lesson.</p>
<h2>Where the lessons happen</h2>
<p>At home, on a phone, tablet or computer. We have no classroom in Houston. If you want to learn in a room with other people, your local masjid is the place to ask.</p>
<ul>
<li><a href="/blog/female-quran-teacher-online-usa">Finding a female Quran teacher online in the USA</a>, for yourself or your daughter</li>
<li><a href="/blog/choose-online-quran-teacher-usa">Choosing an online Quran teacher from the USA</a></li>
<li><a href="/blog/online-quran-lessons-usa-time-zones">Planning lessons across US time zones</a></li>
</ul>$g$
where slug = 'locations-united-states-houston' and locale = 'en' and body_html like '%How Much Do Online Quran Classes Cost%';

update public.pages set body_html = $g$<h2>Spring break depends on your district</h2>
<p>Eid al-Fitr is expected on Tuesday, March 9, 2027. Frisco ISD and McKinney ISD are on spring break that week, from March 8 to 12. Dallas ISD takes its break a week later, from March 15 to 19. If your children, their cousins or a shared ride are spread over two districts, write both calendars down before you fix the lesson days for March.</p>
<h2>Bringing a child who started with another teacher</h2>
<p>When a family moves to Plano, Irving, Richardson, Allen or Arlington, a child often arrives halfway through a Qaida or a juz. There is usually no need to start again. Before the trial, send the coordinator four things:</p>
<ul>
<li>the name of the Qaida, or the kind of Quran print your child used</li>
<li>a photo of the last page they read</li>
<li>the surahs they know by heart, even if some are rusty</li>
<li>the letters or rules the last teacher kept correcting</li>
</ul>
<p>The teacher can check those pages first and carry on from the right place.</p>
<h2>Several children, one evening</h2>
<p>Lessons are one-to-one, so brothers and sisters each have their own half hour. Put the youngest first, while they are fresh, and leave a few minutes between lessons. The older child can review in that gap. Each additional child from the same household gets 15% off their monthly fee. Our article on <a href="/blog/family-quran-learning-multiple-children">lessons for several children</a> has a sample timetable for one shared device.</p>
<h2>Evenings in Dallas</h2>
<p>Winter sunset is never earlier than about 5:20 pm, so a 4:30 pm lesson is safe all year. In late June and early July Maghrib is at about 8:40 pm. If bedtime comes before that, move summer lessons to the morning instead of waiting for the prayer.</p>
<p>We teach online only and have no classroom in Dallas, Fort Worth or the suburbs. If you are comparing schools or teachers, start with <a href="/blog/choose-online-quran-teacher-usa">what to ask an online Quran teacher</a>.</p>$g$
where slug = 'locations-united-states-dallas' and locale = 'en' and body_html like '%How Much Do Online Quran Classes Cost%';

update public.pages set body_html = $g$<h2>If Farsi or Urdu is spoken at home</h2>
<p>A child who can read Farsi or Urdu already knows most of the letter shapes, and that is a real head start. The sounds are the harder part, because several letters are said differently in Arabic.</p>
<table><thead><tr><th scope="col">Letters</th><th scope="col">Often said in Farsi and Urdu</th><th scope="col">In Quran recitation</th></tr></thead><tbody>
<tr><td><span lang="ar" dir="rtl">ث</span></td><td>like s</td><td>like th in “think”</td></tr>
<tr><td><span lang="ar" dir="rtl">ذ</span></td><td>like z</td><td>like th in “this”</td></tr>
<tr><td><span lang="ar" dir="rtl">ض</span> <span lang="ar" dir="rtl">ظ</span></td><td>like z</td><td>two different heavy sounds, learned by listening to the teacher</td></tr>
<tr><td><span lang="ar" dir="rtl">ط</span></td><td>like t</td><td>a heavy t</td></tr>
<tr><td><span lang="ar" dir="rtl">و</span></td><td>like v in Farsi</td><td>like w</td></tr>
</tbody></table>
<p>Tell the teacher which language your child reads. The first lessons can then move quickly through the alphabet and spend their time on these sounds. Our guide to <a href="/blog/makharij-explained-for-beginners">makharij</a> shows where each letter is made, and the <a href="/blog/heavy-letters-in-arabic">heavy letters guide</a> covers <span lang="ar" dir="rtl">ض</span>, <span lang="ar" dir="rtl">ط</span> and <span lang="ar" dir="rtl">ظ</span>.</p>
<h2>Dates for LAUSD families in 2027</h2>
<p>Ramadan is expected from February 8, with sunset at about 5:30 pm on the first day and 5:55 pm on the last. Eid al-Fitr is expected on Tuesday, March 9, and clocks go forward on March 14. LAUSD spring break is March 22 to 26, and the last day of school is June 4. Neighboring districts differ: Beverly Hills is off from March 29 to April 2, and Burbank from April 5 to 9.</p>
<h2>Before work, or once the freeway clears</h2>
<p>If the drive home eats your evening, two slots avoid it. One is early, after Fajr and before the commute. The other is from about 8 pm, when the house is quieter. Give the coordinator both, because the early hour depends on which teachers are free.</p>
<p>Write “Los Angeles time” in the request. When it is 5 pm for you it is 8 pm in New York, so a calendar invitation from family on the East Coast can land three hours out.</p>
<h2>Online only</h2>
<p>We have no classroom in Los Angeles, Orange County or the Valley. Lessons are live and one-to-one, on your own phone, tablet or computer. Families starting with a young child can read <a href="/blog/online-quran-classes-for-kids-usa">our parent’s guide to online classes in the USA</a>.</p>$g$
where slug = 'locations-united-states-los-angeles' and locale = 'en' and body_html like '%How Much Do Online Quran Classes Cost%';

update public.pages set body_html = $g$<h2>When Saturday is already full</h2>
<p>If your child has Arabic school, sport or swimming on Saturday, do not add the Quran lesson to the same morning. Two short weekday lessons usually hold better than one weekend lesson that keeps getting cancelled. Choose the days with nothing straight after school and start at 4 pm. In June sunset is at about 4:50 pm, so a later start runs into Maghrib.</p>
<h2>Term 1 in 2027: Ramadan first, then the clocks</h2>
<p>NSW public schools run Term 1 from 3 February to 9 April. Ramadan is expected to begin on Monday 8 February, in the first full week, with iftar at about 7:55 pm. A child who has fasted through a hot school day may read better on a weekend morning, so think about moving the lesson for those four weeks. Eid al-Fitr is expected around Tuesday 9 March.</p>
<p>Daylight saving ends on Sunday 4 April. Sunset drops from about 6:50 pm on the Saturday to 5:45 pm on the Sunday. If you have been using a 5:30 pm slot, change it that week.</p>
<h2>Arabic school and Quran lessons teach different things</h2>
<p>An Arabic class teaches vocabulary, grammar and conversation. A Quran reading lesson trains accurate recitation, including lengths and sounds that everyday Arabic does not need. A child can do both at once. It goes best when each teacher knows about the other, so tell us which book the school is using. We compare the two goals in <a href="/blog/quran-translation-and-arabic-difference">Quran translation or Arabic</a>.</p>
<h2>Is anything free?</h2>
<p>The three-day trial is free and needs no card. The Weekend plan is not included in it. After that, lessons are paid monthly, and the <a href="/pricing">pricing page</a> shows estimates in Australian dollars. If you need a class that stays free, ask your local mosque. For practice at home, our <a href="/free-quran-learning-resources">free Quran learning resources</a> cost nothing.</p>
<h2>Online only, with no centre in Sydney</h2>
<p>Lessons are live and one-to-one on your own device. These two guides were written for Australian families:</p>
<ul>
<li><a href="/blog/best-online-quran-reading-and-tajweed-classes-in-australia">Choosing online Quran reading and Tajweed classes in Australia</a></li>
<li><a href="/blog/online-quran-classes-for-girls-with-female-teachers-in-australia">Online Quran classes for girls with female teachers</a></li>
</ul>$g$
where slug = 'locations-australia-sydney' and locale = 'en' and body_html like '%How Much Do Online Quran Classes Cost%';

update public.pages set body_html = $g$<h2>Iftar at 8:25 pm: what that does to a school-day lesson</h2>
<p>Melbourne has later summer evenings than Sydney or Brisbane. On Monday 8 February 2027, when Ramadan is expected to begin, sunset is at about 8:25 pm. In the last week it is still about 7:50 pm. For a child, the hardest hours of the fast are the ones after the school bell, and reading aloud with a dry mouth at 5 pm is hard for anyone.</p>
<p>Three options work better: a lesson before school, a Saturday morning, or a pause in new work with ten minutes of revision a day. Tell the coordinator in January which one you want.</p>
<h2>Victoria’s autumn holiday comes early</h2>
<p>Term 1 runs from 28 January to 25 March 2027, so the holiday begins about two and a half weeks after Eid. That makes it a natural point to look back at Ramadan: which surahs are solid, which need repair, and whether the usual lesson hour still suits you. Daylight saving ends on 4 April, during the holiday, and sunset moves from about 7:10 pm to 6:10 pm.</p>
<h2>Year 11 and 12 students</h2>
<p>VCE does not have to mean stopping. Memorised surahs fade quickly when they are left alone, while ten minutes of revision a day helps to keep them. In weeks with school-assessed coursework or exams, ask the teacher to leave new memorisation and listen only to older surahs. Our guide to <a href="/blog/online-quran-classes-for-teenagers-in-australia">classes for teenagers</a> looks at balancing lessons with study.</p>
<h2>If you came here looking for Arabic</h2>
<p>We also teach <a href="/courses/arabic-language">Arabic one-to-one online</a>. The course is built around the language of the Quran, with vocabulary, grammar and formal Arabic. If you want a spoken dialect for travel or family visits, a local language school will suit you better.</p>
<h2>No travel across the city</h2>
<p>We teach online only and have no centre in Melbourne, so a lesson takes half an hour of your evening and nothing more. Two guides to read next:</p>
<ul>
<li><a href="/blog/best-online-tajweed-classes-in-australia">How to choose online Tajweed classes in Australia</a></li>
<li><a href="/blog/quran-lessons-australia-time-zones">Planning Quran lessons across Australian time zones in 2027</a></li>
</ul>$g$
where slug = 'locations-australia-melbourne' and locale = 'en' and body_html like '%How Much Do Online Quran Classes Cost%';

update public.pages set body_html = $g$<h2>One hour that works all year</h2>
<p>Queensland does not change its clocks, and sunset in Brisbane stays between about 5 pm and 6:45 pm. A 7 pm lesson is after Maghrib in every month, and a 4 pm lesson is before it. Choose one of the two and you will not need to move it for the season.</p>
<p>The neighbours do change. From the first Sunday in October to the first Sunday in April, Sydney and Melbourne are one hour ahead of you. Near the border, Tweed Heads is on the other clock while Coolangatta is on yours. Write “Brisbane time” in the request, because a phone near the border can switch to the other clock by itself.</p>
<h2>Term 1 and Ramadan in 2027</h2>
<p>State schools run Term 1 from 27 January to 25 March. Ramadan is expected to begin on Monday 8 February, in the third week of school. Iftar is at about 6:40 pm, well before Melbourne’s 8:25 pm, which leaves room for a fairly normal evening: iftar, prayer, then a lesson at about 7:30 pm. Eid al-Fitr is expected around Tuesday 9 March.</p>
<h2>Summer storms</h2>
<p>Storms often build in the late afternoon between November and March. If the power or the NBN drops, join from a phone on mobile data. If that is not possible, message the coordinator and ask how your package treats the missed lesson.</p>
<h2>Complete beginners can start at any age</h2>
<p>If you cannot read a single Arabic letter yet, begin with <a href="/courses/noorani-qaida">Noorani Qaida</a>. Children can start from about four and a half. Adults learn from the same pages and can practise alone between lessons. The first lesson checks which letters you already recognise, so there is nothing to prepare.</p>
<p>We teach online only and have no centre in Brisbane, Logan, Ipswich or on the Gold Coast.</p>
<ul>
<li><a href="/blog/flexible-online-quran-classes-for-children-in-australia">Flexible online Quran classes for children in Australia</a></li>
<li><a href="/blog/best-online-tajweed-classes-in-australia">How to choose online Tajweed classes in Australia</a></li>
</ul>$g$
where slug = 'locations-australia-brisbane' and locale = 'en' and body_html like '%How Much Do Online Quran Classes Cost%';

update public.pages set body_html = $g$<h2>After-school Quran lessons for children in Adelaide</h2>
<p>If school finishes at about three, a 4 pm lesson leaves time to get home, eat and sit down. It also avoids Maghrib in every month, because the earliest sunset in Adelaide is about 5:10 pm, in late May and June. A 5 pm start is fine in summer but runs into the prayer from May to July. Each lesson is 30 minutes, which is long enough for a young child, and plans have two, three or four lessons a week.</p>
<h2>Write “Adelaide time” in full</h2>
<p>South Australia is half an hour behind Sydney and Melbourne all year. A calendar invitation made in another state, or a message that only says “5 o’clock on the east coast”, can leave a child waiting half an hour for a teacher. Give the hour on your own clock and the coordinator does the conversion.</p>
<h2>2027 dates to plan around</h2>
<ul>
<li><strong>27 January to 9 April:</strong> Term 1 in public schools.</li>
<li><strong>8 February:</strong> Ramadan is expected to begin. Iftar is at about 8:15 pm, so weekend mornings are easier for a fasting child.</li>
<li><strong>Around 9 March:</strong> Eid al-Fitr is expected.</li>
<li><strong>4 April:</strong> daylight saving ends with a week of term still to go. Sunset moves from about 7:10 pm to 6:05 pm.</li>
</ul>
<h2>Adults who want to learn</h2>
<p>You do not need to know any Arabic. Tell us which of these is closest: you know none of the letters, you know the letters but cannot join them, or you can read but are unsure of the rules. Each one has a clear first lesson. An hour after 8 pm often suits parents, once the children are in bed.</p>
<h2>Online only</h2>
<p>We have no centre in Adelaide. If you want your child to learn beside other children, ask your local mosque about its classes. If you want a teacher at home, one child at a time, that is what we do.</p>
<ul>
<li><a href="/blog/what-age-start-online-quran-classes">What age can a child start online Quran classes?</a></li>
<li><a href="/blog/online-quran-classes-for-adults-australia">Classes for adults around work, shifts and daylight saving</a></li>
</ul>$g$
where slug = 'locations-australia-adelaide' and locale = 'en' and body_html like '%How Much Do Online Quran Classes Cost%';

-- Production has no Perth row; the seeded database has one with the placeholder.
insert into public.pages (slug, locale, title, excerpt, template, body_html, show_in_footer, sort_order, status, seo_focus_keyword, seo_noindex, canonical_url, published_at)
select 'locations-australia-perth', 'en', 'Online Quran classes in Perth, Australia', 'Learn Quran, Tajweed, Hifz and Arabic online in Perth, Australia. Live one-to-one lessons for children and adults on Perth time.', 'standard', '<h2>Quran learning from home in Perth, Australia</h2>', false, 0, 'published', 'online quran classes in perth, australia', true, '/locations/australia/perth', now()
where not exists (select 1 from public.pages where slug = 'locations-australia-perth' and locale = 'en');

update public.pages set seo_noindex = false, seo_title = 'Quran Classes in Vienna: Online, One-to-One | OQC',
  seo_description = 'Online Quran classes in Vienna for children and adults. See Maghrib times, 2027 school holidays and Ramadan dates, and which languages teachers use.',
  body_html = $g$<h2>Who these lessons suit in Vienna</h2>
<p>Lessons are explained in English, Arabic or Urdu. At the moment none of our teachers lists German. If your child is used to learning only in German, use the free trial to see whether the explanations are clear. If they are not, a class taught in German, for example at a mosque near you, will serve them better, and it is best to find that out before you pay.</p>
<p>We teach online only and have no classroom in Vienna. If you searched for Quran classes near you because you want to sit in a room with others, start with the mosque closest to you. If you want a teacher at home, one learner at a time, read on.</p>
<h2>Maghrib at 4 pm, then at 9 pm</h2>
<p>In December the sun sets in Vienna at about 4 pm, when many children have only just come home. In June it sets at about 9 pm. From November to January choose a slot after Maghrib, such as 5:30 pm. From April to August any hour after school is free of it. The change in spring is sudden: clocks go forward on Sunday 28 March 2027, and sunset moves from about 6:15 pm to 7:20 pm overnight.</p>
<h2>School holidays and Ramadan in 2027</h2>
<ul>
<li><strong>1 to 6 February:</strong> Semesterferien in Vienna. Ramadan is expected to begin two days later, on Monday 8 February, so this is a quiet week for a trial lesson.</li>
<li><strong>Around 9 March:</strong> Eid al-Fitr is expected.</li>
<li><strong>20 to 29 March:</strong> Osterferien.</li>
<li><strong>3 July to 5 September:</strong> summer holidays. Agree in June whether lessons continue, and tell us if you will be in another time zone.</li>
</ul>
<p>The dates come from the <a href="https://www.oesterreich.gv.at/de/themen/bildung_und_ausbildung/schulen/Seite.1100114" target="_blank" rel="noopener noreferrer">official Austrian school calendar</a>.</p>
<h2>Adults who never had the chance</h2>
<p>You may be looking for a class for yourself. You can begin with the letters at any age, and nobody else listens while you read. Evening lessons fit after work, and the smallest package has two lessons a week. Our page on <a href="/learn/quran-for-adults">Quran learning for adult beginners</a> explains the first steps.</p>
<h2>Fees</h2>
<p>Fees for Austria are quoted in US dollars. Your bank converts them to euros on the day, so the amount on your statement can vary a little. The <a href="/pricing">pricing page</a> lists the packages, and our <a href="/blog/online-quran-classes-europe-time-zones">guide to lesson times in Europe</a> helps if relatives in another country want to join.</p>$g$
where slug = 'locations-austria-vienna' and locale = 'en' and body_html like '%Quran learning from home in%' and length(body_html) < 900;

update public.pages set seo_noindex = false, seo_title = 'Quran Classes in Brussels: Online, One-to-One | OQC',
  seo_description = 'Online Quran lessons for Brussels families: both school calendars, Ramadan 2027 dates, Hafs or Warsh, and lesson hours for winter and summer.',
  body_html = $g$<h2>Two school calendars in one city</h2>
<p>French-language and Dutch-language schools in Brussels take their breaks in different weeks. In 2027 both carnival breaks fall inside Ramadan, which is expected to run from 8 February to 8 March.</p>
<table><thead><tr><th scope="col">In 2027</th><th scope="col">French-language schools</th><th scope="col">Dutch-language schools</th></tr></thead><tbody>
<tr><td>Carnival break</td><td>22 February to 5 March</td><td>8 to 14 February</td></tr>
<tr><td>Part of Ramadan</td><td>The last two weeks</td><td>The first week</td></tr>
<tr><td>What it makes easier</td><td>Daytime lessons at the end of the month, when evenings are full</td><td>Getting used to fasting, with lessons moved to the morning</td></tr>
</tbody></table>
<p>If you have children in both systems, give the coordinator both calendars. European and international schools have dates of their own.</p>
<h2>Warsh or Hafs?</h2>
<p>Many Moroccan families learn the Quran in the reading of Warsh from Nafi‘. Our guides and course material follow Hafs from ‘Asim, the reading found in most printed copies worldwide. The two differ in some sounds, lengths and signs, and a child should not have to move between them by accident. If your family reads Warsh, say so in your request. Ask the coordinator whether a teacher is available for it before you enrol.</p>
<h2>The language of the lesson</h2>
<p>Our teachers explain in English, Arabic or Urdu, not in French or Dutch. If your child speaks Moroccan Arabic at home, the free trial will show whether they can follow a teacher who uses another kind of Arabic. If English is easier, ask for that.</p>
<h2>Hours that work through the year</h2>
<p>Sunset in Brussels moves from about 4:40 pm in December to about 10 pm in June. A 4 pm lesson is before Maghrib in every season. If your child is not home by then, choose 6 pm: it is after the prayer from November to January and before it from April to September. February, March and October are the months to check.</p>
<h2>Online, with fees in US dollars</h2>
<p>We have no classroom in Brussels. Lessons are live, one-to-one and at home. Fees are quoted in US dollars, and your bank converts them to euros. Our <a href="/blog/online-quran-classes-europe-time-zones">guide to lesson times in Europe</a> covers clock changes, and the <a href="/locations/belgium/antwerp">Antwerp page</a> compares Quran reading, Tajweed and Arabic lessons.</p>$g$
where slug = 'locations-belgium-brussels' and locale = 'en' and body_html like '%Quran learning from home in%' and length(body_html) < 900;

update public.pages set seo_noindex = false, seo_title = 'Quran & Arabic Classes in Antwerp: Online, 1-to-1 | OQC',
  seo_description = 'Quran reading, Tajweed or Arabic lessons in Antwerp? Compare the three, then plan a one-to-one online lesson around Ramadan 2027 and school breaks.',
  body_html = $g$<h2>Quran reading or Arabic lessons? Choose the right one</h2>
<p>People in Antwerp who search for Arabic lessons can mean three different things. We teach all three, one-to-one and online, but they are separate courses.</p>
<table><thead><tr><th scope="col">What you want</th><th scope="col">Course</th><th scope="col">What you do in it</th></tr></thead><tbody>
<tr><td>To read the Quran from the page</td><td><a href="/courses/noorani-qaida">Noorani Qaida</a>, then <a href="/courses/quran-nazara">Quran reading</a></td><td>Letters, joining, reading aloud</td></tr>
<tr><td>To recite it correctly</td><td><a href="/courses/tajweed">Tajweed</a></td><td>Sounds, lengths and stopping rules</td></tr>
<tr><td>To understand the words</td><td><a href="/courses/arabic-language">Arabic language</a> or <a href="/courses/quran-translation">translation and tafseer</a></td><td>Vocabulary, grammar and meaning</td></tr>
</tbody></table>
<p>For Moroccan Arabic, or everyday conversation, a local language school is the better choice. If you are unsure which row fits, our article on <a href="/blog/quran-translation-and-arabic-difference">translation or Arabic study</a> helps you decide.</p>
<h2>The krokusvakantie is the first week of Ramadan</h2>
<p>Dutch-language schools are closed from 8 to 14 February 2027, and Ramadan is expected to begin on Monday 8 February. Children can get used to fasting without a school day on top of it. Move lessons to the late morning that week. Sunset is at about 5:45 pm at the start of the month and 6:35 pm on 8 March, so once school is back a 4:30 pm lesson still ends in time for iftar.</p>
<h2>Light evenings in June</h2>
<p>At the end of June Maghrib in Antwerp is at about 10 pm, long after most bedtimes. After-school lessons are not affected. Adults who like to read after Maghrib will want a different hour from May to July, for example 8 pm, before the prayer.</p>
<h2>Before you book</h2>
<ul>
<li>We teach online only and have no classroom in Antwerp.</li>
<li>Teachers explain in English, Arabic or Urdu. At the moment none of them lists Dutch or French.</li>
<li>Fees are quoted in US dollars, and your bank converts them to euros.</li>
<li>The three-day trial is free and needs no card. The Weekend plan is not included in it.</li>
</ul>
<p>If your children go to school in Brussels, the <a href="/locations/belgium/brussels">Brussels page</a> has the French-language school dates too.</p>$g$
where slug = 'locations-belgium-antwerp' and locale = 'en' and body_html like '%Quran learning from home in%' and length(body_html) < 900;

update public.pages set seo_noindex = false, seo_title = 'Quran Classes in Stockholm: Online, One-to-One | OQC',
  seo_description = 'Online Quran classes in Stockholm for children and adults. See how sunset moves through the year, 2027 school breaks and which languages teachers use.',
  body_html = $g$<h2>Plan the year in two halves</h2>
<p>In the middle of December the sun sets in Stockholm at about 2:45 pm, before many children are out of school. In June it sets after 10 pm. No single lesson hour fits both.</p>
<ul>
<li><strong>November to February:</strong> Maghrib comes before about 5:15 pm, so any slot from 5:30 pm is free.</li>
<li><strong>April to August:</strong> Maghrib is after 7 pm, and in June far later than a child’s bedtime. Every hour after school is clear.</li>
<li><strong>March, September and October:</strong> sunset moves by fifteen to twenty minutes each week. Check the table on this page before you fix an hour.</li>
</ul>
<h2>Sportlov is the last week of Ramadan</h2>
<p>Stockholm’s municipal schools are off from 1 to 5 March 2027. Ramadan is expected to end on 8 March, and Eid al-Fitr to fall around Tuesday 9 March. Use the free week for daytime lessons, while iftar is at about 5:15 to 5:25 pm. Easter break is 30 March to 2 April, two days after the clocks go forward, and the last day of school is 11 June. The city lists the dates on its <a href="https://grundskola.stockholm/en/school-terms-and-vacation-periods-for-compulsory-school/" target="_blank" rel="noopener noreferrer">school terms page</a>. Independent schools can differ.</p>
<h2>In summer, read in the morning</h2>
<p>With light nights and no school, evenings lose their shape. A lesson at 10 am is easier to keep than one at 7 pm. If you travel to see family, tell the coordinator the new time zone before you leave, and lessons can continue from there.</p>
<h2>Which language?</h2>
<p>Teachers explain in English, Arabic or Urdu. At the moment none of our teachers lists Swedish. A child who is still learning English may do better with a teacher who uses the family’s own language, so write that language first in your request, before the hour.</p>
<h2>What we are, and what we are not</h2>
<p>We are an online school with one teacher and one learner in each lesson. We have no classroom in Stockholm. If you want your child to meet other Muslim children, a class at your local mosque gives them that, and the two can run side by side. Fees are quoted in US dollars, and your bank converts them to kronor. Our <a href="/blog/online-quran-classes-europe-time-zones">guide to lesson times in Europe</a> covers the rest of the continent.</p>$g$
where slug = 'locations-sweden-stockholm' and locale = 'en' and body_html like '%Quran learning from home in%' and length(body_html) < 900;

update public.pages set seo_noindex = false, seo_title = 'Quran Classes in Dublin: Online, One-to-One | OQC',
  seo_description = 'One-to-one online Quran classes in Dublin for children and adults, with 2027 school breaks, Maghrib times and help in Junior and Leaving Cert years.',
  body_html = $g$<h2>Infants finish early, and that helps</h2>
<p>Junior and senior infants usually finish an hour before the older classes. For a five- or six-year-old that opens a slot at about 2:30 or 3 pm, before the house fills up and while the child is still fresh. Older primary pupils do well at 4 pm for most of the year. From mid-November to mid-January Maghrib in Dublin falls between about 4:05 and 4:35 pm, so in those weeks a lesson at 5 pm or later is easier.</p>
<h2>School breaks in 2027</h2>
<table><thead><tr><th scope="col">Break</th><th scope="col">Dates</th><th scope="col">Good to know</th></tr></thead><tbody>
<tr><td>February mid-term</td><td>Primary: 18 and 19 February, or 15 to 19 February where the school adds its own days. Secondary: 15 to 19 February</td><td>The second week of Ramadan, which is expected to begin on 8 February</td></tr>
<tr><td>Easter</td><td>Schools close on Friday 19 March and reopen on Monday 5 April</td><td>It starts ten days after Eid al-Fitr, expected around 9 March</td></tr>
<tr><td>Clocks</td><td>Forward on Sunday 28 March</td><td>Sunset moves from about 6:50 pm to 7:50 pm</td></tr>
</tbody></table>
<p>These are the standard dates in the <a href="https://www.gov.ie/en/department-of-education/circulars/standardisation-of-the-school-year-in-respect-of-primary-post-primary-schools-for-the-years-202627-202728-and-202829" target="_blank" rel="noopener noreferrer">Department of Education circular</a>. Your school can confirm its own.</p>
<h2>Junior Cycle and Leaving Cert years</h2>
<p>The state exams start in June. After Easter, ask the teacher to stop adding new surahs and to listen only to what the student already knows. Ten minutes a day helps to keep it, and lessons can return to normal in the summer.</p>
<h2>If you are looking for a school or an Aalima course</h2>
<p>We teach single subjects, one learner at a time: Noorani Qaida, Quran reading, Tajweed, Hifz, Arabic, and Quran or Hadith translation. We do not run a full Aalima programme, and we have no classroom in Dublin. For either of those, ask your local mosque or Islamic centre. For a patient teacher at home, compare our <a href="/courses">courses</a>.</p>
<h2>Fees and language</h2>
<p>Teachers explain in English, and some also use Arabic or Urdu. Fees for Ireland are quoted in US dollars, and your bank converts them to euros. If you have family in Britain, the <a href="/locations/united-kingdom">UK page</a> works on the same clock. Our <a href="/blog/online-quran-classes-europe-time-zones">guide to lesson times in Europe</a> covers everyone else.</p>$g$
where slug = 'locations-ireland-dublin' and locale = 'en' and body_html like '%Quran learning from home in%' and length(body_html) < 900;

update public.pages set seo_noindex = false, seo_title = 'Quran Classes in Barcelona: Online, One-to-One | OQC',
  seo_description = 'Online Quran classes in Barcelona for children and adults, one-to-one at home. Lesson hours for late evenings, Ramadan 2027 and the school year.',
  body_html = $g$<h2>Lessons that fit a late evening</h2>
<p>Evenings run late in Barcelona, and so does the sun. Sunset is never earlier than about 5:20 pm, and in June it is at about 9:30 pm. If your child has activities after school, 6 or 7 pm is often the first quiet hour. In winter that is after Maghrib. From April to August it is well before it. February, March and October are the months to check, because Maghrib then falls between about 6 and 7:30 pm.</p>
<h2>Ramadan and the school year in Catalonia</h2>
<p>Ramadan is expected to begin on Monday 8 February 2027. Iftar is at about 6:15 pm on the first day and 6:50 pm on the last, later than in Vienna or Brussels, so a 5 pm lesson still ends in good time. Eid al-Fitr is expected around Tuesday 9 March. The Easter holiday runs from 20 to 29 March, and classes finish on 21 June. The summer that follows is long, so decide in early June whether lessons continue and from which country.</p>
<h2>Which language will the teacher use?</h2>
<p>English, Arabic or Urdu. At the moment none of our teachers lists Catalan or Spanish. If Urdu or Punjabi is spoken at home, a teacher who explains in Urdu is often easier for a child than one who uses English. If Arabic is the family language, ask for that. Put the language first in your request, before the hour.</p>
<h2>A child who is also learning Catalan and Spanish</h2>
<p>There is no need to wait until school reading is finished. Keep the Arabic part small: a few letters in each lesson, read aloud, with a finger moving from right to left. The different direction settles with repetition. If your child begins to mix the letters up, the teacher can slow down and stay on one page for a while. Our article on <a href="/blog/what-age-start-online-quran-classes">the right age to start</a> lists the signs that a child is ready.</p>
<h2>Online only</h2>
<p>We have no classroom in Barcelona, Badalona or L’Hospitalet. If you want your child to learn with others, ask your local mosque. Our lessons are live and one-to-one at home, with a <a href="/free-trial">free three-day trial</a> on most plans. Fees are quoted in US dollars, and your bank converts them to euros. Our <a href="/blog/online-quran-classes-europe-time-zones">guide to lesson times in Europe</a> covers clock changes.</p>$g$
where slug = 'locations-spain-barcelona' and locale = 'en' and body_html like '%Quran learning from home in%' and length(body_html) < 900;

update public.pages set seo_noindex = false, seo_title = 'Online Quran Classes in Perth – Kids & Adults | OQC',
  seo_description = 'Online Quran classes in Perth for children and adults: one-to-one lessons on Perth time, with help for FIFO families and children who began with Iqra’.',
  body_html = $g$<h2>Perth keeps its own time</h2>
<p>Western Australia has no daylight saving. Perth is two hours behind Sydney in winter and three hours behind from October to April, so “after school, Australian time” does not help a teacher overseas. Give the hour in Perth time. Sunset stays between about 5:20 pm in June and 7:25 pm in January, which makes 4 pm a safe start all year.</p>
<p>You share a clock with Singapore, Kuala Lumpur and Bali. If grandparents there want to listen to a lesson, nobody has to convert anything.</p>
<h2>If your child learned with Iqra’</h2>
<p>Many children in Malaysian and Indonesian families begin with the six Iqra’ books instead of a Qaida. The letters and signs are the same, but the order is different. Tell the coordinator which book your child reached. The teacher can listen to a page, find the matching place in the Qaida and continue from there.</p>
<h2>Fly-in, fly-out families</h2>
<p>A FIFO roster changes who is home. It does not have to change the child’s lesson. Keep the same weekdays through every swing, and let whoever is home sit nearby. If you are the one on site and want to learn yourself, send the coordinator your roster for the next two swings. Ask for lessons in your home weeks first, and test the camp internet before you book one from site.</p>
<h2>Term 1 and Ramadan in 2027</h2>
<p>WA public schools run Term 1 from 1 February to 9 April. Ramadan is expected to begin on Monday 8 February, in the second week, with sunset at about 7:15 pm. By Eid al-Fitr, expected around 9 March, it is about 6:45 pm. Late-summer afternoons are hot, so a weekend morning is kinder to a fasting child than 4 pm on a school day.</p>
<h2>Online only</h2>
<p>We have no centre in Perth. Lessons are live and one-to-one, for children and adults, and you can ask for a female or male teacher. The <a href="/locations/australia">Australia page</a> covers the other states.</p>
<ul>
<li><a href="/blog/quran-lessons-australia-time-zones">Planning Quran lessons across Australian time zones in 2027</a></li>
<li><a href="/blog/online-quran-classes-for-adults-australia">Classes for adults around work, shifts and daylight saving</a></li>
</ul>$g$
where slug = 'locations-australia-perth' and locale = 'en' and body_html like '%Quran learning from home in%' and length(body_html) < 900;
