-- 30 Dec 2026 (owner, 29 December, written in chat: carry out the master plan for search and AI answers end to end, with full authority).
-- Three guides to rules that the site only named: madd, the meem without a vowel, and ghunnah. The Tajweed names on the pages of the surahs lead to them.
-- Older articles get a link where a reader would want the new page or the page of a surah next.
-- Quran words are copied by surah, ayah and word number from the Hafs text (quran-json 3.1.2, KFGQPC), never typed. The counts are made from that
-- text with src/lib/tajweed.js. The lines of Tuhfat al-Atfal are copied from the files of the Open Islamicate Texts Initiative.
-- An article is added only if its address is free. An older text changes only while its known words still stand; earlier versions stay
-- in content_revisions.

insert into public.blog_posts (slug, locale, title, excerpt, body_html, cover_url, cover_alt, category, tags, author_name, reading_minutes, status, seo_title, seo_description, seo_focus_keyword, published_at)
select 'madd-rules', 'en', 'Madd rules in Tajweed: how long each long vowel lasts',
  'Two counts, four or five, or six: what decides the length of a long vowel, with an example from the Quran for every kind.',
  $h$<p><strong>Madd is the stretching of a long vowel. Alif, waw and ya last two counts on their own. A hamza after them makes it four or five counts, a doubled letter or a fixed sukoon makes it six, and at a stop you may choose two, four or six.</strong> So you always ask the same thing: what comes next?</p>
<h2>All the kinds of madd in one table</h2>
<table><thead><tr><th scope="col">Madd</th><th scope="col">Counts</th><th scope="col">Example</th></tr></thead><tbody>
<tr><td><strong>Natural</strong> (<em>asli</em>, <em>ṭabiʿi</em>): no hamza and no sukoon follows</td><td>2</td><td><span lang="ar" dir="rtl">قَالَ</span> (2:30)</td></tr>
<tr><td><strong>Joined</strong> (<em>muttasil</em>): a hamza follows in the same word</td><td>4 or 5</td><td><span lang="ar" dir="rtl">جَآءَ</span> (110:1)</td></tr>
<tr><td><strong>Separate</strong> (<em>munfasil</em>): the next word begins with a hamza</td><td>4 or 5</td><td><span lang="ar" dir="rtl">فِيٓ أَحْسَنِ</span> (95:4)</td></tr>
<tr><td><strong>Necessary</strong> (<em>lazim</em>): a doubled letter or a fixed sukoon follows</td><td>6</td><td><span lang="ar" dir="rtl">ٱلضَّآلِّينَ</span> (1:7)</td></tr>
<tr><td><strong>For a stop</strong> (<em>ʿarid</em>): you stop on the letter after it</td><td>2, 4 or 6</td><td><span lang="ar" dir="rtl">ٱلْعَٰلَمِينَ</span> (1:2)</td></tr>
<tr><td><strong>Soft</strong> (<em>leen</em>): <em>ay</em> or <em>aw</em>, and you stop on the letter after it</td><td>2, 4 or 6</td><td><span lang="ar" dir="rtl">قُرَيْشٍ</span> (106:1)</td></tr>
<tr><td><strong>Exchange</strong> (<em>badal</em>): a hamza stands before the long vowel</td><td>2</td><td><span lang="ar" dir="rtl">ءَادَمَ</span> (2:31)</td></tr>
<tr><td><strong>In place of tanween</strong> (<em>ʿiwad</em>): you stop on a double fathah</td><td>2</td><td><span lang="ar" dir="rtl">أَفْوَاجًا</span> (110:2)</td></tr>
<tr><td><strong>Joining</strong> (<em>ṣilah</em>): “his” or “him” between two vowels</td><td>2</td><td><span lang="ar" dir="rtl">مَالُهُۥ وَمَا</span> (111:2)</td></tr>
</tbody></table>
<h2>The natural madd: two counts</h2>
<p>A long vowel is an alif after a fathah as in <span lang="ar" dir="rtl">قَالَ</span> (2:30), a waw after a dammah as in <span lang="ar" dir="rtl">يَقُولُ</span> (2:8), or a ya after a kasrah as in <span lang="ar" dir="rtl">قِيلَ</span> (2:11). The alif, waw or ya has no vowel of its own. One word has all three: <span lang="ar" dir="rtl">أُوذِينَا</span> (7:129), read <em>ūdhīnā</em>. The small signs count as well. The upright alif in <span lang="ar" dir="rtl">مَٰلِكِ</span> (1:4) is as long as a written one.</p>
<p>How long is a count? About <a href="https://schools.macnet.ca/alotrojah/wp-content/uploads/sites/10/2019/10/11-Madd-L2A-E.pdf">the time it takes to open one finger</a> of a closed hand. The speed is up to you, but keep it the same from the first ayah to the last. Get this madd steady before the others: four and six only mean something when two is always two.</p>
<h2>A hamza follows: muttasil and munfasil</h2>
<p>Look where the hamza stands.</p>
<ul>
<li><strong>In the same word: madd muttasil.</strong> <span lang="ar" dir="rtl">وَٱلسَّمَآءِ</span> (85:1), <span lang="ar" dir="rtl">أُوْلَـٰٓئِكَ</span> (98:7), <span lang="ar" dir="rtl">ٱلْمَلَـٰٓئِكَةُ</span> (97:4). <a href="https://schools.macnet.ca/alotrojah/wp-content/uploads/sites/10/2019/10/11-Madd-L2A-E.pdf">Every reading of the Quran</a> holds it for longer than two counts.</li>
<li><strong>At the beginning of the next word: madd munfasil.</strong> <span lang="ar" dir="rtl">مَآ أَعْبُدُ</span> (109:3), <span lang="ar" dir="rtl">إِنَّآ أَعْطَيْنَٰكَ</span> (108:1), <span lang="ar" dir="rtl">إِنَّآ أَنزَلْنَٰهُ</span> (97:1). If you stop after the first word you never reach the hamza, and the vowel goes back to two.</li>
</ul>
<p>In the reading of Hafs by the way of ash-Shatibiyyah, which most learners are taught, <a href="https://usul.ai/t/al-wajeez-fi-ilm-al-tajweed/29">both are four or five counts</a>. Choose one length and give it to both. When the hamza ends the word and you stop on it, six is allowed too.</p>
<p>We counted them in <a href="https://quranenc.com/en/home">the Hafs text</a>: 3,216 separate ones and 1,953 joined ones. Two words hide what they are. <span lang="ar" dir="rtl">يَـٰٓأَيُّهَا</span> (109:1) is <em>yā</em> and <em>ayyuhā</em> written as one, so it is munfasil. <span lang="ar" dir="rtl">هَـٰٓؤُلَآءِ</span> (83:32) has one of each.</p>
<h2>Madd lazim: six counts, always</h2>
<p>A doubled letter, or a letter whose sukoon never goes away, follows the long vowel in the same word. Then the vowel gets six counts, whether you stop or read on. It is rare: 104 places in words, and 44 in the letters that open surahs. Juz Amma has five.</p>
<table><thead><tr><th scope="col">Word</th><th scope="col">Read</th><th scope="col">The doubled letter</th></tr></thead><tbody>
<tr><td><span lang="ar" dir="rtl">ٱلضَّآلِّينَ</span> (1:7)</td><td><em>aḍ-ḍāllīn</em></td><td>lam</td></tr>
<tr><td><span lang="ar" dir="rtl">ٱلْحَآقَّةُ</span> (69:1)</td><td><em>al-ḥāqqah</em></td><td>qaf</td></tr>
<tr><td><span lang="ar" dir="rtl">ٱلطَّآمَّةُ</span> (79:34)</td><td><em>aṭ-ṭāmmah</em></td><td>meem</td></tr>
<tr><td><span lang="ar" dir="rtl">ٱلصَّآخَّةُ</span> (80:33)</td><td><em>aṣ-ṣākhkhah</em></td><td>kha</td></tr>
<tr><td><span lang="ar" dir="rtl">لَضَآلُّونَ</span> (83:32)</td><td><em>la-ḍāllūn</em></td><td>lam</td></tr>
<tr><td><span lang="ar" dir="rtl">تَحَـٰٓضُّونَ</span> (89:18)</td><td><em>taḥāḍḍūna</em></td><td>ḍad</td></tr>
<tr><td><span lang="ar" dir="rtl">ضَآلًّا</span> (93:7)</td><td><em>ḍāllan</em></td><td>lam</td></tr>
</tbody></table>
<p>One word has the fixed sukoon without a doubled letter: <span lang="ar" dir="rtl">ءَآلْـَٰٔنَ</span> (10:51). It comes back in 10:91.</p>
<h3>The letters that open a surah</h3>
<p>You read each of them by its name. Eight get six counts: <span lang="ar" dir="rtl">ن ق ص ع س ل ك م</span>. Five get two: <span lang="ar" dir="rtl">ح ي ط ه ر</span>. Alif has nothing to stretch. So <span lang="ar" dir="rtl">الٓمٓ</span> (2:1) is <em>alif</em>, then <em>lām</em> with six counts and <em>mīm</em> with six. For ʿayn, four is allowed as well. <a href="https://github.com/OpenITI/1225AH/blob/master/data/1208SulaymanJamzuriAffandi/1208SulaymanJamzuriAffandi.TuhfatAtfal/1208SulaymanJamzuriAffandi.TuhfatAtfal.Shamela0009632-ara1">Al-Jamzuri</a>, who put all this into a poem for beginners in 1784, prefers six:</p>
<p><span lang="ar" dir="rtl">يجمعها حروف كم عسل نقص … وعين ذو وجهين والطول أخص</span></p>
<p>The letters of <em>kam ʿasal naqaṣ</em> hold them together, and ʿayn has two ways, of which the long one suits it best.</p>
<h2>At a stop: two, four or six</h2>
<p>When you stop, the last letter loses its vowel. If a long vowel stands before it, you may hold that vowel for <a href="https://schools.macnet.ca/alotrojah/wp-content/uploads/sites/10/2019/10/11-Madd-L2A-E.pdf">two, four or six counts</a>. Books call it <em>ʿarid</em>, temporary, because the sukoon is there only while you stop. Nearly three in four ayahs of the Quran end this way, and in Al-Fatihah all seven do. Read on into the next ayah and the vowel has two counts again.</p>
<p>The soft sounds <em>ay</em> and <em>aw</em> do the same, but only at a stop. Quraysh is the one surah in which every ayah ends on them: <span lang="ar" dir="rtl">قُرَيْشٍ</span>, <span lang="ar" dir="rtl">وَٱلصَّيْفِ</span>, <span lang="ar" dir="rtl">ٱلْبَيْتِ</span>, <span lang="ar" dir="rtl">خَوْفِۭ</span>.</p>
<p>Choose one length for your stops and keep it through the recitation. Two counts are fully correct, and they are the easiest for a beginner.</p>
<h2>Three that stay at two counts</h2>
<ul>
<li><strong>Badal.</strong> The hamza stands before the long vowel and not after it: <span lang="ar" dir="rtl">ءَادَمَ</span> (2:31).</li>
<li><strong>ʿIwad.</strong> You stop on a double fathah and say a long <em>ā</em> in place of the <em>n</em>: <span lang="ar" dir="rtl">أَفْوَاجًا</span> (110:2) ends in <em>afwājā</em>. The round ta is an exception, because you stop on it as an <em>h</em>.</li>
<li><strong>Ṣilah.</strong> The <em>hu</em> or <em>hi</em> for “his” and “him” is long between two vowels, and the print shows it with a small waw or ya: <span lang="ar" dir="rtl">مَالُهُۥ وَمَا</span> (111:2). When a hamza follows, hold it like the separate madd: <span lang="ar" dir="rtl">مَالَهُۥٓ أَخْلَدَهُۥ</span> (104:3).</li>
</ul>
<h2>When two reasons meet</h2>
<p>The stronger one decides. <a href="https://schools.macnet.ca/alotrojah/wp-content/uploads/sites/10/2019/10/11-Madd-L2A-E.pdf">From the strongest</a> they are lazim, muttasil, the stop, munfasil and badal. In <span lang="ar" dir="rtl">ءَآمِّينَ</span> (5:2) a hamza stands before the vowel and a doubled letter after it, so it gets six counts.</p>
<h2>Common mistakes</h2>
<ul>
<li><strong>Changing lengths.</strong> The same madd gets four counts in one line and two in the next.</li>
<li><strong>Stretching a short vowel.</strong> However slowly you read, the first <em>a</em> of <em>al-ḥamdu</em> has one count.</li>
<li><strong>Losing the doubled letter.</strong> After the six counts of <span lang="ar" dir="rtl">ٱلضَّآلِّينَ</span> the lam still has to be double.</li>
<li><strong>A voice that shakes or climbs.</strong> Hold the vowel level to the end.</li>
</ul>
<h2>Four short surahs to practise with</h2>
<ol>
<li><strong><a href="/surahs/al-fatiha">Al-Fatihah</a>:</strong> six counts in the last word, and the same length at all seven stops.</li>
<li><strong><a href="/surahs/al-kafirun">Al-Kafirun</a>:</strong> seven separate madds in six ayahs.</li>
<li><strong><a href="/surahs/an-nasr">An-Nasr</a>:</strong> one joined madd, and two ayahs that end in a long <em>ā</em>.</li>
<li><strong><a href="/surahs/quraysh">Quraysh</a>:</strong> a soft ending in every ayah.</li>
</ol>
<p>Each of these pages names the long vowels under the ayah and counts them, so you can check yourself.</p>
<p>Your own ear is a poor judge of four counts, because the vowel you have just held always seems long. In live one-to-one <a href="/courses/tajweed">Tajweed lessons</a> a teacher counts with you. <a href="/free-trial">Request a 3-day free trial</a>; the Weekend plan is excluded and no card is needed. If you still stop to think at long vowels, begin with <a href="/courses/noorani-qaida">Noorani Qaida</a>.</p>
<h2>Questions about madd</h2>
<h3>What does madd mean in Tajweed?</h3><p>Madd means extending. In Tajweed it is holding a long vowel, alif, waw or ya, for a set number of counts.</p>
<h3>How many kinds of madd are there?</h3><p>Two groups: the natural madd of two counts, and the madds that have a cause. The cause is always a hamza or a sukoon. Books split the second group into more or fewer names, so lists differ in length and still teach the same.</p>
<h3>What is the difference between madd muttasil and madd munfasil?</h3><p>The place of the hamza. In muttasil it stands in the same word as the long vowel, in munfasil it begins the next word. Both are four or five counts in the reading most people learn.</p>
<h3>Can madd munfasil be two counts?</h3><p>Yes, in another way of transmitting Hafs, called Tayyibat an-Nashr. It has other rules of its own, so a learner should not mix the two. Ask your teacher which way you are learning.</p>
<h3>Which letters are the madd letters?</h3><p>Alif, waw and ya, when they have no vowel and the letter before them has the vowel that fits: fathah before alif, dammah before waw, kasrah before ya.</p>$h$,
  '/images/plates/chart-madd-v1-1200.webp', 'Chart of how long a long vowel lasts: two counts on its own, four or five before a hamza, six before a doubled letter, and two, four or six at a stop',
  'Tajweed', array['Tajweed'], 'Online Quran College', 6, 'published',
  'Madd Rules in Tajweed: Types, Counts, Examples, Quiz',
  'Madd means stretching a long vowel for two, four, five or six counts. Every kind with an example from the Quran, how to tell them apart, and a short quiz.',
  'madd rules in tajweed', now() - interval '0 minutes'
where not exists (select 1 from public.blog_posts where slug = 'madd-rules');

insert into public.blog_posts (slug, locale, title, excerpt, body_html, cover_url, cover_alt, category, tags, author_name, reading_minutes, status, seo_title, seo_description, seo_focus_keyword, published_at)
select 'meem-sakinah-rules', 'en', 'Meem sakinah: three rules, and an example for all 28 letters',
  'Hide it before ba, join it to another meem, say it clearly before the rest. Every letter with a place in the Quran, and a quiz.',
  $h$<p><strong>A meem without a vowel has three rules, and the next letter decides which one you use. Before ba you hide it in a hum. Before another meem you join the two. Before all other letters you say it clearly.</strong> The names of the rules end in <em>shafawi</em>, “of the lips”, because the lips make the meem.</p>
<h2>The three rules in one table</h2>
<table><thead><tr><th scope="col">Next letter</th><th scope="col">What you do</th><th scope="col">Example</th></tr></thead><tbody>
<tr><td><span lang="ar" dir="rtl">ب</span></td><td><strong>Ikhfa shafawi.</strong> Close the lips lightly and hum for two counts.</td><td><span lang="ar" dir="rtl">تَرْمِيهِم بِحِجَارَةٍ</span> (105:4)</td></tr>
<tr><td><span lang="ar" dir="rtl">م</span></td><td><strong>Idgham shafawi.</strong> Say one doubled meem with a hum of two counts.</td><td><span lang="ar" dir="rtl">أَطْعَمَهُم مِّن</span> (106:4)</td></tr>
<tr><td>The other 26</td><td><strong>Izhar shafawi.</strong> Close the lips, say the m and go on at once.</td><td><span lang="ar" dir="rtl">لَكُمْ دِينُكُمْ</span> (109:6)</td></tr>
</tbody></table>
<p>In the Quran the meem is hidden 496 times, joined 832 times and clear 6,154 times. We counted in <a href="https://quranenc.com/en/home">the Hafs text</a>, reading on from word to word within each ayah. So in more than four places out of five the rule is to leave the meem short.</p>
<p>Sulayman al-Jamzuri says it in one line of <a href="https://github.com/OpenITI/1225AH/blob/master/data/1208SulaymanJamzuriAffandi/1208SulaymanJamzuriAffandi.TuhfatAtfal/1208SulaymanJamzuriAffandi.TuhfatAtfal.Shamela0009632-ara1">Tuhfat al-Atfal</a>, his poem for beginners of 1784:</p>
<p><span lang="ar" dir="rtl">أحكامها ثلاثة لمن ضبط … إخفاء ادغام وإظهار فقط</span></p>
<p>It has three rules for the one who learns with care: hiding, joining and saying it clearly, and that is all.</p>
<h2>Ikhfa: a meem before ba</h2>
<p>Both letters are made with the lips. Bring them together without pressing, let the hum come through the nose for two counts, then open on the ba. Some teachers leave a hair’s breadth between the lips and others close them lightly. Follow the teacher who hears you.</p>
<p>Read these aloud: <span lang="ar" dir="rtl">يَعْلَم بِأَنَّ</span> (96:14), <span lang="ar" dir="rtl">كُنتُم بِهِۦ</span> (83:17), <span lang="ar" dir="rtl">فَبَشِّرْهُم بِعَذَابٍ</span> (84:24), <span lang="ar" dir="rtl">هُم بِٱلسَّاهِرَةِ</span> (79:14), <span lang="ar" dir="rtl">صَاحِبُكُم بِمَجْنُونٍ</span> (81:22). You may know the sound already. In <a href="/blog/iqlab-letter-and-examples">iqlab</a> a noon turns into an m before ba, and from there on the two are alike.</p>
<h2>Idgham: a meem before a meem</h2>
<p>The first meem goes into the second, and the print puts a shaddah on it: <span lang="ar" dir="rtl">رَبِّهِم مِّن</span> (97:4), <span lang="ar" dir="rtl">عَلَيْهِم مُّؤْصَدَةٌ</span> (104:8), <span lang="ar" dir="rtl">وَءَامَنَهُم مِّنْ</span> (106:4), <span lang="ar" dir="rtl">أَنَّهُم مَّبْعُوثُونَ</span> (83:4), <span lang="ar" dir="rtl">قُلُوبِهِم مَّا</span> (83:14). Hum for two counts, as on every <a href="/blog/ghunnah-letters-and-rules">doubled meem</a>. In books you also find the name <em>idgham mithlayn saghir</em>, the small joining of two equal letters.</p>
<p>These two rules never happen inside a word. In the whole Quran a meem at rest meets a ba or another meem only where one word ends and the next begins.</p>
<h2>Izhar: the other 26 letters</h2>
<p>Close the lips, say the meem and move on. No hum, no pause, no extra vowel. Here is a place for every letter, the most frequent first.</p>
<table><thead><tr><th scope="col">Letter</th><th scope="col">Example</th><th scope="col">Times</th></tr></thead><tbody>
<tr><td><span lang="ar" dir="rtl">و</span></td><td><span lang="ar" dir="rtl">عَلَيْهِمْ وَلَا</span> (1:7)</td><td>1,089</td></tr>
<tr><td><span lang="ar" dir="rtl">ء</span></td><td><span lang="ar" dir="rtl">فَلَهُمْ أَجْرٌ</span> (95:6)</td><td>931</td></tr>
<tr><td><span lang="ar" dir="rtl">ف</span></td><td><span lang="ar" dir="rtl">كَيْدَهُمْ فِي</span> (105:2)</td><td>625</td></tr>
<tr><td><span lang="ar" dir="rtl">ي</span></td><td><span lang="ar" dir="rtl">أَلَمْ يَجْعَلْ</span> (105:2)</td><td>523</td></tr>
<tr><td><span lang="ar" dir="rtl">ل</span></td><td><span lang="ar" dir="rtl">عَلَيْكُمْ لَحَٰفِظِينَ</span> (82:10)</td><td>476</td></tr>
<tr><td><span lang="ar" dir="rtl">ت</span></td><td><span lang="ar" dir="rtl">أَلَمْ تَرَ</span> (105:1)</td><td>424</td></tr>
<tr><td><span lang="ar" dir="rtl">ع</span></td><td><span lang="ar" dir="rtl">هُمْ عَن</span> (107:5)</td><td>352</td></tr>
<tr><td><span lang="ar" dir="rtl">ر</span></td><td><span lang="ar" dir="rtl">إِۦلَٰفِهِمْ رِحْلَةَ</span> (106:2)</td><td>318</td></tr>
<tr><td><span lang="ar" dir="rtl">ك</span></td><td><span lang="ar" dir="rtl">فَجَعَلَهُمْ كَعَصْفٍ</span> (105:5)</td><td>184</td></tr>
<tr><td><span lang="ar" dir="rtl">س</span></td><td><span lang="ar" dir="rtl">صَلَاتِهِمْ سَاهُونَ</span> (107:5)</td><td>184</td></tr>
<tr><td><span lang="ar" dir="rtl">ن</span></td><td><span lang="ar" dir="rtl">أَلَمْ نَشْرَحْ</span> (94:1)</td><td>160</td></tr>
<tr><td><span lang="ar" dir="rtl">ق</span></td><td><span lang="ar" dir="rtl">رَأَوْهُمْ قَالُوٓاْ</span> (83:32)</td><td>153</td></tr>
<tr><td><span lang="ar" dir="rtl">ج</span></td><td><span lang="ar" dir="rtl">رَبِّهِمْ جَنَّـٰتُ</span> (98:8)</td><td>94</td></tr>
<tr><td><span lang="ar" dir="rtl">ش</span></td><td><span lang="ar" dir="rtl">هُمْ شَرُّ</span> (98:6)</td><td>93</td></tr>
<tr><td><span lang="ar" dir="rtl">ح</span></td><td><span lang="ar" dir="rtl">عَلَيْهِمْ حَٰفِظِينَ</span> (83:33)</td><td>85</td></tr>
<tr><td><span lang="ar" dir="rtl">د</span></td><td><span lang="ar" dir="rtl">لَكُمْ دِينُكُمْ</span> (109:6)</td><td>76</td></tr>
<tr><td><span lang="ar" dir="rtl">ث</span></td><td><span lang="ar" dir="rtl">كَهْفِهِمْ ثَلَٰثَ</span> (18:25)</td><td>73</td></tr>
<tr><td><span lang="ar" dir="rtl">خ</span></td><td><span lang="ar" dir="rtl">هُمْ خَيْرُ</span> (98:7)</td><td>65</td></tr>
<tr><td><span lang="ar" dir="rtl">ه</span></td><td><span lang="ar" dir="rtl">وَزِدْنَٰهُمْ هُدًى</span> (18:13)</td><td>64</td></tr>
<tr><td><span lang="ar" dir="rtl">ص</span></td><td><span lang="ar" dir="rtl">كُنتُمْ صَٰدِقِينَ</span> (36:48)</td><td>52</td></tr>
<tr><td><span lang="ar" dir="rtl">ذ</span></td><td><span lang="ar" dir="rtl">كَهْفِهِمْ ذَاتَ</span> (18:17)</td><td>36</td></tr>
<tr><td><span lang="ar" dir="rtl">غ</span></td><td><span lang="ar" dir="rtl">عَلَيْهِمْ غَيْرِ</span> (1:7)</td><td>31</td></tr>
<tr><td><span lang="ar" dir="rtl">ط</span></td><td><span lang="ar" dir="rtl">عَلَيْهِمْ طَيْرًا</span> (105:3)</td><td>26</td></tr>
<tr><td><span lang="ar" dir="rtl">ظ</span></td><td><span lang="ar" dir="rtl">وَأَنتُمْ ظَٰلِمُونَ</span> (2:51)</td><td>18</td></tr>
<tr><td><span lang="ar" dir="rtl">ض</span></td><td><span lang="ar" dir="rtl">لَكُمْ ضَرًّا</span> (5:76)</td><td>16</td></tr>
<tr><td><span lang="ar" dir="rtl">ز</span></td><td><span lang="ar" dir="rtl">قُلُوبِهِمْ زَيْغٌ</span> (3:7)</td><td>6</td></tr>
</tbody></table>
<p>Eight of these letters, <span lang="ar" dir="rtl">ص ذ غ ف ق ج خ ظ</span>, <a href="https://schools.macnet.ca/alotrojah/wp-content/uploads/sites/10/2019/10/7-english.pdf">follow a meem at rest only from the next word</a>. The other eighteen also do so inside one, like the ta in <span lang="ar" dir="rtl">أَنْعَمْتَ</span> (1:7).</p>
<h3>Take care before waw and fa</h3>
<p>Waw is made with the lips as well, and fa with the lower lip. So the meem easily slips into them, and al-Jamzuri has a warning for it:</p>
<p><span lang="ar" dir="rtl">واحذر لدى واو وفا أن تختفي … لقربها ولاتحاد فاعرف</span></p>
<p>Take care that it is not hidden before waw and fa, because one shares its place and the other is near to it.</p>
<p>You meet this in every prayer: <span lang="ar" dir="rtl">عَلَيْهِمْ وَلَا</span> (1:7). The two letters follow a clear meem 1,714 times.</p>
<h2>How the printed page shows it</h2>
<p>In the Madinah print a clear meem carries a small sukoon sign. A meem with no sign at all tells you to look at the next letter: hide it before a ba, join it when the next meem has a shaddah. Prints from Pakistan and India usually write the sukoon on every meem, so learn the letters and don’t rely on the sign.</p>
<h2>Common mistakes</h2>
<ul>
<li><strong>Humming on every meem.</strong> The m of <span lang="ar" dir="rtl">أَلَمْ نَشْرَحْ</span> is short.</li>
<li><strong>An extra vowel.</strong> The lips open too early, and <em>alam tara</em> becomes <em>alama tara</em>.</li>
<li><strong>One meem too few.</strong> In <span lang="ar" dir="rtl">أَطْعَمَهُم مِّن</span> the m has to last. Read quickly, it shrinks to a single one.</li>
<li><strong>Lips pressed hard before ba.</strong> The hum breaks off and a little gap appears.</li>
</ul>
<h2>Two surahs with all three rules</h2>
<p><a href="/surahs/al-fil">Al-Fil</a> (105) has six meems at rest in its five ayahs. Five are clear, before ta, ya, fa, ṭa and kaf, and one is hidden. For the joining, read on into <a href="/surahs/quraysh">Quraysh</a> (106), where the last ayah has it twice.</p>
<ol>
<li>Mark every meem without a vowel in the two surahs, and the letter after it.</li>
<li>Name the rule for each before you read.</li>
<li>Read slowly. The meem hums three times: once in Al-Fil, twice in Quraysh.</li>
<li>Read again and listen only to the clear ones. They stay short.</li>
</ol>
<p>A hum that is too short or stands in the wrong place is easier to hear in someone else. In live one-to-one <a href="/courses/tajweed">Tajweed lessons</a> a teacher tells you at once. <a href="/free-trial">Request a 3-day free trial</a>; the Weekend plan is excluded and no card is needed. If joining words is still hard, <a href="/courses/noorani-qaida">Noorani Qaida</a> comes first.</p>
<h2>Questions about meem sakinah</h2>
<h3>What is meem sakinah?</h3><p>A meem with a sukoon, which means it has no vowel: the m at the end of alam, or in the middle of an’amta. A meem with a fathah, kasrah or dammah has no special rule.</p>
<h3>What are the three rules of meem sakinah?</h3><p>Ikhfa shafawi before ba, idgham shafawi before another meem, and izhar shafawi before the remaining 26 letters.</p>
<h3>What does shafawi mean?</h3><p>It comes from the Arabic word for lip. It tells these rules apart from those of <a href="/blog/noon-sakinah-and-tanween-rules">the noon</a>, whose izhar belongs to the throat.</p>
<h3>How long is the hum?</h3><p>Two counts in ikhfa and in idgham. In izhar there is none that you could count.</p>
<h3>Is ikhfa of the meem the same as ikhfa of the noon?</h3><p>The hum is the same length, but the noon hides before <a href="/blog/ikhfa-letters">fifteen letters</a> and the meem before one. With the noon the tongue moves towards the next letter, with the meem the lips do.</p>$h$,
  '/images/plates/chart-meem-v1-1200.webp', 'Chart of the three rules of meem sakinah: hide it before ba, join it to another meem, say it clearly before the other 26 letters, each with an example from the Quran',
  'Tajweed', array['Tajweed'], 'Online Quran College', 5, 'published',
  'Meem Sakinah Rules: All 28 Letters, Examples and a Quiz',
  'A meem without a vowel is hidden before ba, joined to another meem and clear before the other 26 letters. An example from the Quran for each, and a quiz.',
  'meem sakinah rules', now() - interval '1 minutes'
where not exists (select 1 from public.blog_posts where slug = 'meem-sakinah-rules');

insert into public.blog_posts (slug, locale, title, excerpt, body_html, cover_url, cover_alt, category, tags, author_name, reading_minutes, status, seo_title, seo_description, seo_focus_keyword, published_at)
select 'ghunnah-letters-and-rules', 'en', 'Ghunnah: two letters, and the six places where you hum',
  'Noon and meem hum through the nose for two counts in six places. Each one with an example, and the two surahs that train it on every ayah.',
  $h$<p><strong>Ghunnah is the hum that comes through the nose. It belongs to two letters, noon and meem. You hold it for two counts in six places: on a doubled noon or meem, in ikhfa, in idgham with ghunnah, in iqlab, and when a meem without a vowel meets a ba or another meem.</strong></p>
<h2>The six places in one table</h2>
<table><thead><tr><th scope="col">Where</th><th scope="col">Example</th><th scope="col">Times</th></tr></thead><tbody>
<tr><td><a href="/blog/ikhfa-letters">Ikhfa</a>: noon or tanween before one of 15 letters</td><td><span lang="ar" dir="rtl">مِن شَرِّ</span> (113:2)</td><td>5,301</td></tr>
<tr><td>A doubled noon or meem: <span lang="ar" dir="rtl">نّ مّ</span></td><td><span lang="ar" dir="rtl">ٱلنَّاسِ</span> (114:1)</td><td>4,946</td></tr>
<tr><td><a href="/blog/idgham-letters">Idgham with ghunnah</a>: noon or tanween before <span lang="ar" dir="rtl">ي ن م و</span></td><td><span lang="ar" dir="rtl">فَمَن يَعْمَلْ</span> (99:7)</td><td>3,933</td></tr>
<tr><td><a href="/blog/meem-sakinah-rules">Idgham of the meem</a>: meem before <span lang="ar" dir="rtl">م</span></td><td><span lang="ar" dir="rtl">أَطْعَمَهُم مِّن</span> (106:4)</td><td>832</td></tr>
<tr><td><a href="/blog/iqlab-letter-and-examples">Iqlab</a>: noon or tanween before <span lang="ar" dir="rtl">ب</span></td><td><span lang="ar" dir="rtl">مِنۢ بَعْدِ</span> (98:4)</td><td>562</td></tr>
<tr><td><a href="/blog/meem-sakinah-rules">Ikhfa of the meem</a>: meem before <span lang="ar" dir="rtl">ب</span></td><td><span lang="ar" dir="rtl">تَرْمِيهِم بِحِجَارَةٍ</span> (105:4)</td><td>496</td></tr>
</tbody></table>
<p>That makes 16,070 hums in the Quran, about five for every two ayahs. We counted them in <a href="https://quranenc.com/en/home">the Hafs text</a>, reading on from word to word within each ayah. Four in five ayahs have at least one, and 22:5 alone has 37.</p>
<h2>What the hum is</h2>
<p>Say a long <em>mmm</em> and pinch your nose. The sound stops, because it comes out through the nose. That is ghunnah, and <a href="https://schools.macnet.ca/alotrojah/wp-content/uploads/sites/10/2019/10/8-english.pdf">the tongue has no part in it</a>.</p>
<p>Every noon and every meem has a trace of it, which is why you can’t say either with a blocked nose. The six places are where you lengthen it. In <span lang="ar" dir="rtl">أَنْعَمْتَ</span> (1:7) the noon and the meem are both short.</p>
<p>Al-Jamzuri’s poem for beginners, <a href="https://github.com/OpenITI/1225AH/blob/master/data/1208SulaymanJamzuriAffandi/1208SulaymanJamzuriAffandi.TuhfatAtfal/1208SulaymanJamzuriAffandi.TuhfatAtfal.Shamela0009632-ara1">Tuhfat al-Atfal</a>, has one line on the doubled letters:</p>
<p><span lang="ar" dir="rtl">وغن ميما ثم نونا شددا … وسم كلا حرف غنة بدا</span></p>
<p>Hum on a meem and on a noon that are doubled, and call each of them a letter of ghunnah.</p>
<h2>Two counts, but not equally strong</h2>
<p>The length stays the same. What changes is how full it sounds. A common way of <a href="https://schools.macnet.ca/alotrojah/wp-content/uploads/sites/10/2019/10/8-english.pdf">ranking it</a>, from the strongest:</p>
<ol>
<li>A doubled noon or meem, and a noon that goes into a noon or a meem: <span lang="ar" dir="rtl">ٱلنَّاسِ</span> (114:1), <span lang="ar" dir="rtl">مِن نِّعْمَةٍ</span> (92:19).</li>
<li>A noon that goes into ya or waw: <span lang="ar" dir="rtl">فَمَن يَعْمَلْ</span> (99:7).</li>
<li>Ikhfa and iqlab: <span lang="ar" dir="rtl">مِن شَرِّ</span> (113:2), <span lang="ar" dir="rtl">مِنۢ بَعْدِ</span> (98:4).</li>
<li>A noon or meem with a sukoon that is said clearly. There is a trace and nothing to count: <span lang="ar" dir="rtl">أَنْعَمْتَ</span> (1:7).</li>
<li>A noon or meem with a vowel, where it is weakest.</li>
</ol>
<h2>Heavy or light</h2>
<p>The hum takes its weight from the letter after it. In <span lang="ar" dir="rtl">فَٱنصَبْ</span> (94:7) a heavy ṣad follows, so the hum is full. In <span lang="ar" dir="rtl">مِن شَرِّ</span> (113:2) it stays thin, because shin is light. After a hidden noon this concerns five <a href="/blog/heavy-letters-in-arabic">heavy letters</a>: <span lang="ar" dir="rtl">ص ض ط ظ ق</span>.</p>
<h2>Where you do not hum</h2>
<ul>
<li><strong>Noon before lam and ra.</strong> It merges and leaves nothing behind: <span lang="ar" dir="rtl">مِّن رَّبِّهِمْ</span> (2:5), <span lang="ar" dir="rtl">يَكُن لَّهُۥ</span> (112:4).</li>
<li><strong>Noon before a throat letter.</strong> It is clear: <span lang="ar" dir="rtl">مِّنْ خَوْفِۭ</span> (106:4). The six letters are in our guide to <a href="/blog/izhar-letters">izhar</a>.</li>
<li><strong>Meem before any letter but ba and meem.</strong> It is clear: <span lang="ar" dir="rtl">عَلَيْهِمْ وَلَا</span> (1:7).</li>
</ul>
<h2>Two surahs that hum in every ayah</h2>
<p>We looked at all 114. Only An-Nas (114) and Al-Munafiqun (63) have a counted hum in every single ayah. An-Nas is the better one to begin with. Each of its ayahs ends in a word with a doubled noon, and the fourth has a hidden one as well: <span lang="ar" dir="rtl">مِن شَرِّ</span> (114:4). That is eight hums in six short ayahs. You can see them marked on the page of <a href="/surahs/an-nas">Surah An-Nas</a>.</p>
<ol>
<li>Say <em>an-nās</em> five times and open one finger, then another, while you hum.</li>
<li>Read the surah and stop on every ayah. Count eight hums.</li>
<li>Read it at your normal speed. The hum gets shorter with everything else, but it stays twice as long as a short vowel.</li>
<li>Record it, and listen only for the noons.</li>
</ol>
<h2>Common mistakes</h2>
<ul>
<li><strong>Passing over the shaddah.</strong> In <span lang="ar" dir="rtl">إِنَّ</span> (98:7) and <span lang="ar" dir="rtl">ثُمَّ</span> (102:4) the letter is said once and quickly.</li>
<li><strong>Stretching the vowel in place of the hum.</strong> The <em>i</em> of <em>inna</em> stays short, and the length sits on the n.</li>
<li><strong>Humming everywhere.</strong> A clear noon with a hum is as wrong as a hidden one without.</li>
<li><strong>Sending it through the mouth.</strong> Pinch your nose again. If the sound goes on, it is in the wrong place.</li>
</ul>
<p>The nose test works at home. Whether two counts are really two is harder to hear yourself. In live one-to-one <a href="/courses/tajweed">Tajweed lessons</a> a teacher listens for it. <a href="/free-trial">Request a 3-day free trial</a>; the Weekend plan is excluded and no card is needed. If the shaddah itself is new to you, <a href="/courses/noorani-qaida">Noorani Qaida</a> teaches it first.</p>
<h2>Questions about ghunnah</h2>
<h3>What are the ghunnah letters?</h3><p>Noon and meem. No other letter has the sound. When a noon goes into ya or waw, the hum you hear there still belongs to the noon.</p>
<h3>How long is ghunnah?</h3><p>Two counts in the six places where you lengthen it. If you read faster, the count gets shorter, not the number of counts.</p>
<h3>Is there a ghunnah in Al-Fatihah?</h3><p>None that is held for two counts. The noons and meems of Al-Fatihah are either clear or have a vowel.</p>
<h3>What is the difference between ghunnah and ikhfa?</h3><p>Ghunnah is the sound, ikhfa is one of the rules that use it. In ikhfa a noon or a meem is hidden, and the hum is what is left.</p>
<h3>What is idgham without ghunnah?</h3><p>A noon or tanween before lam or ra. It disappears completely, the next letter is doubled, and nothing goes through the nose.</p>$h$,
  '/images/plates/chart-ghunnah-v1-1200.webp', 'Chart of the six places where you hum in the Quran: a doubled noon or meem, ikhfa, idgham, iqlab, a meem before ba and a meem before meem, each with an example',
  'Tajweed', array['Tajweed'], 'Online Quran College', 5, 'published',
  'Ghunnah Letters and Rules: The Six Places You Hum',
  'Ghunnah is a hum through the nose on noon and meem, held for two counts in six places. See each with a Quran example, how strong it is, and where there is none.',
  'ghunnah letters', now() - interval '2 minutes'
where not exists (select 1 from public.blog_posts where slug = 'ghunnah-letters-and-rules');

-- Every name in the list of 37 surahs leads to its page.
do $m$
declare surah record;
begin
  for surah in select * from (values (78, 'an-naba'), (79, 'an-naziat'), (80, 'abasa'), (81, 'at-takwir'), (82, 'al-infitar'), (83, 'al-mutaffifin'), (84, 'al-inshiqaq'), (85, 'al-buruj'), (86, 'at-tariq'), (87, 'al-ala'), (88, 'al-ghashiyah'), (89, 'al-fajr'), (90, 'al-balad'), (91, 'ash-shams'), (92, 'al-layl'), (93, 'ad-duha'), (94, 'al-inshirah'), (95, 'at-tin'), (96, 'al-alaq'), (97, 'al-qadr'), (98, 'al-bayyinah'), (99, 'az-zalzalah'), (100, 'al-adiyat'), (101, 'al-qariah'), (102, 'at-takathur'), (103, 'al-asr'), (104, 'al-humazah'), (105, 'al-fil'), (106, 'quraysh'), (107, 'al-maun'), (108, 'al-kawthar'), (109, 'al-kafirun'), (110, 'an-nasr'), (111, 'al-masad'), (112, 'al-ikhlas'), (113, 'al-falaq'), (114, 'an-nas')) as t(number, slug)
  loop
    update public.blog_posts set body_html = regexp_replace(body_html,
      '<tr><td>([^<(]+) \(' || surah.number || '\)</td><td>([^<0-9])', '<tr><td><a href="/surahs/' || surah.slug || '">\1</a> (' || surah.number || ')</td><td>\2')
    where slug = 'juz-amma-surahs' and locale = 'en';
  end loop;
end $m$;

do $m$
declare edit record;
begin
  for edit in select * from (values
    ('juz-amma-surahs', $l$That is about as long as one long surah at the other end of the juz: An-Naziʿat has 179.</p>$l$, $l$That is about as long as one long surah at the other end of the juz: An-Naziʿat has 179. Nine of them are among <a href="/surahs/last-10-surahs">the last ten surahs</a>, which you can read on one page with transliteration and meaning.</p>$l$),
    ('juz-amma-surahs', $l$<p>We counted the words as they are separated in$l$, $l$<p>Each name leads to a page with the surah in Arabic, in Latin letters and in English, and with its Tajweed rules. We counted the words as they are separated in$l$),
    ('how-long-does-it-take-to-read-the-quran', $l$<tr><td>Al-Kahf</td>$l$, $l$<tr><td><a href="/surahs/al-kahf">Al-Kahf</a></td>$l$),
    ('how-long-does-it-take-to-read-the-quran', $l$<tr><td>Ya-Sin</td>$l$, $l$<tr><td><a href="/surahs/yaseen">Ya-Sin</a></td>$l$),
    ('how-long-does-it-take-to-read-the-quran', $l$<tr><td>Al-Waqi’ah</td>$l$, $l$<tr><td><a href="/surahs/al-waqiah">Al-Waqi’ah</a></td>$l$),
    ('how-long-does-it-take-to-read-the-quran', $l$<tr><td>Ar-Rahman</td>$l$, $l$<tr><td><a href="/surahs/ar-rahman">Ar-Rahman</a></td>$l$),
    ('how-long-does-it-take-to-read-the-quran', $l$<tr><td>Al-Mulk</td>$l$, $l$<tr><td><a href="/surahs/al-mulk">Al-Mulk</a></td>$l$),
    ('how-many-surahs-in-the-quran', $l$The shortest is Al-Kawthar (108) with three ayahs and ten words.</p>$l$, $l$The shortest is <a href="/surahs/al-kawthar">Al-Kawthar</a> (108) with three ayahs and ten words.</p>$l$),
    ('how-many-surahs-in-the-quran', $l$All the short ones are in the last juz, which is why people begin to memorise there.$l$, $l$All the short ones are in the last juz, which is why people begin to memorise there. You can read <a href="/surahs/last-10-surahs">the last ten on one page</a>, in Arabic and in Latin letters.$l$),
    ('tajweed-rules-for-beginners', $l$<h2>3. Qalqalah</h2>$l$, $l$<p>Our guide to the <a href="/blog/meem-sakinah-rules">meem sakinah rules</a> has an example for every letter and a quiz.</p>
<h2>3. Qalqalah</h2>$l$),
    ('tajweed-rules-for-beginners', $l$<h2>5. The natural Madd</h2>$l$, $l$<p>You hold the same hum in five other places. The guide to <a href="/blog/ghunnah-letters-and-rules">ghunnah</a> shows all six.</p>
<h2>5. The natural Madd</h2>$l$),
    ('tajweed-rules-for-beginners', $l$Longer Madd types come later, once this one is steady.</p>$l$, $l$Longer Madd types come later, once this one is steady. The guide to the <a href="/blog/madd-rules">madd rules</a> has them all in one table.</p>$l$),
    ('tajweed-rules-for-beginners', $l$Record yourself and compare with the teacher's recitation, but let the teacher confirm the correction.</li></ol>$l$, $l$Record yourself and compare with the teacher's recitation, but let the teacher confirm the correction.</li><li>Take a short surah and look for the rules in it. Our <a href="/surahs">surah pages</a> name them under every ayah.</li></ol>$l$),
    ('ikhfa-letters', $l$It has one letter, not fifteen.</p>$l$, $l$It has one letter, not fifteen. The <a href="/blog/meem-sakinah-rules">three rules of the meem</a> have a guide of their own.</p>$l$),
    ('ikhfa-letters', $l$read Surah Al-Infitar (82) or Al-Fajr (89) and mark each ikhfa before you start.$l$, $l$read <a href="/surahs/al-infitar">Surah Al-Infitar</a> (82) or <a href="/surahs/al-fajr">Al-Fajr</a> (89) and mark each ikhfa before you start.$l$),
    ('idgham-letters', $l$<td>Two meems (idgham shafawi)</td>$l$, $l$<td>Two meems (<a href="/blog/meem-sakinah-rules">idgham shafawi</a>)</td>$l$),
    ('idgham-letters', $l$<p>Az-Zalzalah (99) is the best short surah for idgham.$l$, $l$<p><a href="/surahs/az-zalzalah">Az-Zalzalah</a> (99) is the best short surah for idgham.$l$),
    ('izhar-letters', $l$<tr><td>Izhar shafawi</td>$l$, $l$<tr><td><a href="/blog/meem-sakinah-rules">Izhar shafawi</a></td>$l$),
    ('izhar-letters', $l$<li>Read Al-Ghashiyah (88).$l$, $l$<li>Read <a href="/surahs/al-ghashiyah">Al-Ghashiyah</a> (88).$l$),
    ('noon-sakinah-and-tanween-rules', $l$<p>The last ayah of Surah Quraysh is short,$l$, $l$<p>The last ayah of <a href="/surahs/quraysh">Surah Quraysh</a> is short,$l$),
    ('noon-sakinah-and-tanween-rules', $l$<p>No, it has three rules of its own: ikhfa shafawi$l$, $l$<p>No, it has <a href="/blog/meem-sakinah-rules">three rules of its own</a>: ikhfa shafawi$l$),
    ('iqlab-letter-and-examples', $l$That rule is called ikhfa shafawi.$l$, $l$That rule is called <a href="/blog/meem-sakinah-rules">ikhfa shafawi</a>.$l$),
    ('common-tajweed-mistakes', $l$Longer madd rules, such as madd before a hamza, need more counts;$l$, $l$<a href="/blog/madd-rules">Longer madd rules</a>, such as madd before a hamza, need more counts;$l$),
    ('common-tajweed-mistakes', $l$Readers who skip it make the words sound flat.$l$, $l$Readers who skip it make the words sound flat. There are <a href="/blog/ghunnah-letters-and-rules">six places where you hold the ghunnah</a>.$l$),
    ('qalqalah-letters', $l$<tr><td>Al-Masad (111)</td>$l$, $l$<tr><td><a href="/surahs/al-masad">Al-Masad</a> (111)</td>$l$),
    ('qalqalah-letters', $l$<tr><td>Al-Ikhlas (112)</td>$l$, $l$<tr><td><a href="/surahs/al-ikhlas">Al-Ikhlas</a> (112)</td>$l$),
    ('qalqalah-letters', $l$<tr><td>Al-Falaq (113)</td>$l$, $l$<tr><td><a href="/surahs/al-falaq">Al-Falaq</a> (113)</td>$l$),
    ('how-to-choose-online-quran-recitation-lessons-for-beginners', $l$<tr><td>Al-Fatihah (1)</td>$l$, $l$<tr><td><a href="/surahs/al-fatiha">Al-Fatihah</a> (1)</td>$l$),
    ('how-to-choose-online-quran-recitation-lessons-for-beginners', $l$<tr><td>Al-Ikhlas (112)</td>$l$, $l$<tr><td><a href="/surahs/al-ikhlas">Al-Ikhlas</a> (112)</td>$l$),
    ('how-to-choose-online-quran-recitation-lessons-for-beginners', $l$<tr><td>An-Nas (114)</td>$l$, $l$<tr><td><a href="/surahs/an-nas">An-Nas</a> (114)</td>$l$),
    ('how-to-choose-online-quran-recitation-lessons-for-beginners', $l$<tr><td>Al-Falaq (113)</td>$l$, $l$<tr><td><a href="/surahs/al-falaq">Al-Falaq</a> (113)</td>$l$),
    ('how-to-choose-online-quran-recitation-lessons-for-beginners', $l$<tr><td>Al-Kawthar (108)</td>$l$, $l$<tr><td><a href="/surahs/al-kawthar">Al-Kawthar</a> (108)</td>$l$),
    ('how-to-choose-online-quran-recitation-lessons-for-beginners', $l$<tr><td>Al-Asr (103)</td>$l$, $l$<tr><td><a href="/surahs/al-asr">Al-Asr</a> (103)</td>$l$),
    ('quran-stop-signs', $l$<p>Ayat al-Kursi (2:255) is long,$l$, $l$<p><a href="/surahs/ayatul-kursi">Ayat al-Kursi</a> (2:255) is long,$l$),
    ('hafiz-meaning', $l$And in Ayat al-Kursi, keeping$l$, $l$And in <a href="/surahs/ayatul-kursi">Ayat al-Kursi</a>, keeping$l$),
    ('tanween-in-arabic', $l$<li>Open Al-Ghashiyah (88).$l$, $l$<li>Open <a href="/surahs/al-ghashiyah">Al-Ghashiyah</a> (88).$l$),
    ('heavy-letters-in-arabic', $l$<li>Read Surah Al-Fatihah slowly$l$, $l$<li>Read <a href="/surahs/al-fatiha">Surah Al-Fatihah</a> slowly$l$),
    ('memorization-techniques-for-beginners', $l$<p>Short surahs, yes, from a young age.$l$, $l$<p><a href="/surahs/last-10-surahs">Short surahs</a>, yes, from a young age.$l$),
    ('quran-study-for-new-muslims', $l$<li>Al-Fatihah (1), because you say it in every prayer.</li>$l$, $l$<li><a href="/surahs/al-fatiha">Al-Fatihah</a> (1), because you say it in every prayer. The page has it in Latin letters as well, for the time before you can read Arabic.</li>$l$),
    ('quran-study-for-new-muslims', $l$Most fit on half a page.</li>$l$, $l$Most fit on half a page. <a href="/surahs/last-10-surahs">The last ten</a> stand together, with transliteration and meaning.</li>$l$)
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
    ('editorial-standards', $l$<p><em>Last updated: 29 December 2026</em></p>$l$, $l$<p><em>Last updated: 30 December 2026</em></p>$l$),
    ('editorial-standards', $l$On 29 December 2026 a program compared the 318 examples$l$, $l$On 30 December 2026 a program compared the 416 examples$l$),
    ('editorial-standards', $l$Every one of them stands in the verse named beside it.$l$, $l$Every one of them stands in the verse named beside it. The <a href="/surahs">pages of the surahs</a> were compared letter by letter with a second copy of the text, and their Tajweed rules with a published annotation of the whole Quran.$l$),
    ('editorial-standards', $l$On the same day we went through all 125 articles and 6 learning guides$l$, $l$On 29 December 2026 we went through all 125 articles and 6 learning guides of that day$l$)
  ) as t(slug, old, new)
  loop
    update public.pages set body_html = replace(body_html, edit.old, edit.new)
    where slug = edit.slug and locale = 'en' and position(edit.old in body_html) > 0 and position(edit.new in body_html) = 0;
  end loop;
end $m$;
