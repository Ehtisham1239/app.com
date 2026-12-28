-- 28 Dec 2026 (owner, written request in chat: fix what holds the site back, internal links included, and take it live).
-- One main page for each search. For "online Quran classes for adults" Google showed articles about single countries and not the page for
-- adults, which was headed "Quran Learning for Adult Beginners" and had few links with those words. The pages for adults, kids and
-- new Muslims now carry the words people type as their heading, say more about a lesson, and list the articles for each country; the articles
-- lead back to them. The reading course says that it is a recitation course, the name of its old address.
-- Two articles for searches the site had no page for: the most common words of the Quran (counted from the Quranic Arabic Corpus, checked
-- against the Hafs text of quran-json 3.1.2) and how to find a class nearby (a college that teaches online only says so).
-- An article is added only if its address is free, a text changes only while its known words stand, and earlier versions stay in
-- content_revisions.

insert into public.blog_posts (slug, locale, title, excerpt, body_html, cover_url, cover_alt, category, tags, author_name, reading_minutes, status, seo_title, seo_description, seo_focus_keyword, published_at)
select 'most-common-words-in-the-quran', 'en', 'Quran vocabulary: the most common words in the Quran, counted',
  'Forty words make up a third of the Quran. Here they are with their meaning, the count and a verse where you may know them already.',
  $h$<p><strong>The most common word in the Quran is <em>min</em>, “from”. It comes 3,226 times. The name of Allah is second with 2,699.</strong> The forty words on this page, together with the pronouns (he, you, them), make up a third of the whole text. Each one stands here with a verse where you may know it already.</p>
<h2>Twenty nouns</h2>
<table><thead><tr><th scope="col">In the Quran</th><th scope="col">Word and meaning</th><th scope="col">Times</th></tr></thead><tbody>
<tr><td><span lang="ar" dir="rtl">ٱللَّهِ</span> (1:1)</td><td><strong>Allah</strong>, the name of God</td><td>2,699</td></tr>
<tr><td><span lang="ar" dir="rtl">رَبِّ</span> (1:2)</td><td><strong>rabb</strong>, Lord</td><td>975</td></tr>
<tr><td><span lang="ar" dir="rtl">يَوْمِ</span> (1:4)</td><td><strong>yawm</strong>, day</td><td>475</td></tr>
<tr><td><span lang="ar" dir="rtl">ٱلْأَرْضُ</span> (99:1)</td><td><strong>ard</strong>, earth, land</td><td>461</td></tr>
<tr><td><span lang="ar" dir="rtl">قَوْمِي</span> (36:26)</td><td><strong>qawm</strong>, people, a nation</td><td>383</td></tr>
<tr><td><span lang="ar" dir="rtl">ءَايَٰتُنَا</span> (83:13)</td><td><strong>ayah</strong>, sign, verse</td><td>382</td></tr>
<tr><td><span lang="ar" dir="rtl">رَسُولٌ</span> (98:2)</td><td><strong>rasul</strong>, messenger</td><td>332</td></tr>
<tr><td><span lang="ar" dir="rtl">عَذَابُ</span> (85:10)</td><td><strong>ʿadhab</strong>, punishment</td><td>322</td></tr>
<tr><td><span lang="ar" dir="rtl">ٱلسَّمَآءُ</span> (82:1)</td><td><strong>sama’</strong>, sky, heaven</td><td>310</td></tr>
<tr><td><span lang="ar" dir="rtl">نَفْسٌ</span> (82:5)</td><td><strong>nafs</strong>, soul, self</td><td>295</td></tr>
<tr><td><span lang="ar" dir="rtl">شَيْءٍ</span> (67:1)</td><td><strong>shay’</strong>, thing</td><td>283</td></tr>
<tr><td><span lang="ar" dir="rtl">ٱلْكِتَٰبُ</span> (2:2)</td><td><strong>kitab</strong>, book</td><td>260</td></tr>
<tr><td><span lang="ar" dir="rtl">ٱلنَّاسِ</span> (114:1)</td><td><strong>nas</strong>, people</td><td>241</td></tr>
<tr><td><span lang="ar" dir="rtl">ٱلسَّبِيلَ</span> (80:20)</td><td><strong>sabil</strong>, way, path</td><td>176</td></tr>
<tr><td><span lang="ar" dir="rtl">أَمْرٍ</span> (97:4)</td><td><strong>amr</strong>, matter, command</td><td>166</td></tr>
<tr><td><span lang="ar" dir="rtl">إِلَٰهِ</span> (114:3)</td><td><strong>ilah</strong>, god, one who is worshipped</td><td>147</td></tr>
<tr><td><span lang="ar" dir="rtl">نَارًا</span> (111:3)</td><td><strong>nar</strong>, fire</td><td>145</td></tr>
<tr><td><span lang="ar" dir="rtl">قُلُوبِهِم</span> (83:14)</td><td><strong>qalb</strong>, heart</td><td>132</td></tr>
<tr><td><span lang="ar" dir="rtl">عَبْدًا</span> (96:10)</td><td><strong>ʿabd</strong>, servant</td><td>131</td></tr>
<tr><td><span lang="ar" dir="rtl">ٱلرَّحْمَةِ</span> (17:24)</td><td><strong>rahmah</strong>, mercy</td><td>114</td></tr>
</tbody></table>
<p>The end of an Arabic noun changes with its place in the sentence. “People” is <span lang="ar" dir="rtl">ٱلنَّاسُ</span> (99:6), <span lang="ar" dir="rtl">ٱلنَّاسَ</span> (110:2) or <span lang="ar" dir="rtl">ٱلنَّاسِ</span> (114:1), and we counted it as one word. The plural goes with its singular, so “books” is in the line of “book”.</p>
<h2>Twelve verbs</h2>
<table><thead><tr><th scope="col">In the Quran</th><th scope="col">Word and meaning</th><th scope="col">Times</th></tr></thead><tbody>
<tr><td><span lang="ar" dir="rtl">قُلْ</span> (112:1)</td><td><strong>qala</strong>, he said</td><td>1,618</td></tr>
<tr><td><span lang="ar" dir="rtl">كَانَ</span> (110:3)</td><td><strong>kana</strong>, he was</td><td>1,358</td></tr>
<tr><td><span lang="ar" dir="rtl">ءَامَنُواْ</span> (103:3)</td><td><strong>amana</strong>, he believed</td><td>537</td></tr>
<tr><td><span lang="ar" dir="rtl">يَعْلَمْ</span> (96:5)</td><td><strong>ʿalima</strong>, he knew</td><td>382</td></tr>
<tr><td><span lang="ar" dir="rtl">يَجْعَلْ</span> (105:2)</td><td><strong>jaʿala</strong>, he made</td><td>340</td></tr>
<tr><td><span lang="ar" dir="rtl">كَفَرُواْ</span> (98:1)</td><td><strong>kafara</strong>, he disbelieved</td><td>289</td></tr>
<tr><td><span lang="ar" dir="rtl">جَآءَ</span> (110:1)</td><td><strong>ja’a</strong>, he came</td><td>278</td></tr>
<tr><td><span lang="ar" dir="rtl">وَعَمِلُواْ</span> (103:3)</td><td><strong>ʿamila</strong>, he did</td><td>276</td></tr>
<tr><td><span lang="ar" dir="rtl">وَيُؤْتُواْ</span> (98:5)</td><td><strong>ata</strong>, he gave</td><td>271</td></tr>
<tr><td><span lang="ar" dir="rtl">وَرَأَيْتَ</span> (110:2)</td><td><strong>ra’a</strong>, he saw</td><td>271</td></tr>
<tr><td><span lang="ar" dir="rtl">خَلَقَ</span> (96:1)</td><td><strong>khalaqa</strong>, he created</td><td>184</td></tr>
<tr><td><span lang="ar" dir="rtl">ٱهْدِنَا</span> (1:6)</td><td><strong>hada</strong>, he guided</td><td>144</td></tr>
</tbody></table>
<p>Arabic dictionaries list a verb under “he did it”. That is why the line of <em>qala</em>, “he said”, has the command <span lang="ar" dir="rtl">قُلْ</span>, “say!”, as its example.</p>
<h2>Eight small words</h2>
<table><thead><tr><th scope="col">In the Quran</th><th scope="col">Word and meaning</th><th scope="col">Times</th></tr></thead><tbody>
<tr><td><span lang="ar" dir="rtl">مِن</span> (113:2)</td><td><strong>min</strong>, from, of</td><td>3,226</td></tr>
<tr><td><span lang="ar" dir="rtl">فِي</span> (110:2)</td><td><strong>fi</strong>, in</td><td>1,701</td></tr>
<tr><td><span lang="ar" dir="rtl">إِنَّ</span> (103:2)</td><td><strong>inna</strong>, truly, indeed</td><td>1,682</td></tr>
<tr><td><span lang="ar" dir="rtl">وَإِلَىٰ</span> (94:8)</td><td><strong>ila</strong>, to</td><td>742</td></tr>
<tr><td><span lang="ar" dir="rtl">عَن</span> (107:5)</td><td><strong>ʿan</strong>, from, about</td><td>465</td></tr>
<tr><td><span lang="ar" dir="rtl">قَدْ</span> (91:9)</td><td><strong>qad</strong>, already, surely</td><td>406</td></tr>
<tr><td><span lang="ar" dir="rtl">ثُمَّ</span> (102:4)</td><td><strong>thumma</strong>, then</td><td>338</td></tr>
<tr><td><span lang="ar" dir="rtl">أَوْ</span> (96:12)</td><td><strong>aw</strong>, or</td><td>280</td></tr>
</tbody></table>
<p>The smallest words of all are only letters. <em>Wa</em> (and), <em>fa</em> (so), <em>bi</em> (with), <em>li</em> (for) and <em>al</em> (the) are written onto the next word. Learn to see through them first: <span lang="ar" dir="rtl">وَعَمِلُواْ</span> (103:3) is <em>wa</em> and “they did”.</p>
<h2>How many words do you need?</h2>
<p>We sorted all the words of the Quran by how often they come and added them up from the top.</p>
<table><thead><tr><th scope="col">If you know</th><th scope="col">you recognise</th></tr></thead><tbody>
<tr><td>50 words</td><td>half of all the words on a page</td></tr>
<tr><td>100 words</td><td>59 in every hundred</td></tr>
<tr><td>300 words</td><td>75 in every hundred</td></tr>
<tr><td>437 words</td><td>80 in every hundred</td></tr>
<tr><td>1,058 words</td><td>90 in every hundred</td></tr>
</tbody></table>
<p>You will often read that 300 words make up 80 percent of the Quran. By our count they make up about 75 percent, and for 80 you need some 440. At the other end, 1,960 words come only once.</p>
<p>Recognising is not understanding, because the fourth word may be the one that matters. Read a translation beside the list.</p>
<h2>How to learn them</h2>
<ol>
<li>Take a surah you know by heart and look for the words of these lists in it. An-Nas has six of the forty, an-Nasr eight and Ya-Sin 32.</li>
<li>Learn five words a week and not fifty. Write the Arabic on one side of a card, and the meaning with its verse on the other.</li>
<li>Listen for them when you pray. A word you have heard ten times stays.</li>
<li>After the first forty, learn <a href="/blog/arabic-for-quran-readers">words in families</a>. Whoever knows <span lang="ar" dir="rtl">عِلْم</span>, knowledge, soon recognises its relatives.</li>
</ol>
<p>What to study after that, month by month, is in <a href="/blog/quranic-arabic-roadmap-first-year">a first year of Quranic Arabic</a>. If you would like a teacher to go through the words of your surahs with you, that is what our <a href="/courses/arabic-language">Arabic course</a> does. You can try it in the <a href="/free-trial">free trial</a>: three days, no card, on every plan except the Weekend plan.</p>
<h2>How we counted</h2>
<p>We used the text of the Hafs reading with the grammar notes of the <a href="https://corpus.quran.com/lemmas.jsp">Quranic Arabic Corpus</a>, a project of the University of Leeds that traces every word to its dictionary form. Our list of <a href="/blog/arabic-for-quran-readers">eighteen small words</a> gives <em>min</em> only 2,366, because it looks at one written form. Here <span lang="ar" dir="rtl">مِنَ</span> (114:6) and <span lang="ar" dir="rtl">مِنْهَا</span> (20:55) count as well. Other lists differ by a few, because not everybody divides the words in the same place.</p>
<h2>Questions about the words of the Quran</h2>
<h3>How many words are in the Quran?</h3><p>77,428, if you count the words as they are separated in print. The reciters of Basra did it by hand about 1,300 years ago, for the governor al-Hajjaj. They kept count with grains of barley, took four months and <a href="https://seekersguidance.org/answers/quran/what-is-the-total-number-of-words-verses-and-letters-in-the-quran/">came to 77,439</a>. The eleven words between us are a question of where one word ends. More numbers are in <a href="/blog/how-many-surahs-in-the-quran">the Quran in numbers</a>.</p>
<h3>How many times is Allah mentioned in the Quran?</h3><p>The name comes 2,699 times, counting the forms with a letter in front, such as <span lang="ar" dir="rtl">لِلَّهِ</span> (1:2). Five more times it is <span lang="ar" dir="rtl">ٱللَّهُمَّ</span> (3:26), “O Allah”. The word for Lord, <em>rabb</em>, comes 975 times.</p>
<h3>How many different words does the Quran use?</h3><p>About 4,800, if all forms of a verb or a noun count as one. They grow from about 1,650 roots.</p>
<h3>Can I understand the Quran if I learn 300 words?</h3><p>You will recognise three words in four. For the meaning you still need the grammar, a translation and a Tafseer.</p>$h$,
  '/images/plates/chart-vocabulary-v1-1200.webp', 'Chart of six words you meet most in the Quran with their counts: min, from, 3,226; Allah 2,699; qala, he said, 1,618; kana, he was, 1,358; rabb, Lord, 975; yawm, day, 475',
  'Meaning & Arabic', array['Arabic', 'Adults'], 'Online Quran College', 5, 'published',
  'Quran Vocabulary: The Most Common Words, Counted',
  'Forty of the most common words in the Quran with their meaning, how often each one comes and where you already know it from, and how many words you need.',
  'quran vocabulary', now() - interval '0 minutes'
where not exists (select 1 from public.blog_posts where slug = 'most-common-words-in-the-quran');

insert into public.blog_posts (slug, locale, title, excerpt, body_html, cover_url, cover_alt, category, tags, author_name, reading_minutes, status, seo_title, seo_description, seo_focus_keyword, published_at)
select 'quran-classes-near-me', 'en', 'Quran classes near me: how to find one, and what to ask when you visit',
  'Where to look, what to ask at the door, how to tell that a class is safe for children, and what to do if there is none within reach.',
  $h$<p><strong>Ask at the mosque nearest to you first. Many hold a class for children after school or at the weekend, and where there is none, somebody knows who teaches.</strong> Go while the class is running. Five minutes at the door tell you more than a website. We teach online only and have no class near anybody, so this is simply how we would look for one ourselves.</p>
<h2>Where to look</h2>
<table><thead><tr><th scope="col">Place</th><th scope="col">What you may find</th></tr></thead><tbody>
<tr><td>The mosque or Islamic centre</td><td>A children’s class on weekdays, and sometimes a circle for women or for men</td></tr>
<tr><td>A weekend Islamic school</td><td>Quran, Arabic and stories of the Prophets in one morning. Ask before the school year begins, because places go early</td></tr>
<tr><td>A full-time Islamic school</td><td>In some towns an evening class that takes children from other schools</td></tr>
<tr><td>The Islamic society of a university</td><td>Circles for students, sometimes open to other adults</td></tr>
<tr><td>Other parents</td><td>The name of a teacher who comes to the house</td></tr>
</tbody></table>
<h2>Seven questions for the first visit</h2>
<ol>
<li>How many children are in a group, and does every child read aloud each time?</li>
<li>Which book do beginners use, and what comes after it?</li>
<li>Who teaches, and with whom did that person study?</li>
<li>Which checks have the adults here had?</li>
<li>Whom do I speak to if something worries me?</li>
<li>May I sit in?</li>
<li>What does it cost, and what happens when we miss a week?</li>
</ol>
<p>For reading, the first question matters most. In a class of twenty that lasts an hour, nobody can read for more than three minutes.</p>
<h2>Is the class safe for children?</h2>
<p>A good class likes this question. The British government has written <a href="https://www.gov.uk/government/publications/guidance-for-parents-and-carers-on-safeguarding-children-in-out-of-school-settings/using-after-school-clubs-tuition-and-community-activities">a guide for parents</a> about clubs, tutors and weekend schools in England, and religious ones are included. What it tells parents to expect makes sense in any country:</p>
<ul>
<li>one named person who is responsible for child protection</li>
<li>a written policy that you may read</li>
<li>checks on the people who work there</li>
<li>somebody who knows first aid</li>
<li>a clear way to complain</li>
</ul>
<p>Be careful where nobody can tell you who is responsible, where strangers walk in and out, or where an adult is alone with a child and you have not agreed to it. In Australia the law asks many people who work with children, in religious services too, for <a href="https://aifs.gov.au/resources/resource-sheets/pre-employment-and-volunteer-screening-checks">a check</a>, and each state has its own. What the checks are called in other countries is in our article on <a href="/blog/online-quran-teacher-qualifications-child-safety-checks">teachers and child safety</a>.</p>
<h2>Near you or online?</h2>
<table><thead><tr><th scope="col">Where you are</th><th scope="col">What we would do</th></tr></thead><tbody>
<tr><td>There is a class within twenty minutes, and your child likes it</td><td>Go there</td></tr>
<tr><td>There is one, but your child hardly gets to read</td><td>Keep it for the company, and add one-to-one lessons for the reading</td></tr>
<tr><td>There is nothing for adults, or nothing for women at an hour you can manage</td><td>Learn online with a teacher of your own</td></tr>
<tr><td>The next mosque is an hour away</td><td>Learn online in the week and go to the mosque when you can</td></tr>
</tbody></table>
<p>What each of them does better is compared in <a href="/blog/online-quran-classes-or-mosque-classes">online Quran classes or mosque classes</a>.</p>
<h2>If you searched for your city and found us</h2>
<p>Some of our pages carry the name of a city, such as <a href="/locations/united-states/new-york">New York</a>, <a href="/locations/united-states/chicago">Chicago</a>, <a href="/locations/australia/sydney">Sydney</a> or <a href="/locations/australia/adelaide">Adelaide</a>. They show lesson hours on your own clock and what the fees look like there. There is no building behind them. The teacher comes to you on the screen, for half an hour, and nobody else is in the lesson.</p>
<h2>Questions about finding a Quran class nearby</h2>
<h3>Are there free Quran classes near me?</h3><p>Often. Many mosques teach children for nothing or for a small contribution, because donations carry the class. Ask whether books are included. With us the first three days are free, on every plan except the Weekend plan. After that there is <a href="/pricing">a monthly fee</a>.</p>
<h3>Where can adults learn the Quran nearby?</h3><p>Ask your mosque for a circle, often called a halaqa. There are fewer places for adults than for children. If none fits, <a href="/learn/quran-for-adults">online Quran classes for adults</a> are one-to-one and start with the letters if you need them.</p>
<h3>How do I find a female Quran teacher near me?</h3><p>The women who run the sisters’ circle at the mosque usually know who teaches in your town. If you would rather learn at home, this is <a href="/learn/female-quran-teacher">how to ask for a female teacher online</a>.</p>
<h3>Does Online Quran College have classes near me?</h3><p>No. We have no branches in any country. Every lesson is a live video call with one teacher and one learner.</p>$h$,
  '/images/plates/visit-questions-v1-1200.webp', 'A handwritten list for visiting a Quran class: how many children in a group, does every child read aloud, who teaches and may I sit in',
  'Where you live', array['Children', 'Adults'], 'Online Quran College', 4, 'published',
  'Quran Classes Near Me: How to Find and Check One',
  'Where to look for Quran classes near you, seven questions for the first visit, how to tell that a class is safe for children, and what to do if there is none.',
  'quran classes near me', now() - interval '1 minutes'
where not exists (select 1 from public.blog_posts where slug = 'quran-classes-near-me');

update public.pages set title = 'Online Quran classes for adults',
  seo_title = 'Online Quran Classes for Adults: Start at Any Level',
  seo_description = 'One-to-one online Quran classes for adults. Start with the letters or come back after years away, at an hour that fits your work, and try it for 3 days free.',
  excerpt = 'Live lessons with a teacher of your own, whether you are starting with the alphabet or coming back after years away. Half an hour at a time, at an hour that fits around work and family.'
where slug = 'learning-quran-for-adults' and locale = 'en' and title = 'Quran Learning for Adult Beginners';
update public.pages set title = 'Online Quran classes for kids'
where slug = 'learning-quran-for-kids' and locale = 'en' and title = 'Online Quran Learning for Kids';
update public.pages set title = 'Quran classes for reverts and new Muslims'
where slug = 'learning-quran-for-reverts' and locale = 'en' and title = 'Learning the Quran as a New Muslim';
update public.pages set title = 'Online Quran classes with a female teacher'
where slug = 'learning-female-quran-teacher' and locale = 'en' and title = 'Online Quran Classes with a Female Teacher';
update public.pages set title = 'Online Islamic studies for kids'
where slug = 'learning-islamic-studies-for-kids' and locale = 'en' and title = 'Islamic Learning for Children';

do $m$
declare edit record;
begin
  for edit in select * from (values
    ('learning-quran-for-adults',
     $l$<h2>Nobody else is listening</h2>$l$,
     $l$<h2>What half an hour looks like</h2>
<p>You read the lines from last time, and the teacher stops you where something is off. You say it again until it is right. Then come a few new lines: the teacher reads them first, and you read them after. In the last minutes you agree on one thing to practise. There is no test, and if you need the same line three weeks running, you read it three weeks running.</p>
<h2>Nobody else is listening</h2>$l$),
    ('learning-quran-for-adults',
     $l$<p>Ten or fifteen minutes on most days is easier to keep up than an hour on Sunday. Decide when it will happen: on the train, in a lunch break, after the children are asleep. Read what the teacher set, and mark the words you are unsure of instead of guessing. If the homework does not fit your week, say so and agree something smaller.</p>$l$,
     $l$<p>Two lessons a week are enough to move forward. They can be before work, in a lunch break or late in the evening; <a href="/blog/online-quran-classes-for-adults-with-flexible-timings">unusual hours</a> have an article of their own.</p>
<p>Ten or fifteen minutes on most days is easier to keep up than an hour on Sunday. Decide when it will happen: on the train, in a lunch break, after the children are asleep. Read what the teacher set, and mark the words you are unsure of instead of guessing. If the homework does not fit your week, say so and agree something smaller.</p>$l$),
    ('learning-quran-for-adults',
     $l$<h2>Before you enrol</h2>$l$,
     $l$<h2>How long does it take?</h2>
<p>It depends more on how often you read aloud than on your age. With two or three lessons a week, most people who begin with the letters need <a href="/blog/how-long-to-learn-noorani-qaida">between four months and a year for Noorani Qaida</a>, and adults who practise on most days are at the quick end. We don’t promise a date.</p>
<h2>Quran classes for adults, country by country</h2>
<p>The lessons are the same everywhere. The hours, the holidays and the fees are not:</p>
<ul>
<li><a href="/blog/online-quran-classes-for-adults-usa">Adults in the USA</a>: starting later in life</li>
<li><a href="/blog/online-quran-classes-for-adults-canada">Adults in Canada</a>: beginners, returners and new Muslims</li>
<li><a href="/blog/online-quran-classes-for-beginners-uk">Beginners in the UK</a>: your first month</li>
<li><a href="/blog/online-quran-classes-for-adults-australia">Adults in Australia</a>: work, shifts and daylight saving</li>
<li><a href="/blog/online-tajweed-classes-adults-uae">Tajweed for adults in the UAE</a>: how to start</li>
</ul>
<h2>Before you enrol</h2>$l$),
    ('learning-quran-for-adults',
     $l$<p>Settle four things: the language your teacher explains in, the hour on your own clock, the monthly fee, and what happens when you have to move a class. Your teacher may live in another country, but the lesson is always booked in your local time. The planners for the <a href="/locations/united-kingdom">UK</a>, the <a href="/locations/united-states">USA</a> and <a href="/locations/australia">Australia</a> allow for the clock changes.</p>$l$,
     $l$<p>Women can ask for <a href="/learn/female-quran-teacher">a female teacher</a>. If you have become Muslim recently, the <a href="/learn/quran-for-reverts">guide for new Muslims</a> was written for you.</p>
<p>Settle four things: the language your teacher explains in, the hour on your own clock, the monthly fee, and what happens when you have to move a class. Your teacher may live in another country, but the lesson is always booked in your local time. The planners for the <a href="/locations/united-kingdom">UK</a>, the <a href="/locations/united-states">USA</a> and <a href="/locations/australia">Australia</a> allow for the clock changes.</p>$l$),
    ('learning-quran-for-adults',
     $l$<h2>Practising around work and family</h2>$l$,
     $l$<h2>Fitting it around work and family</h2>$l$),
    ('learning-quran-for-kids',
     $l$<h2>Before the first lesson</h2>$l$,
     $l$<h2>What happens in a lesson?</h2>
<p>Half an hour, one teacher, one child. They look at the same page on the screen. The teacher says a letter or reads a line, your child says it back, and a mistake is put right at once. Nobody waits for a turn. <a href="/blog/online-quran-classes-for-children-with-personalised-one-to-one-learning">One lesson from start to finish</a> is described in an article of its own.</p>
<p>Two lessons a week are a good start for most children. Three or four make sense when your child asks for more, or when the letters are forgotten from one lesson to the next.</p>
<h2>Before the first lesson</h2>$l$),
    ('learning-quran-for-kids',
     $l$<h2>Practice at home</h2>$l$,
     $l$<h2>Keeping the lesson safe</h2>
<p>Leave the door open and stay where you can hear. Messages from the teacher go to you and not to your child. <a href="/blog/online-quran-teacher-qualifications-child-safety-checks">What to ask about a teacher</a> has the rules to agree on beforehand, and the checks that exist in your country.</p>
<h2>Practice at home</h2>$l$),
    ('learning-quran-for-kids',
     $l$<h2>Choosing the hour</h2>$l$,
     $l$<h2>Quran classes for kids, country by country</h2>
<p>School days, holidays and clock changes differ, so there is an article for each country:</p>
<ul>
<li><a href="/blog/online-quran-classes-for-kids-usa">Kids in the USA</a>: a guide for parents</li>
<li><a href="/blog/online-quran-classes-for-kids-uk">Kids in the UK</a>: school, half-terms and clock changes</li>
<li><a href="/blog/online-quran-classes-for-kids-canada">Kids in Canada</a>: school terms, time zones and winter routines</li>
<li><a href="/blog/best-online-quran-classes-for-kids-in-australia">Kids in Australia</a>: how to compare classes</li>
<li><a href="/blog/online-quran-classes-kids-uae-school-routine">Kids in the UAE</a>: a school-week plan</li>
</ul>
<h2>Choosing the hour</h2>$l$),
    ('editorial-standards',
     $l$starting Noorani Qaida or planning Hifz revision.$l$,
     $l$starting <a href="/blog/noorani-qaida-lessons">Noorani Qaida</a> or planning <a href="/blog/sabaq-sabqi-manzil-explained">Hifz revision</a>.$l$)
  ) as t(slug, old, new)
  loop
    update public.pages set body_html = replace(body_html, edit.old, edit.new)
    where slug = edit.slug and locale = 'en' and position(edit.old in body_html) > 0 and position(edit.new in body_html) = 0;
  end loop;
end $m$;

do $m$
declare edit record;
begin
  for edit in select * from (values
    ('best-online-quran-classes-for-adults-in-australia',
     $l$<p>The best online Quran classes for adults in Australia$l$,
     $l$<p>The best <a href="/learn/quran-for-adults">online Quran classes for adults</a> in Australia$l$),
    ('online-quran-classes-for-adults-canada',
     $l$Online Quran classes for adults take care of the first two.$l$,
     $l$<a href="/learn/quran-for-adults">Online Quran classes for adults</a> take care of the first two.$l$),
    ('online-quran-classes-for-adults-usa',
     $l$Online Quran classes for adults start right there.$l$,
     $l$<a href="/learn/quran-for-adults">Online Quran classes for adults</a> start right there.$l$),
    ('private-online-quran-lessons-for-adults',
     $l$<p>Private online Quran lessons for adults cost more$l$,
     $l$<p>Private <a href="/learn/quran-for-adults">online Quran lessons for adults</a> cost more$l$),
    ('online-quran-classes-for-adults-australia',
     $l$<p>No, we teach online only. The <a href="/locations/australia">Australia page</a>$l$,
     $l$<p>No, we teach online only. How a lesson for adults goes is in our guide to <a href="/learn/quran-for-adults">Quran classes for adults</a>. The <a href="/locations/australia">Australia page</a>$l$),
    ('online-quran-classes-adults-reverts-usa',
     $l$Here is one that works for adults who take online Quran classes twice a week next to a job.$l$,
     $l$Here is one that works for <a href="/learn/quran-for-adults">adults who take online Quran classes</a> twice a week next to a job.$l$),
    ('one-to-one-quran-classes-for-busy-working-adults',
     $l$Not sure what to learn first? Pick one of$l$,
     $l$Where adults start and how a lesson goes is in <a href="/learn/quran-for-adults">online Quran classes for adults</a>. Not sure what to learn first? Pick one of$l$),
    ('online-quran-reading-lessons-for-adults-choosing-a-teacher',
     $l$The course for adults who know the letters is$l$,
     $l$What we offer grown-ups is on one page, <a href="/learn/quran-for-adults">Quran classes for adults</a>. The course for adults who know the letters is$l$),
    ('private-quran-tutor-or-online-quran-academy-for-adult-learners',
     $l$A tutor can give you half an hour, and with us you have a$l$,
     $l$A tutor can give you half an hour. With us, <a href="/learn/quran-for-adults">classes for adults</a> begin with a$l$),
    ('noorani-qaida-for-adults-online',
     $l$<p>The course page for <a href="/courses/noorani-qaida">Noorani Qaida</a> has the details.$l$,
     $l$<p>The course page for <a href="/courses/noorani-qaida">Noorani Qaida</a> has the details, and the guide to <a href="/learn/quran-for-adults">Quran classes for adults</a> shows what comes after it.$l$),
    ('returning-to-quran-study-adults',
     $l$<p>When you are back in the habit, go on with$l$,
     $l$<p>If you would rather come back with a teacher, see how <a href="/learn/quran-for-adults">Quran lessons for adults</a> work. When you are back in the habit, go on with$l$),
    ('how-to-choose-an-online-quran-teacher-as-an-adult-learner',
     $l$<p>If you already have a teacher and wonder whether the lessons are any good,$l$,
     $l$<p>How lessons for grown-ups are organised is in our guide to <a href="/learn/quran-for-adults">online Quran classes for adults</a>. If you already have a teacher and wonder whether the lessons are any good,$l$),
    ('online-quran-classes-for-beginners-uk',
     $l$<p>Online Quran classes for beginners start with the alphabet, one teacher and one learner.$l$,
     $l$<p><a href="/learn/quran-for-adults">Online Quran classes for beginners</a> start with the alphabet, one teacher and one learner.$l$),
    ('online-quran-learning-for-adults-who-cannot-read-arabic',
     $l$and there is an article on <a href="/blog/noorani-qaida-for-adults-online">the Qaida for adults</a>.$l$,
     $l$and there is an article on <a href="/blog/noorani-qaida-for-adults-online">the Qaida for adults</a>. What comes later is in the guide to <a href="/learn/quran-for-adults">online Quran classes for adults</a>.$l$),
    ('best-online-quran-classes-for-kids-in-australia',
     $l$<p>Nobody ranks online Quran classes for kids in Australia,$l$,
     $l$<p>Nobody ranks <a href="/learn/quran-for-kids">online Quran classes for kids</a> in Australia,$l$),
    ('online-quran-classes-for-kids-usa',
     $l$<p>In online Quran classes for kids, one teacher$l$,
     $l$<p>In <a href="/learn/quran-for-kids">online Quran classes for kids</a>, one teacher$l$),
    ('online-quran-classes-for-kids-uk',
     $l$Online Quran classes for kids are made for the gap that is left:$l$,
     $l$<a href="/learn/quran-for-kids">Online Quran classes for kids</a> are made for the gap that is left:$l$),
    ('online-quran-classes-for-kids-canada',
     $l$It is the best week of the year for online Quran classes.$l$,
     $l$It is the best week of the year for <a href="/learn/quran-for-kids">online Quran classes</a>.$l$),
    ('choose-online-quran-classes-kids',
     $l$<p>Choosing Quran classes for a child is easier$l$,
     $l$<p>Choosing <a href="/learn/quran-for-kids">Quran classes for a child</a> is easier$l$),
    ('online-quran-classes-for-children-with-personalised-one-to-one-learning',
     $l$<h2>See for yourself</h2>
<p>$l$,
     $l$<h2>See for yourself</h2>
<p>When children can start, what to prepare and how to tell that it is working is in our guide to <a href="/learn/quran-for-kids">online Quran classes for kids</a>. $l$),
    ('what-age-start-online-quran-classes',
     $l$<p>When your child is ready, our$l$,
     $l$<p>The rest of what parents ask is answered in <a href="/learn/quran-for-kids">online Quran classes for kids</a>. When your child is ready, our$l$),
    ('online-quran-learning-for-school-age-children-in-australia',
     $l$<p>Online Quran classes for school-age children are easiest$l$,
     $l$<p><a href="/learn/quran-for-kids">Online Quran classes for school-age children</a> are easiest$l$),
    ('how-to-choose-online-quran-class-timings-for-your-children',
     $l$<p>The best time for online Quran classes is when your child$l$,
     $l$<p>The best time for <a href="/learn/quran-for-kids">online Quran classes</a> is when your child$l$),
    ('online-quran-classes-or-mosque-classes',
     $l$or there is no mosque within reach, online Quran classes fill the gap.$l$,
     $l$or there is no mosque within reach, <a href="/learn/quran-for-kids">online Quran classes</a> fill the gap.$l$),
    ('online-quran-classes-or-mosque-classes',
     $l$If the class near you is noisy and a little chaotic,$l$,
     $l$If the class near you (<a href="/blog/quran-classes-near-me">how to find one</a>) is noisy and a little chaotic,$l$),
    ('private-quran-tutor-or-online-quran-academy-for-adult-learners',
     $l$<p>Take a private tutor if you know somebody good, you live near them and you don’t mind arranging everything yourself.$l$,
     $l$<p>Take a private tutor if you know somebody good, you live near them and you don’t mind arranging everything yourself. If you know nobody yet, here is <a href="/blog/quran-classes-near-me">how to find a Quran class or teacher near you</a>.$l$),
    ('online-quran-teacher-qualifications-child-safety-checks',
     $l$<p>Our <a href="/teachers">teacher profiles</a> list$l$,
     $l$<p>If you are looking at a class in your town, take the <a href="/blog/quran-classes-near-me">seven questions for a first visit</a> with you. Our <a href="/teachers">teacher profiles</a> list$l$),
    ('arabic-for-quran-readers',
     $l$If you go on to the three hundred most frequent written forms, you recognise about half of all the words on a page.$l$,
     $l$If you go on to the three hundred most frequent written forms, you recognise about half of all the words on a page. The nouns and verbs that come most often are in <a href="/blog/most-common-words-in-the-quran">a list of forty words</a>.$l$),
    ('quranic-arabic-roadmap-first-year',
     $l$and it starts with what is already in your head: the surahs you recite.$l$,
     $l$and it starts with what is already in your head: the surahs you recite. If you want to learn words first, begin with <a href="/blog/most-common-words-in-the-quran">the forty most useful ones</a>.$l$),
    ('learn-quranic-arabic-online-beginners-guide',
     $l$says more, and lists the words you will meet most often.</p>$l$,
     $l$says more, and here are <a href="/blog/most-common-words-in-the-quran">the most common words of the Quran, counted</a>.</p>$l$),
    ('how-many-surahs-in-the-quran',
     $l$<h3>What is the longest surah?</h3>$l$,
     $l$<h3>How many words are in the Quran?</h3><p>77,428, by our count of the words as they are separated in print. The reciters of Basra counted by hand some 1,300 years ago and came to 77,439. <a href="/blog/most-common-words-in-the-quran">The most common words</a> have a page of their own.</p>
<h3>What is the longest surah?</h3>$l$),
    ('online-quran-classes-for-women-and-girls',
     $l$“ladies’ Quran classes near me”$l$,
     $l$“<a href="/blog/quran-classes-near-me">ladies’ Quran classes near me</a>”$l$)
  ) as t(slug, old, new)
  loop
    update public.blog_posts set body_html = replace(body_html, edit.old, edit.new)
    where slug = edit.slug and locale = 'en' and position(edit.old in body_html) > 0 and position(edit.new in body_html) = 0;
  end loop;
end $m$;

update public.blog_posts set seo_title = 'How Many Surahs in the Quran? Verses, Words & Longest'
where slug = 'how-many-surahs-in-the-quran' and locale = 'en' and seo_title = 'How Many Surahs in the Quran? Verses, Longest, Shortest';

update public.courses set seo_title = 'Online Quran Reading & Recitation Course with Tajweed',
  seo_description = 'Read and recite the Quran with a teacher who hears every letter. Live one-to-one Nazara classes with Tajweed for children and adults, with a 3-day free trial.',
  description_html = replace(description_html, $l$<h3>Do I need to finish Noorani Qaida before starting Nazara?</h3>$l$, $l$<h3>Is this a Quran recitation course?</h3>
<p>Yes. Reciting means reading the Quran aloud with its rules, and that is what you do in every lesson, with a teacher who hears each letter. If you can recite short surahs from memory but not from the page, say so in the trial, because then you begin with the letters.</p>
<h3>Do I need to finish Noorani Qaida before starting Nazara?</h3>$l$)
where slug = 'quran-nazara' and seo_title = 'Online Quran Reading with Tajweed | Nazara Classes' and position('Is this a Quran recitation course?' in description_html) = 0;
