-- 25 Dec 2026 (owner, written request in chat: improve the site for Google and other search engines, fix what
-- Search Console and Analytics show). The makharij chart is the blog post that Google shows most, and the site had
-- no page on the neighbouring topics. Semrush, US + UK per month: qalqalah letters ~2,680, noon sakinah / idgham /
-- izhar / iqlab ~2,500, ikhfa ~2,050, pages in the Quran ~1,310, juz ~960, stop signs ~810, heavy letters ~710.
-- Quran words are copied by surah:ayah and word number from the Hafs text (quran-json 3.1.2, KFGQPC), never typed.
-- Counts were made from that text and, for the noon rules, matched against its printed signs. Idempotent: an
-- article is added only if its slug is free, and an older text changes only while it still has its known wording.

insert into public.blog_posts (slug, locale, title, excerpt, body_html, cover_url, cover_alt, category, tags, author_name, reading_minutes, status, seo_title, seo_description, seo_focus_keyword, published_at)
select 'qalqalah-letters', 'en', 'Qalqalah Letters: Meaning, Rules and Examples',
  'What qalqalah means, the five letters that echo, how strong the echo should be, and three short surahs that train it on every ayah.',
  $h$<p><strong>The five qalqalah letters are <span lang="ar" dir="rtl">ق</span> (qaf), <span lang="ar" dir="rtl">ط</span> (ṭa), <span lang="ar" dir="rtl">ب</span> (ba), <span lang="ar" dir="rtl">ج</span> (jim) and <span lang="ar" dir="rtl">د</span> (dal).</strong> When one of them has a sukoon, or when you stop on it, you release it with a short echo. Students remember the set with the phrase <span lang="ar" dir="rtl">قُطْبُ جَدٍّ</span> (<em>quṭbu jadd</em>). The echo belongs to the letter. It is not an extra vowel.</p>
<h2>What does qalqalah mean?</h2>
<p>In Arabic, <em>qalqalah</em> means shaking or disturbance. The five letters share two qualities: while the mouth is closed on them, both the breath and the sound are held back. A vowel normally carries the letter out. With a sukoon there is no vowel to do that, so the letter is released with a light bounce. Without the bounce, a listener may not hear the letter at all.</p>
<h2>The five letters with examples</h2>
<table><thead><tr><th scope="col">Letter</th><th scope="col">Where it is formed</th><th scope="col">Inside a word</th><th scope="col">When you stop on it</th></tr></thead><tbody>
<tr><td><span lang="ar" dir="rtl">ق</span> (qaf)</td><td>Back of the tongue</td><td><span lang="ar" dir="rtl">ٱقْرَأْ</span> (96:1)</td><td><span lang="ar" dir="rtl">ٱلْفَلَقِ</span> (113:1)</td></tr>
<tr><td><span lang="ar" dir="rtl">ط</span> (ṭa)</td><td>Tip of the tongue, at the roots of the upper front teeth</td><td><span lang="ar" dir="rtl">أَطْعَمَهُم</span> (106:4)</td><td><span lang="ar" dir="rtl">مُّحِيطٍ</span> (11:84)</td></tr>
<tr><td><span lang="ar" dir="rtl">ب</span> (ba)</td><td>Both lips</td><td><span lang="ar" dir="rtl">بِٱلصَّبْرِ</span> (103:3)</td><td><span lang="ar" dir="rtl">كَسَبَ</span> (111:2)</td></tr>
<tr><td><span lang="ar" dir="rtl">ج</span> (jim)</td><td>Middle of the tongue</td><td><span lang="ar" dir="rtl">وَٱلْفَجْرِ</span> (89:1)</td><td><span lang="ar" dir="rtl">ٱلْبُرُوجِ</span> (85:1)</td></tr>
<tr><td><span lang="ar" dir="rtl">د</span> (dal)</td><td>Tip of the tongue, at the roots of the upper front teeth</td><td><span lang="ar" dir="rtl">ٱلْقَدْرِ</span> (97:1)</td><td><span lang="ar" dir="rtl">أَحَدٌ</span> (112:1)</td></tr>
</tbody></table>
<p>Numbers in brackets are surah and ayah. For the place of every other letter, see our <a href="/blog/makharij-explained-for-beginners">makharij chart</a>.</p>
<h2>How strong should the echo be?</h2>
<p>Most teachers describe two levels.</p>
<ul>
<li><strong>Minor (ṣughrā):</strong> the letter has a sukoon in the middle of a word, or at the end of a word you read straight through, as in <span lang="ar" dir="rtl">يَدْخُلُونَ</span> (110:2) and <span lang="ar" dir="rtl">قَدْ أَفْلَحَ</span> (87:14). Keep it light and keep moving.</li>
<li><strong>Major (kubrā):</strong> you stop on the letter, so the echo is easy to hear, as in <span lang="ar" dir="rtl">ٱلْفَلَقِ</span> (113:1) at the end of the ayah.</li>
</ul>
<p>Some teachers add a third and strongest level for stopping on a letter with a shaddah, as in <span lang="ar" dir="rtl">وَتَبَّ</span> (111:1). The names differ from one book to another. The practical point does not: the echo is clearest when you stop.</p>
<h2>Three surahs that train it on every ayah</h2>
<p>We checked how all 6,236 ayahs of the Quran end in the Hafs reading. On stopping, 422 of them end with a qalqalah letter. Only three surahs do it on <em>every</em> ayah, and most learners already know them by heart.</p>
<table><thead><tr><th scope="col">Surah</th><th scope="col">Last word of each ayah</th><th scope="col">What you practise</th></tr></thead><tbody>
<tr><td>Al-Masad (111)</td><td><span lang="ar" dir="rtl">وَتَبَّ</span> · <span lang="ar" dir="rtl">كَسَبَ</span> · <span lang="ar" dir="rtl">لَهَبٍ</span> · <span lang="ar" dir="rtl">ٱلْحَطَبِ</span> · <span lang="ar" dir="rtl">مَّسَدٍ</span></td><td>Ba four times, then dal</td></tr>
<tr><td>Al-Ikhlas (112)</td><td><span lang="ar" dir="rtl">أَحَدٌ</span> · <span lang="ar" dir="rtl">ٱلصَّمَدُ</span> · <span lang="ar" dir="rtl">يُولَدْ</span> · <span lang="ar" dir="rtl">أَحَدٌ</span></td><td>Dal every time</td></tr>
<tr><td>Al-Falaq (113)</td><td><span lang="ar" dir="rtl">ٱلْفَلَقِ</span> · <span lang="ar" dir="rtl">خَلَقَ</span> · <span lang="ar" dir="rtl">وَقَبَ</span> · <span lang="ar" dir="rtl">ٱلْعُقَدِ</span> · <span lang="ar" dir="rtl">حَسَدَ</span></td><td>Qaf, qaf, ba, dal, dal</td></tr>
</tbody></table>
<p>Ready for something longer? In Surah Qaf (50), 40 of the 45 ayahs end this way, and in Surah Al-Buruj (85) it is 20 of 22. Across the Quran, dal is the most common ending (198 ayahs), followed by ba (162), qaf (41), ṭa (12) and jim (9).</p>
<h2>When the echo disappears</h2>
<p>Qalqalah depends on the sukoon. Give the letter its vowel back and the echo goes. Read <span lang="ar" dir="rtl">ٱللَّهُ أَحَدٌ</span> (112:1) and stop: the dal echoes. Now join it to the next ayah and the dal has a vowel again, so you read <em>aḥadu-nillāhu ṣ-ṣamad</em> with no echo. It is the same word read in two ways, and it makes a quick test of whether you understand the rule.</p>
<h2>Common mistakes</h2>
<ul>
<li><strong>Adding a vowel.</strong> The word ends in <em>aḥad</em> with a release, not <em>aḥada</em> or <em>aḥadu</em>. If you can hold the sound at the end, it has turned into a vowel.</li>
<li><strong>Swallowing the letter.</strong> English speakers often let a final <em>d</em> slide towards <em>t</em> and a final <em>b</em> towards <em>p</em>. The echo is what protects the letter.</li>
<li><strong>Making <span lang="ar" dir="rtl">ق</span> and <span lang="ar" dir="rtl">ط</span> thin.</strong> Both are <a href="/blog/heavy-letters-in-arabic">heavy letters</a>, so their echo is heavy too.</li>
<li><strong>Echoing other letters.</strong> A final <span lang="ar" dir="rtl">ك</span> or <span lang="ar" dir="rtl">ت</span> comes out with a small puff of breath. That is a different quality, not qalqalah.</li>
<li><strong>Bouncing too hard inside a word.</strong> If the word sounds as if it has split in two, make the echo smaller.</li>
</ul>
<h2>A five-minute drill</h2>
<ol>
<li>Say each letter after a short <em>a</em>: <span lang="ar" dir="rtl">أَقْ، أَطْ، أَبْ، أَجْ، أَدْ</span>. Listen for one clean release and nothing after it.</li>
<li>Read Surah Al-Ikhlas and stop on every ayah: four ayahs, four dals.</li>
<li>Read it again, joining the first two ayahs, and check that the echo on the first dal has gone.</li>
<li>Record Surah Al-Falaq. Compare the heavy echo in <span lang="ar" dir="rtl">ٱلْفَلَقِ</span> (113:1) with the light one in <span lang="ar" dir="rtl">حَسَدَ</span> (113:5).</li>
<li>Ask your teacher one question about the recording: is this a release or a vowel?</li>
</ol>
<p>Qalqalah usually comes after the letters and vowels are steady. If you are still building those, start with <a href="/courses/noorani-qaida">Noorani Qaida</a>. If you already read, it fits well alongside the <a href="/blog/noon-sakinah-and-tanween-rules">noon sakinah rules</a> in <a href="/courses/tajweed">Tajweed lessons</a>.</p>
<p>Want a teacher to check your echo? In a live one-to-one lesson, each letter is heard and corrected as you read. <a href="/free-trial">Request a 3-day free trial</a> on an eligible plan; the Weekend plan is excluded and no card is needed.</p>
<h2>Questions about qalqalah letters</h2>
<h3>How many qalqalah letters are there?</h3><p>There are five: qaf, ṭa, ba, jim and dal. They are collected in the Arabic phrase quṭbu jadd. The echo is heard only when the letter has a sukoon or when you stop on it.</p>
<h3>What is the difference between minor and major qalqalah?</h3><p>Minor qalqalah happens when you read straight through a letter with a sukoon, so the echo is light. Major qalqalah happens when you stop on the letter at the end of a word, so the echo is stronger and easier to hear.</p>
<h3>Does every qaf, ṭa, ba, jim and dal have an echo?</h3><p>No. When the letter has a fathah, kasrah or dammah and you keep reading, it is pronounced normally. The echo appears only with a sukoon, whether it is written on the letter or created by stopping.</p>
<h3>Which surahs are best for practising qalqalah?</h3><p>Al-Masad, Al-Ikhlas and Al-Falaq. They are the only three surahs in which every ayah ends on a qalqalah letter when you stop, and they are short enough to repeat several times in one sitting.</p>
<h3>Can I learn qalqalah without a teacher?</h3><p>You can learn the letters and the rule from a chart. Judging your own echo is harder, because a small added vowel often sounds right to the person saying it. A teacher can hear the difference straight away and tell you whether to make it lighter or clearer.</p>$h$,
  '/images/learning/blog-qalqalah-letters-r1-1200.webp', 'Chart of the five qalqalah letters in Arabic: qaf, ta, ba, jim and dal, with the memory phrase qutbu jadd',
  'Tajweed', array['Tajweed','Qalqalah','Beginners'], 'Online Quran College', 5, 'published',
  'Qalqalah Letters: 5 Letters, Rules and Examples', 'The five qalqalah letters (qaf, ta, ba, jim, dal) with Quran examples, minor and major qalqalah, common mistakes and a five-minute drill.', 'qalqalah letters', now()
where not exists (select 1 from public.blog_posts where slug = 'qalqalah-letters');

insert into public.blog_posts (slug, locale, title, excerpt, body_html, cover_url, cover_alt, category, tags, author_name, reading_minutes, status, seo_title, seo_description, seo_focus_keyword, published_at)
select 'noon-sakinah-and-tanween-rules', 'en', 'Noon Sakinah and Tanween Rules: Izhar, Idgham, Iqlab and Ikhfa',
  'The four rules in one table, with their letters, Quran examples, the signs that show them on the page and how often you will meet each one.',
  $h$<p><strong>A noon sakinah (<span lang="ar" dir="rtl">نْ</span>) or a tanween (<span lang="ar" dir="rtl">ـً ـٍ ـٌ</span>) is read in one of four ways, and the next letter decides which.</strong> Izhar keeps the noon clear, idgham merges it, iqlab changes it to a meem and ikhfa hides it in the nose. Learn the letters of the first three, and every letter left over is ikhfa.</p>
<h2>The four rules in one table</h2>
<table><thead><tr><th scope="col">Rule</th><th scope="col">Next letter</th><th scope="col">Example</th><th scope="col">What you do</th></tr></thead><tbody>
<tr><td><strong>Izhar</strong> (clear)</td><td><span lang="ar" dir="rtl">ء ه ع ح غ خ</span></td><td><span lang="ar" dir="rtl">مِنْ عَلَقٍ</span> (96:2)</td><td>Say the noon cleanly, without holding it</td></tr>
<tr><td><strong>Idgham</strong> with ghunnah</td><td><span lang="ar" dir="rtl">ي ن م و</span></td><td><span lang="ar" dir="rtl">فَمَن يَعْمَلْ</span> (99:7)</td><td>Merge, and hold the nasal sound for two counts</td></tr>
<tr><td><strong>Idgham</strong> without ghunnah</td><td><span lang="ar" dir="rtl">ل ر</span></td><td><span lang="ar" dir="rtl">مِّن رَّبِّهِمْ</span> (2:5)</td><td>Merge, with no nasal sound</td></tr>
<tr><td><strong>Iqlab</strong> (change)</td><td><span lang="ar" dir="rtl">ب</span></td><td><span lang="ar" dir="rtl">مِنۢ بَعْدِ</span> (98:4)</td><td>Turn the noon into a soft meem, two counts</td></tr>
<tr><td><strong>Ikhfa</strong> (hide)</td><td>The other 15 letters</td><td><span lang="ar" dir="rtl">مِن شَرِّ</span> (113:2)</td><td>Keep the noon in the nose, two counts</td></tr>
</tbody></table>
<h2>What are noon sakinah and tanween?</h2>
<p>A noon sakinah is a noon with no vowel, as in <span lang="ar" dir="rtl">أَنْعَمْتَ</span> (1:7). A tanween is the doubled vowel sign at the end of a noun. It adds an <em>n</em> that you hear but do not see as a letter: <span lang="ar" dir="rtl">أَحَدٌ</span> (112:1) sounds like <em>aḥadun</em> when you read on. To the ear they are the same sound, so they follow the same rules. One difference matters: a noon sakinah can sit inside a word, while tanween only comes at the end of one.</p>
<h2>1. Izhar: the six throat letters</h2>
<p><span lang="ar" dir="rtl">ء ه ع ح غ خ</span> are all formed in the throat, far from the tip of the tongue where noon is made. The two sounds do not mix, so the noon stays clear: <span lang="ar" dir="rtl">مِنْ عَلَقٍ</span> (96:2), <span lang="ar" dir="rtl">مِّنْ خَوْفٍ</span> (106:4), <span lang="ar" dir="rtl">سَلَٰمٌ هِيَ</span> (97:5). Do not stretch the noon, and do not slip a vowel in after it.</p>
<h2>2. Idgham: the letters of yarmaloon</h2>
<p>The six letters are collected in the word <span lang="ar" dir="rtl">يَرْمَلُونَ</span>. Four of them keep a nasal sound: <span lang="ar" dir="rtl">ي ن م و</span>, as in <span lang="ar" dir="rtl">فَمَن يَعْمَلْ</span> (99:7), <span lang="ar" dir="rtl">مِن نِّعْمَةٍ</span> (92:19) and <span lang="ar" dir="rtl">مِن مَّآءٍ</span> (86:6). Two do not: <span lang="ar" dir="rtl">ل ر</span>, as in <span lang="ar" dir="rtl">وَيْلٌ لِّكُلِّ</span> (104:1) and <span lang="ar" dir="rtl">مِّن رَّبِّهِمْ</span> (2:5).</p>
<p><strong>The exception is inside a word.</strong> Idgham happens between two words. When a noon sakinah meets <span lang="ar" dir="rtl">ي</span> or <span lang="ar" dir="rtl">و</span> within one word, read it clearly. In the whole Quran this affects only four words: <span lang="ar" dir="rtl">ٱلدُّنْيَا</span> (2:85), <span lang="ar" dir="rtl">بُنْيَٰنٌ</span> (61:4), <span lang="ar" dir="rtl">صِنْوَانٌ</span> (13:4) and <span lang="ar" dir="rtl">قِنْوَانٌ</span> (6:99).</p>
<h2>3. Iqlab: one letter</h2>
<p>Before <span lang="ar" dir="rtl">ب</span>, the noon becomes a soft meem with a nasal hum. Most printed copies mark it with a tiny meem above or below the line: <span lang="ar" dir="rtl">مِنۢ بَعْدِ</span> (98:4), <span lang="ar" dir="rtl">أَنۢبِئْهُم</span> (2:33), <span lang="ar" dir="rtl">كِرَامِۭ بَرَرَةٍ</span> (80:16). Close your lips gently. Pressing them hard turns it into an ordinary meem.</p>
<h2>4. Ikhfa: the fifteen letters that are left</h2>
<p><span lang="ar" dir="rtl">ت ث ج د ذ ز س ش ص ض ط ظ ف ق ك</span>. The noon is neither fully said nor fully merged. The tongue moves towards the next letter while the sound stays in the nose for about two counts: <span lang="ar" dir="rtl">مِن شَرِّ</span> (113:2), <span lang="ar" dir="rtl">فَٱنصَبْ</span> (94:7), <span lang="ar" dir="rtl">دَكًّا دَكًّا</span> (89:21). Our guide to the <a href="/blog/ikhfa-letters">15 ikhfa letters</a> gives an example for each one.</p>
<h2>One ayah with three of the rules</h2>
<p>The last ayah of Surah Quraysh is short, well known and full of practice: <span lang="ar" dir="rtl">ٱلَّذِيٓ أَطْعَمَهُم مِّن جُوعٍ وَءَامَنَهُم مِّنْ خَوْفٍ</span> (106:4).</p>
<ul>
<li><span lang="ar" dir="rtl">مِّن جُوعٍ</span>: noon before <span lang="ar" dir="rtl">ج</span>, so ikhfa.</li>
<li><span lang="ar" dir="rtl">جُوعٍ وَءَامَنَهُم</span>: tanween before <span lang="ar" dir="rtl">و</span>, so idgham with ghunnah.</li>
<li><span lang="ar" dir="rtl">مِّنْ خَوْفٍ</span>: noon before <span lang="ar" dir="rtl">خ</span>, so izhar.</li>
</ul>
<h2>How the printed page shows you the rule</h2>
<p>In copies that follow the Madinah print, the signs already tell you what to do.</p>
<table><thead><tr><th scope="col">What you see</th><th scope="col">What it means</th></tr></thead><tbody>
<tr><td>A small sukoon sign on the noon, or a tanween with its two marks level</td><td>Izhar: read it clearly</td></tr>
<tr><td>No sign on the noon, or a tanween with its marks staggered, and a shaddah on the next letter</td><td>Full idgham: <span lang="ar" dir="rtl">ل ر ن م</span></td></tr>
<tr><td>The same, but no shaddah on the next letter</td><td>Ikhfa, or idgham into <span lang="ar" dir="rtl">ي</span> or <span lang="ar" dir="rtl">و</span></td></tr>
<tr><td>A tiny meem in place of the sukoon or of the second tanween mark</td><td>Iqlab</td></tr>
</tbody></table>
<p>Many South Asian prints use their own signs, so ask your teacher which system your copy follows. The larger signs above the line are a different thing: see our chart of <a href="/blog/quran-stop-signs">Quran stop signs</a>.</p>
<h2>How often will you meet each rule?</h2>
<p>We counted every noon sakinah and tanween in the Hafs text, reading on from word to word within each ayah. We then compared our count with the signs printed in the Madinah text, and the two agreed.</p>
<table><thead><tr><th scope="col">Rule</th><th scope="col">Times in the Quran</th><th scope="col">Share</th></tr></thead><tbody>
<tr><td>Ikhfa</td><td>5,300</td><td>38%</td></tr>
<tr><td>Idgham with ghunnah</td><td>3,934</td><td>28%</td></tr>
<tr><td>Izhar (including the four words above)</td><td>3,133</td><td>22%</td></tr>
<tr><td>Idgham without ghunnah</td><td>1,036</td><td>7%</td></tr>
<tr><td>Iqlab</td><td>562</td><td>4%</td></tr>
</tbody></table>
<p>There is one place where the letter and the sign disagree: <span lang="ar" dir="rtl">مَنْۜ رَاقٍ</span> (75:27). The noon is followed by <span lang="ar" dir="rtl">ر</span>, yet it is not merged, because Hafs pauses there for a moment without taking a breath.</p>
<h2>Common mistakes</h2>
<ul>
<li>Holding the noon in izhar, so that it starts to sound like ikhfa.</li>
<li>Touching the roof of the mouth in ikhfa, which brings back a clear noon.</li>
<li>Adding a nasal hum before <span lang="ar" dir="rtl">ل</span> and <span lang="ar" dir="rtl">ر</span>.</li>
<li>Following the rule for a written noon but forgetting the same rule for tanween.</li>
</ul>
<h2>How to practise</h2>
<ol>
<li>Learn one rule a week, starting with izhar, because its six letters all come from the throat.</li>
<li>Take a page you already read well. Mark every noon sakinah and tanween, then name the rule before you read it.</li>
<li>Read the page aloud slowly and record it.</li>
<li>Ask your teacher to check only that week's rule. One correction at a time is easier to keep.</li>
</ol>
<p>New to rules altogether? Read <a href="/blog/tajweed-rules-for-beginners">Tajweed rules for beginners</a> first. If the letters are not steady yet, <a href="/courses/noorani-qaida">Noorani Qaida</a> is the better starting point.</p>
<p>To work through these rules with a teacher, look at our <a href="/courses/tajweed">Tajweed lessons</a> or <a href="/free-trial">request a 3-day free trial</a> on an eligible plan. The Weekend plan is excluded and no card is needed.</p>
<h2>Questions about noon sakinah and tanween</h2>
<h3>What are the four rules of noon sakinah and tanween?</h3><p>Izhar (say the noon clearly), idgham (merge it into the next letter), iqlab (change it to a meem before ba) and ikhfa (hide it with a nasal sound). The letter that follows the noon or tanween decides which rule applies.</p>
<h3>Do the rules apply when I stop?</h3><p>No. The rules join one sound to the next. If you stop at the end of a word, there is no next letter: a noon sakinah is read plainly and a tanween is dropped. The exception is a fathah tanween, which becomes a long a, or a plain h when it is on the round letter ta.</p>
<h3>What is the difference between idgham and ikhfa?</h3><p>In idgham the noon disappears into the next letter, which usually carries a shaddah. In ikhfa the noon is still there as a nasal sound, but the tongue does not touch the place where noon is made, and the next letter has no shaddah.</p>
<h3>Which rule should I learn first?</h3><p>Many teachers begin with izhar because it is the plainest: six letters and no nasal sound. Iqlab is also quick, since it has only one letter. Ikhfa takes longest, and it is also the rule you will meet most often.</p>
<h3>Is meem sakinah part of the same rules?</h3><p>No, it has three rules of its own: ikhfa shafawi before ba, idgham before another meem, and izhar before every other letter. They are easier once the noon rules are steady.</p>$h$,
  '/images/learning/blog-noon-sakinah-rules-r1-1200.webp', 'Chart of the four noon sakinah and tanween rules, izhar, idgham, iqlab and ikhfa, with the Arabic letters for each',
  'Tajweed', array['Tajweed','Noon Sakinah','Tanween'], 'Online Quran College', 6, 'published',
  'Noon Sakinah Rules: Izhar, Idgham, Iqlab, Ikhfa', 'The four noon sakinah and tanween rules in one table: izhar, idgham, iqlab and ikhfa, with their letters, Quran examples and the signs on the page.', 'noon sakinah rules', now()
where not exists (select 1 from public.blog_posts where slug = 'noon-sakinah-and-tanween-rules');

insert into public.blog_posts (slug, locale, title, excerpt, body_html, cover_url, cover_alt, category, tags, author_name, reading_minutes, status, seo_title, seo_description, seo_focus_keyword, published_at)
select 'ikhfa-letters', 'en', 'Ikhfa Letters: All 15 with Quran Examples',
  'All 15 ikhfa letters with an example after noon sakinah and after tanween, how to hold the sound, and the mistakes teachers hear most.',
  $h$<p><strong>There are 15 ikhfa letters: <span lang="ar" dir="rtl">ت ث ج د ذ ز س ش ص ض ط ظ ف ق ك</span>.</strong> When one of them follows a noon sakinah (<span lang="ar" dir="rtl">نْ</span>) or a tanween, you hide the noon. You do not say it clearly and you do not merge it. You keep a soft nasal sound for about two counts while your mouth gets ready for the next letter.</p>
<h2>What does ikhfa mean?</h2>
<p><em>Ikhfa</em> means hiding. The rule sits between two others: in izhar the noon is fully clear, and in idgham it disappears into the next letter. In ikhfa the tongue never reaches the place where noon is made, so all that is left of the noon is its nasal sound, the <em>ghunnah</em>.</p>
<p>You do not have to memorise the letters as a separate list. The six throat letters take izhar, the six letters of <span lang="ar" dir="rtl">يَرْمَلُونَ</span> take idgham and <span lang="ar" dir="rtl">ب</span> takes iqlab. Every letter that is left takes ikhfa. The full picture is in our guide to the <a href="/blog/noon-sakinah-and-tanween-rules">noon sakinah and tanween rules</a>.</p>
<h2>All 15 letters with examples</h2>
<p>Each row shows the rule once with a noon and once with a tanween, plus how many times that letter causes ikhfa in the Quran. We counted these from the Hafs text, reading on from word to word within each ayah.</p>
<table><thead><tr><th scope="col">Letter</th><th scope="col">After noon sakinah</th><th scope="col">After tanween</th><th scope="col">Times</th></tr></thead><tbody>
<tr><td><span lang="ar" dir="rtl">ت</span></td><td><span lang="ar" dir="rtl">كُنتُم</span> (83:17)</td><td><span lang="ar" dir="rtl">جَنَّـٰتٌ تَجْرِي</span> (85:11)</td><td>1,092</td></tr>
<tr><td><span lang="ar" dir="rtl">ث</span></td><td><span lang="ar" dir="rtl">وَٱلْأُنثَىٰٓ</span> (92:3)</td><td><span lang="ar" dir="rtl">مَآءً ثَجَّاجًا</span> (78:14)</td><td>108</td></tr>
<tr><td><span lang="ar" dir="rtl">ج</span></td><td><span lang="ar" dir="rtl">مِن جُوعٍ</span> (88:7)</td><td><span lang="ar" dir="rtl">حُبًّا جَمًّا</span> (89:20)</td><td>125</td></tr>
<tr><td><span lang="ar" dir="rtl">د</span></td><td><span lang="ar" dir="rtl">عِندَ</span> (81:20)</td><td><span lang="ar" dir="rtl">دَكًّا دَكًّا</span> (89:21)</td><td>406</td></tr>
<tr><td><span lang="ar" dir="rtl">ذ</span></td><td><span lang="ar" dir="rtl">مُنذِرُ</span> (79:45)</td><td><span lang="ar" dir="rtl">يَتِيمًا ذَا</span> (90:15)</td><td>180</td></tr>
<tr><td><span lang="ar" dir="rtl">ز</span></td><td><span lang="ar" dir="rtl">أَنزَلْنَٰهُ</span> (97:1)</td><td><span lang="ar" dir="rtl">نَفْسًا زَكِيَّةً</span> (18:74)</td><td>248</td></tr>
<tr><td><span lang="ar" dir="rtl">س</span></td><td><span lang="ar" dir="rtl">ٱلْإِنسَٰنَ</span> (95:4)</td><td><span lang="ar" dir="rtl">قَوْلًا سَدِيدًا</span> (4:9)</td><td>262</td></tr>
<tr><td><span lang="ar" dir="rtl">ش</span></td><td><span lang="ar" dir="rtl">مِن شَرِّ</span> (113:2)</td><td><span lang="ar" dir="rtl">سَبْعًا شِدَادًا</span> (78:12)</td><td>215</td></tr>
<tr><td><span lang="ar" dir="rtl">ص</span></td><td><span lang="ar" dir="rtl">فَٱنصَبْ</span> (94:7)</td><td><span lang="ar" dir="rtl">صَفًّا صَفًّا</span> (89:22)</td><td>107</td></tr>
<tr><td><span lang="ar" dir="rtl">ض</span></td><td><span lang="ar" dir="rtl">مِن ضَرِيعٍ</span> (88:6)</td><td><span lang="ar" dir="rtl">مَعِيشَةً ضَنكًا</span> (20:124)</td><td>32</td></tr>
<tr><td><span lang="ar" dir="rtl">ط</span></td><td><span lang="ar" dir="rtl">عَن طَبَقٍ</span> (84:19)</td><td><span lang="ar" dir="rtl">صَعِيدًا طَيِّبًا</span> (4:43)</td><td>79</td></tr>
<tr><td><span lang="ar" dir="rtl">ظ</span></td><td><span lang="ar" dir="rtl">يَنظُرُ</span> (78:40)</td><td><span lang="ar" dir="rtl">ظِلًّا ظَلِيلًا</span> (4:57)</td><td>121</td></tr>
<tr><td><span lang="ar" dir="rtl">ف</span></td><td><span lang="ar" dir="rtl">يُنفَخُ</span> (78:18)</td><td><span lang="ar" dir="rtl">عُمْيٌ فَهُمْ</span> (2:18)</td><td>1,081</td></tr>
<tr><td><span lang="ar" dir="rtl">ق</span></td><td><span lang="ar" dir="rtl">أَنقَضَ</span> (94:3)</td><td><span lang="ar" dir="rtl">كُتُبٌ قَيِّمَةٌ</span> (98:3)</td><td>538</td></tr>
<tr><td><span lang="ar" dir="rtl">ك</span></td><td><span lang="ar" dir="rtl">عَنكَ</span> (94:2)</td><td><span lang="ar" dir="rtl">كِرَامًا كَٰتِبِينَ</span> (82:11)</td><td>706</td></tr>
</tbody></table>
<p>That is 5,300 places in all, more than any other noon rule. Four letters, <span lang="ar" dir="rtl">ت ف ك ق</span>, account for almost two thirds of them. If your time is short, practise those four first.</p>
<h2>How to pronounce ikhfa</h2>
<ol>
<li>Say the vowel before the noon.</li>
<li>Move your tongue and lips towards the <em>next</em> letter, not towards noon.</li>
<li>Let the sound come through the nose for about two counts.</li>
<li>Release into the next letter without a gap.</li>
</ol>
<p>A simple test: hold the nasal sound and pinch your nose. If the sound stops, it was coming from the nose, as it should.</p>
<h3>Why ikhfa sounds different before different letters</h3>
<p>The closer the next letter is to the place of noon, the less of the noon you hear.</p>
<ul>
<li><strong>Closest:</strong> <span lang="ar" dir="rtl">ط د ت</span>. The nasal sound is short and close to the next letter, as in <span lang="ar" dir="rtl">عِندَ</span> (81:20).</li>
<li><strong>Farthest:</strong> <span lang="ar" dir="rtl">ق ك</span>. More of the noon is heard, as in <span lang="ar" dir="rtl">عَنكَ</span> (94:2).</li>
<li><strong>In between:</strong> the other ten letters.</li>
</ul>
<h3>Heavy and light ikhfa</h3>
<p>The nasal sound copies the letter after it. Before the heavy letters <span lang="ar" dir="rtl">ص ض ط ظ ق</span> it is full and heavy, as in <span lang="ar" dir="rtl">فَٱنصَبْ</span> (94:7). Before the other ten it stays light, as in <span lang="ar" dir="rtl">يُنفَخُ</span> (78:18). If you are not sure which letters are heavy, see the <a href="/blog/heavy-letters-in-arabic">heavy letters chart</a>.</p>
<h2>Mistakes teachers hear most</h2>
<ul>
<li><strong>A clear noon first.</strong> The tongue touches the roof of the mouth, so <span lang="ar" dir="rtl">مِن شَرِّ</span> turns into izhar with a pause after it.</li>
<li><strong>An added vowel or <em>ng</em>.</strong> English speakers often use the <em>ng</em> of <em>sing</em> before every letter. It is close before <span lang="ar" dir="rtl">ق</span> and <span lang="ar" dir="rtl">ك</span>, but wrong before letters such as <span lang="ar" dir="rtl">ت</span> or <span lang="ar" dir="rtl">س</span>.</li>
<li><strong>No length.</strong> Without the two counts, the rule disappears.</li>
<li><strong>Stretching the vowel instead.</strong> The length belongs to the nasal sound, not to the vowel before it.</li>
</ul>
<h2>Ikhfa of meem is a different rule</h2>
<p>When a <em>meem</em> sakinah is followed by <span lang="ar" dir="rtl">ب</span>, it is also hidden with a nasal sound: <span lang="ar" dir="rtl">تَرْمِيهِم بِحِجَارَةٍ</span> (105:4). This is called ikhfa shafawi, because it is made with the lips. It has one letter, not fifteen.</p>
<h2>A short practice plan</h2>
<ol>
<li><strong>Days 1 and 2:</strong> <span lang="ar" dir="rtl">ت ف ك ق</span>, one example each, ten slow repetitions.</li>
<li><strong>Days 3 and 4:</strong> <span lang="ar" dir="rtl">د ذ ز س ش</span> and then <span lang="ar" dir="rtl">ث ج</span>.</li>
<li><strong>Day 5:</strong> the heavy group, <span lang="ar" dir="rtl">ص ض ط ظ ق</span>.</li>
<li><strong>Day 6:</strong> read Surah Al-Infitar (82) or Al-Fajr (89) and mark each ikhfa before you start.</li>
<li><strong>Day 7:</strong> record one page and bring it to your lesson.</li>
</ol>
<p>Ikhfa is hard to judge alone, because the difference is a matter of where the tongue is and where the sound comes out. In live one-to-one <a href="/courses/tajweed">Tajweed lessons</a> a teacher can hear it and correct it on the spot. <a href="/free-trial">Request a 3-day free trial</a> on an eligible plan; the Weekend plan is excluded and no card is needed. If you are still learning to join letters, begin with <a href="/courses/noorani-qaida">Noorani Qaida</a>.</p>
<h2>Questions about ikhfa letters</h2>
<h3>How many ikhfa letters are there?</h3><p>There are 15: ta, tha, jim, dal, dhal, zay, sin, shin, ṣad, ḍad, ṭa, ẓa, fa, qaf and kaf. They are the letters left over after the letters of izhar, idgham and iqlab are taken out.</p>
<h3>How long do you hold ikhfa?</h3><p>About two counts, the same as other nasal sounds of this kind. A count is usually described as the time it takes to open or close one finger at a relaxed pace. Your teacher will match it to the speed of your recitation.</p>
<h3>What is the difference between ikhfa and idgham?</h3><p>In idgham the noon merges into the next letter, which is then doubled. In ikhfa nothing is doubled. The noon is replaced by a nasal sound, and the next letter is said normally.</p>
<h3>Does ikhfa happen inside a word as well as between words?</h3><p>Yes. A noon sakinah can meet an ikhfa letter inside one word, as in kuntum, or across two words, as in min sharri. Tanween comes only at the end of a word, so with tanween it is always across two words.</p>
<h3>Can children learn ikhfa?</h3><p>Yes, once they read joined words comfortably. Many children copy the sound correctly before they can explain the rule, so listening and repeating works better at first than memorising fifteen letters.</p>$h$,
  '/images/learning/blog-ikhfa-letters-r1-1200.webp', 'Chart of the 15 ikhfa letters in Arabic, arranged in three rows of five',
  'Tajweed', array['Tajweed','Ikhfa','Noon Sakinah'], 'Online Quran College', 5, 'published',
  '15 Ikhfa Letters with Quran Examples and a Chart', 'All 15 ikhfa letters with Quran examples for each, how to hold the nasal sound, heavy and light ikhfa, common mistakes and a one-week practice plan.', 'ikhfa letters', now()
where not exists (select 1 from public.blog_posts where slug = 'ikhfa-letters');

insert into public.blog_posts (slug, locale, title, excerpt, body_html, cover_url, cover_alt, category, tags, author_name, reading_minutes, status, seo_title, seo_description, seo_focus_keyword, published_at)
select 'quran-stop-signs', 'en', 'Quran Stop Signs: What Each Waqf Symbol Means',
  'What the small signs above the line tell you to do, with a chart, a worked example on Ayat al-Kursi and the extra signs in South Asian copies.',
  $h$<p><strong>The small signs above the line in the Quran tell you where to stop and where to keep reading.</strong> <span lang="ar" dir="rtl">م</span> means stop, <span lang="ar" dir="rtl">لا</span> means do not stop, <span lang="ar" dir="rtl">ج</span> means either is fine, <span lang="ar" dir="rtl">صلى</span> means it is better to continue and <span lang="ar" dir="rtl">قلى</span> means it is better to stop. Three dots that appear twice, ∴ ∴, mean you may stop at one place or the other, but not at both.</p>
<h2>The main stop signs</h2>
<p>These are the signs in copies that follow the Madinah print, which is also the text used by many Quran apps. We counted how often each one appears in the Hafs text we use.</p>
<table><thead><tr><th scope="col">Sign</th><th scope="col">What it tells you</th><th scope="col">Times it appears</th></tr></thead><tbody>
<tr><td><span lang="ar" dir="rtl">م</span></td><td><strong>Stop.</strong> Reading on could join two statements that must be kept apart.</td><td>21</td></tr>
<tr><td><span lang="ar" dir="rtl">قلى</span></td><td><strong>Better to stop</strong>, though you may continue.</td><td>511</td></tr>
<tr><td><span lang="ar" dir="rtl">ج</span></td><td><strong>Your choice.</strong> Stopping and continuing are equal.</td><td>2,083</td></tr>
<tr><td><span lang="ar" dir="rtl">صلى</span></td><td><strong>Better to continue</strong>, though you may stop.</td><td>1,651</td></tr>
<tr><td>∴ ∴</td><td><strong>Stop at one, not both.</strong> The two places are a pair.</td><td>3 pairs</td></tr>
<tr><td><span lang="ar" dir="rtl">لا</span></td><td><strong>Do not stop here</strong> and start again from the next word.</td><td>None in this text; common in South Asian copies</td></tr>
<tr><td><span lang="ar" dir="rtl">س</span></td><td><strong>A tiny pause without breathing</strong>, called saktah.</td><td>4 set places</td></tr>
</tbody></table>
<h2>Why stopping in the right place matters</h2>
<p>A stop can change what a listener understands. Look at the end of <span lang="ar" dir="rtl">إِنَّمَا يَسْتَجِيبُ ٱلَّذِينَ يَسْمَعُونَۘ</span> (6:36), where there is a <span lang="ar" dir="rtl">م</span>. The ayah first says that only those who listen respond. It then begins a new statement about the dead, whom Allah will raise. Read straight through, the two groups sound like one. The sign keeps them apart.</p>
<p>The 21 places with this sign are 2:26, 2:118, 2:212, 2:253, 3:181, 4:118, 4:171, 5:2, 5:51, 5:64, 5:73, 6:20, 6:36, 6:124, 7:148, 10:65, 11:20, 28:88, 29:26, 36:76 and 54:6. That is few enough to learn, and a good exercise with a teacher.</p>
<h2>Try it with Ayat al-Kursi</h2>
<p>Ayat al-Kursi (2:255) is long, and it carries eight signs. Here it is, divided where the signs fall.</p>
<table><thead><tr><th scope="col">Read this far</th><th scope="col">What the sign says</th></tr></thead><tbody>
<tr><td><span lang="ar" dir="rtl">ٱللَّهُ لَآ إِلَٰهَ إِلَّا هُوَ ٱلْحَيُّ ٱلْقَيُّومُۚ</span></td><td><span lang="ar" dir="rtl">ج</span>: stop or continue</td></tr>
<tr><td><span lang="ar" dir="rtl">لَا تَأْخُذُهُۥ سِنَةٌ وَلَا نَوْمٌۚ</span></td><td><span lang="ar" dir="rtl">ج</span>: stop or continue</td></tr>
<tr><td><span lang="ar" dir="rtl">لَّهُۥ مَا فِي ٱلسَّمَٰوَٰتِ وَمَا فِي ٱلْأَرْضِۗ</span></td><td><span lang="ar" dir="rtl">قلى</span>: better to stop</td></tr>
<tr><td><span lang="ar" dir="rtl">مَن ذَا ٱلَّذِي يَشْفَعُ عِندَهُۥٓ إِلَّا بِإِذْنِهِۦۚ</span></td><td><span lang="ar" dir="rtl">ج</span>: stop or continue</td></tr>
<tr><td><span lang="ar" dir="rtl">يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْۖ</span></td><td><span lang="ar" dir="rtl">صلى</span>: better to continue</td></tr>
<tr><td><span lang="ar" dir="rtl">وَلَا يُحِيطُونَ بِشَيْءٍ مِّنْ عِلْمِهِۦٓ إِلَّا بِمَا شَآءَۚ</span></td><td><span lang="ar" dir="rtl">ج</span>: stop or continue</td></tr>
<tr><td><span lang="ar" dir="rtl">وَسِعَ كُرْسِيُّهُ ٱلسَّمَٰوَٰتِ وَٱلْأَرْضَۖ</span></td><td><span lang="ar" dir="rtl">صلى</span>: better to continue</td></tr>
<tr><td><span lang="ar" dir="rtl">وَلَا يَـُٔودُهُۥ حِفْظُهُمَاۚ</span></td><td><span lang="ar" dir="rtl">ج</span>: stop or continue</td></tr>
<tr><td><span lang="ar" dir="rtl">وَهُوَ ٱلْعَلِيُّ ٱلْعَظِيمُ</span></td><td>End of the ayah: stop</td></tr>
</tbody></table>
<p>With normal breath you can follow every sign. If your breath is short, use the <span lang="ar" dir="rtl">ج</span> and <span lang="ar" dir="rtl">قلى</span> places first.</p>
<h2>The three dots</h2>
<p>The clearest example comes at the start of the Quran: <span lang="ar" dir="rtl">ذَٰلِكَ ٱلْكِتَٰبُ لَا رَيْبَۛ فِيهِۛ هُدًى لِّلْمُتَّقِينَ</span> (2:2). You can stop after the word before the first dots, or after the word before the second dots. If you stop at both, the words between them are left hanging. The other two pairs are in 5:26 and 5:41.</p>
<h2>Saktah: a pause without a breath</h2>
<p>In the Hafs reading, by the route most printed copies follow, there are four places where you pause for a moment, keep your breath and carry on: the end of 18:1, then 36:52, 75:27 and 83:14. Some teachers also allow one between 69:28 and 69:29. A small <span lang="ar" dir="rtl">س</span> marks these places, or the word <span lang="ar" dir="rtl">سكتة</span> in South Asian copies. In 2:245 and 7:69 a small <span lang="ar" dir="rtl">س</span> over a <span lang="ar" dir="rtl">ص</span> means something else: say the letter as <em>sin</em>.</p>
<h2>Extra signs in South Asian copies</h2>
<p>Copies printed in Pakistan, India and Bangladesh use a longer list. Much of it goes back to the scholar al-Sajawandi, who lived in the sixth century after the Hijrah.</p>
<table><thead><tr><th scope="col">Sign</th><th scope="col">Usual meaning</th></tr></thead><tbody>
<tr><td><span lang="ar" dir="rtl">ط</span></td><td>Better to stop, even though the subject carries on.</td></tr>
<tr><td><span lang="ar" dir="rtl">ز</span></td><td>You may stop, but it is better to continue.</td></tr>
<tr><td><span lang="ar" dir="rtl">ص</span></td><td>Stop only if you need a breath.</td></tr>
<tr><td><span lang="ar" dir="rtl">ق</span></td><td>Some scholars stop here. Better to continue.</td></tr>
<tr><td><span lang="ar" dir="rtl">صل</span></td><td>Some continue here. Better to stop.</td></tr>
<tr><td><span lang="ar" dir="rtl">قف</span></td><td>Stop, where a reader might expect to go on.</td></tr>
<tr><td><span lang="ar" dir="rtl">وقفة</span></td><td>A pause slightly longer than saktah, without a breath.</td></tr>
</tbody></table>
<p>The wording differs slightly from one publisher to another. Most copies explain their own signs on a page at the back, and that page is the one to follow.</p>
<h2>What if you run out of breath?</h2>
<p>Everyone does. Stop at the end of a word, never in the middle of one. Then go back a word or a few words and start again from a place where the meaning is complete, so that the sentence is heard as a whole. Do not restart from a word that makes no sense by itself.</p>
<p>Two more basics help:</p>
<ul>
<li><strong>How to stop.</strong> The last letter usually takes a sukoon: <span lang="ar" dir="rtl">ٱلْعَٰلَمِينَ</span> (1:2) ends with a plain <em>n</em>. If that letter is one of the five <a href="/blog/qalqalah-letters">qalqalah letters</a>, let it echo.</li>
<li><strong>The end of an ayah.</strong> Umm Salamah described the Prophet, peace be upon him, pausing after each ayah of Al-Fatihah (Sunan Abi Dawud 4001; Jami` at-Tirmidhi 2927). Al-Albani graded the report authentic, while al-Tirmidhi noted a gap in this chain. Many scholars prefer a stop at every ayah. Others go by meaning when a sentence runs on. Follow the method you are being taught.</li>
</ul>
<h2>Do not mix these up</h2>
<p>A small <span lang="ar" dir="rtl">م</span> can mean two things. Above the space after a word, it is the stop sign. Attached to a noon or in place of a second tanween mark, it shows iqlab, where the noon turns into a meem before <span lang="ar" dir="rtl">ب</span>. Our <a href="/blog/noon-sakinah-and-tanween-rules">noon sakinah guide</a> explains that one.</p>
<h2>How to practise</h2>
<ol>
<li>Take one page you already read well. Find every sign before you begin and say its meaning aloud.</li>
<li>Read the page, stopping only at <span lang="ar" dir="rtl">م</span>, <span lang="ar" dir="rtl">قلى</span> and the ends of ayahs.</li>
<li>Read it again and add a stop at <span lang="ar" dir="rtl">ج</span> only where you need a breath.</li>
<li>Look up the translation of one ayah and see why the sign is where it is.</li>
</ol>
<p>Breath and stopping are easier to correct live, because a teacher hears where the meaning breaks. You can work on this in our <a href="/courses/tajweed">Tajweed lessons</a> or in <a href="/courses/quran-nazara">Quran reading classes</a>. <a href="/free-trial">Request a 3-day free trial</a> on an eligible plan; the Weekend plan is excluded and no card is needed.</p>
<h2>Questions about Quran stop signs</h2>
<h3>What does the small meem mean in the Quran?</h3><p>Above the space after a word, a small meem means you should stop there, because reading on could mix two separate statements. There are 21 of these in the Madinah text. A tiny meem attached to a noon or a tanween is different: it shows that the noon is read as a meem before ba.</p>
<h3>What does the small jeem mean?</h3><p>It means stopping and continuing are equally acceptable. It is by far the most common sign, so use it to manage your breath.</p>
<h3>What do three dots in the Quran mean?</h3><p>They come in pairs. You may stop at the first set or at the second set, but not at both, because the words between them belong to one side or the other.</p>
<h3>Is it a sin to miss a stop sign?</h3><p>The signs were added by scholars to help readers, and an honest slip while learning is not treated like a deliberate change of meaning. Deliberately stopping where the meaning becomes wrong is a serious matter. For a ruling about your own situation, ask a qualified scholar.</p>
<h3>Why does my Quran have different signs from the app?</h3><p>Printing traditions differ. South Asian copies use a longer list of signs than copies based on the Madinah print. The words of the Quran are the same. Learn the list printed in the copy you read from every day.</p>$h$,
  '/images/learning/blog-quran-stop-signs-r1-1200.webp', 'Chart of six Quran stop signs with their meanings: stop, do not stop, stop or continue, better to continue, better to stop, and three dots',
  'Tajweed', array['Tajweed','Waqf','Quran reading'], 'Online Quran College', 6, 'published',
  'Quran Stop Signs and Symbols: What Each One Means', 'What the small signs in the Quran mean: meem, jeem, laa, sala, qala and the three dots. With a chart, South Asian signs and an Ayat al-Kursi example.', 'quran stop signs', now()
where not exists (select 1 from public.blog_posts where slug = 'quran-stop-signs');

insert into public.blog_posts (slug, locale, title, excerpt, body_html, cover_url, cover_alt, category, tags, author_name, reading_minutes, status, seo_title, seo_description, seo_focus_keyword, published_at)
select 'heavy-letters-in-arabic', 'en', 'Heavy Letters in Arabic: The Seven Tafkheem Letters',
  'The seven letters that are always heavy, pairs of Quran words that only one letter separates, and simple rules for ra and the lam in Allah.',
  $h$<p><strong>Seven Arabic letters are always heavy: <span lang="ar" dir="rtl">خ ص ض غ ط ق ظ</span>.</strong> You say them with the back of the tongue raised, so the sound fills the mouth. Two more letters change: <span lang="ar" dir="rtl">ر</span> is heavy or light depending on its vowel, and <span lang="ar" dir="rtl">ل</span> is heavy only in the name <em>Allah</em>, and then only after certain vowels. Every other letter is light.</p>
<h2>What does tafkheem mean?</h2>
<p><em>Tafkheem</em> means making a letter full or heavy. Its opposite, <em>tarqeeq</em>, means keeping it thin or light. The seven heavy letters are collected in the phrase <span lang="ar" dir="rtl">خُصَّ ضَغْطٍ قِظْ</span> (<em>khuṣṣa ḍaghṭin qiẓ</em>). They are also called the letters of <em>isti'lā'</em>, which means rising, because the back of the tongue rises towards the roof of the mouth.</p>
<p>Heavy does not mean loud, and it does not mean rounding your lips. The change happens inside the mouth.</p>
<h2>The seven heavy letters with examples</h2>
<table><thead><tr><th scope="col">Letter</th><th scope="col">Example</th><th scope="col">Light letter it is confused with</th></tr></thead><tbody>
<tr><td><span lang="ar" dir="rtl">خ</span> (kha)</td><td><span lang="ar" dir="rtl">خَلَقَ</span> (96:1)</td><td><span lang="ar" dir="rtl">ح</span> or <span lang="ar" dir="rtl">ه</span></td></tr>
<tr><td><span lang="ar" dir="rtl">ص</span> (ṣad)</td><td><span lang="ar" dir="rtl">ٱلصِّرَٰطَ</span> (1:6)</td><td><span lang="ar" dir="rtl">س</span></td></tr>
<tr><td><span lang="ar" dir="rtl">ض</span> (ḍad)</td><td><span lang="ar" dir="rtl">ٱلضَّآلِّينَ</span> (1:7)</td><td><span lang="ar" dir="rtl">د</span></td></tr>
<tr><td><span lang="ar" dir="rtl">غ</span> (ghayn)</td><td><span lang="ar" dir="rtl">غَيْرِ</span> (1:7)</td><td><span lang="ar" dir="rtl">ع</span>, or the English <em>g</em></td></tr>
<tr><td><span lang="ar" dir="rtl">ط</span> (ṭa)</td><td><span lang="ar" dir="rtl">صِرَٰطَ</span> (1:7)</td><td><span lang="ar" dir="rtl">ت</span></td></tr>
<tr><td><span lang="ar" dir="rtl">ق</span> (qaf)</td><td><span lang="ar" dir="rtl">ٱلْمُسْتَقِيمَ</span> (1:6)</td><td><span lang="ar" dir="rtl">ك</span></td></tr>
<tr><td><span lang="ar" dir="rtl">ظ</span> (ẓa)</td><td><span lang="ar" dir="rtl">ظَهْرَكَ</span> (94:3)</td><td><span lang="ar" dir="rtl">ذ</span> or <span lang="ar" dir="rtl">ز</span></td></tr>
</tbody></table>
<h2>Why one thin letter can change a word</h2>
<p>These pairs are all words from the Quran. Only the weight of one letter separates them.</p>
<table><thead><tr><th scope="col">Heavy</th><th scope="col">Light</th></tr></thead><tbody>
<tr><td><span lang="ar" dir="rtl">قَلْبٌ</span> (50:37), a heart</td><td><span lang="ar" dir="rtl">كَلْبُهُمْ</span> (18:22), their dog</td></tr>
<tr><td><span lang="ar" dir="rtl">طِينٍ</span> (32:7), clay</td><td><span lang="ar" dir="rtl">وَٱلتِّينِ</span> (95:1), by the fig</td></tr>
<tr><td><span lang="ar" dir="rtl">وَعَصَىٰ</span> (79:21), and he disobeyed</td><td><span lang="ar" dir="rtl">عَسَىٰ</span> (17:8), perhaps</td></tr>
<tr><td><span lang="ar" dir="rtl">ضَلَّ</span> (18:104), was lost</td><td><span lang="ar" dir="rtl">دَلَّهُمْ</span> (34:14), showed them</td></tr>
<tr><td><span lang="ar" dir="rtl">مَحْظُورًا</span> (17:20), restricted</td><td><span lang="ar" dir="rtl">مَحْذُورًا</span> (17:57), feared</td></tr>
</tbody></table>
<p>Read each pair aloud and record it. If both sides sound the same, that letter is the one to work on first.</p>
<h2>How heavy is heavy?</h2>
<p>All seven are heavy with every vowel, but not equally. Teachers commonly describe five steps, from strongest to weakest.</p>
<ol>
<li>With a fathah followed by alif, as in <span lang="ar" dir="rtl">قَالَ</span> (5:119).</li>
<li>With a fathah alone, as in <span lang="ar" dir="rtl">خَلَقَ</span> (96:1).</li>
<li>With a dammah, as in <span lang="ar" dir="rtl">قُلْ</span> (112:1).</li>
<li>With a sukoon, as in <span lang="ar" dir="rtl">أَطْعَمَهُم</span> (106:4).</li>
<li>With a kasrah, as in <span lang="ar" dir="rtl">قِبْلَتِهِمُ</span> (2:142). Here the letter is at its lightest, but it must not become a light letter.</li>
</ol>
<p>Four of the seven, <span lang="ar" dir="rtl">ص ض ط ظ</span>, are stronger than the rest, because more of the tongue presses towards the roof of the mouth. <span lang="ar" dir="rtl">ط</span> is usually counted as the strongest of all.</p>
<h2>When is ra heavy?</h2>
<p>Look at the vowel on <span lang="ar" dir="rtl">ر</span>. If it has a sukoon, look at what comes before it.</p>
<table><thead><tr><th scope="col">Ra</th><th scope="col">Sound</th><th scope="col">Example</th></tr></thead><tbody>
<tr><td>Has a fathah or dammah</td><td>Heavy</td><td><span lang="ar" dir="rtl">رَبِّ</span> (1:2), <span lang="ar" dir="rtl">رُوَيْدًا</span> (86:17)</td></tr>
<tr><td>Has a kasrah</td><td>Light</td><td><span lang="ar" dir="rtl">رِحْلَةَ</span> (106:2)</td></tr>
<tr><td>Has a sukoon after a fathah or dammah</td><td>Heavy</td><td><span lang="ar" dir="rtl">وَٱلْأَرْضِ</span> (91:6), <span lang="ar" dir="rtl">قُرْءَانٌ</span> (85:21)</td></tr>
<tr><td>Has a sukoon after a kasrah in the same word</td><td>Light</td><td><span lang="ar" dir="rtl">وَفِرْعَوْنَ</span> (89:10)</td></tr>
<tr><td>The same, but a heavy letter follows it in the word</td><td>Heavy</td><td><span lang="ar" dir="rtl">قِرْطَاسٍ</span> (6:7), <span lang="ar" dir="rtl">لَبِٱلْمِرْصَادِ</span> (89:14)</td></tr>
<tr><td>Has a sukoon after a joining hamzah at the start</td><td>Heavy</td><td><span lang="ar" dir="rtl">ٱرْجِعِيٓ</span> (89:28)</td></tr>
</tbody></table>
<p>One word is read both ways: <span lang="ar" dir="rtl">فِرْقٍ</span> (26:63). The heavy letter after the <span lang="ar" dir="rtl">ر</span> has a kasrah, which weakens it, so scholars accept heavy or light.</p>
<p><strong>When you stop on <span lang="ar" dir="rtl">ر</span>,</strong> its own vowel is dropped, so look back. After a fathah or dammah it is heavy, as in <span lang="ar" dir="rtl">ٱلْكَوْثَرَ</span> (108:1). After a kasrah or a <em>ya</em> with a sukoon it is light, as in <span lang="ar" dir="rtl">لَّخَبِيرٌ</span> (100:11). If the letter in between has a sukoon too, go back one more step: <span lang="ar" dir="rtl">ٱلْقَدْرِ</span> (97:1) is heavy, because the <span lang="ar" dir="rtl">ق</span> before it has a fathah. A few words have more than one accepted way, and those are best learned with a teacher.</p>
<h2>When is lam heavy?</h2>
<p>Only in the name of Allah, and only when the sound just before it is a fathah or dammah.</p>
<ul>
<li><strong>Heavy:</strong> <span lang="ar" dir="rtl">قَالَ ٱللَّهُ</span> (5:119) and <span lang="ar" dir="rtl">عَبْدُ ٱللَّهِ</span> (19:30).</li>
<li><strong>Light:</strong> <span lang="ar" dir="rtl">بِسْمِ ٱللَّهِ</span> (1:1) and <span lang="ar" dir="rtl">لِلَّهِ</span> (1:2), because a kasrah comes first.</li>
<li><strong>Starting with the name itself:</strong> heavy, as in <span lang="ar" dir="rtl">ٱللَّهُ</span> (112:2).</li>
</ul>
<p>Every other lam is light, including the lam in <span lang="ar" dir="rtl">ٱلْحَمْدُ</span> (1:2).</p>
<h2>What about alif?</h2>
<p>Alif has no weight of its own. It copies the letter before it: heavy in <span lang="ar" dir="rtl">قَالَ</span> (5:119), light in <span lang="ar" dir="rtl">كَانَ</span> (50:37). The nasal sound of <a href="/blog/ikhfa-letters">ikhfa</a> does the opposite and copies the letter after it.</p>
<h2>Common mistakes</h2>
<ul>
<li><strong>Heavy letters that go thin before a kasrah.</strong> In <span lang="ar" dir="rtl">ٱلْمُسْتَقِيمَ</span> (1:6) the qaf has a kasrah, and many learners slip into <span lang="ar" dir="rtl">ك</span>.</li>
<li><strong>Light letters that catch the weight.</strong> In <span lang="ar" dir="rtl">مَخْمَصَةٍ</span> (5:3) the kha and ṣad are heavy, but both meems should stay light.</li>
<li><strong>Rounding the lips.</strong> This adds a <em>w</em> sound. Keep the lips relaxed and raise the back of the tongue.</li>
<li><strong>Making every ra heavy.</strong> Check <span lang="ar" dir="rtl">رِحْلَةَ</span> (106:2): the ra is light.</li>
</ul>
<h2>A ten-minute drill</h2>
<ol>
<li>Say each heavy letter next to its light partner: <span lang="ar" dir="rtl">ص</span> / <span lang="ar" dir="rtl">س</span>, <span lang="ar" dir="rtl">ط</span> / <span lang="ar" dir="rtl">ت</span>, <span lang="ar" dir="rtl">ض</span> / <span lang="ar" dir="rtl">د</span>, <span lang="ar" dir="rtl">ق</span> / <span lang="ar" dir="rtl">ك</span>, <span lang="ar" dir="rtl">ظ</span> / <span lang="ar" dir="rtl">ذ</span>.</li>
<li>Read Surah Al-Fatihah slowly and point to every heavy letter. Five of the seven are in it. Only <span lang="ar" dir="rtl">خ</span> and <span lang="ar" dir="rtl">ظ</span> are missing.</li>
<li>Read the five pairs in the table above and record them.</li>
<li>Pick one line you know well and check every <span lang="ar" dir="rtl">ر</span> with the ra table.</li>
</ol>
<p>For where each letter is formed, see the <a href="/blog/makharij-explained-for-beginners">makharij chart</a>. Two of the heavy letters, <span lang="ar" dir="rtl">ق</span> and <span lang="ar" dir="rtl">ط</span>, are also <a href="/blog/qalqalah-letters">qalqalah letters</a>, so the two topics fit well together. If you are still learning the alphabet, <a href="/courses/noorani-qaida">Noorani Qaida</a> covers heavy and light letters from the first lessons.</p>
<p>Most learners cannot hear their own thin <span lang="ar" dir="rtl">ص</span> or <span lang="ar" dir="rtl">ط</span> until someone points it out. A teacher can do that in the first lesson. See our <a href="/courses/tajweed">Tajweed lessons</a> or <a href="/free-trial">request a 3-day free trial</a> on an eligible plan; the Weekend plan is excluded and no card is needed.</p>
<h2>Questions about heavy letters in Arabic</h2>
<h3>What are the 7 heavy letters in Arabic?</h3><p>Kha, ṣad, ḍad, ghayn, ṭa, qaf and ẓa. They are heavy with every vowel. They are collected in the phrase khuṣṣa ḍaghṭin qiẓ.</p>
<h3>Is ra a heavy or a light letter?</h3><p>It can be either. Ra is heavy with a fathah or dammah and light with a kasrah. With a sukoon, it follows the vowel before it, with a few exceptions such as a heavy letter coming straight after it in the same word.</p>
<h3>Why does the lam in Allah sound heavy?</h3><p>After a fathah or dammah, the lam in the name of Allah is read with a full, heavy sound. After a kasrah, as in bismillah, it is light. No other lam in the Quran is heavy in the Hafs reading.</p>
<h3>Are ḥa and ʿayn heavy letters?</h3><p>No. They come from the throat, which can make them feel strong, but both are light. Only kha and ghayn from that area are heavy.</p>
<h3>Do heavy letters matter outside the Quran?</h3><p>Yes. The same letters are heavy in standard Arabic speech, and they separate words there too. The detailed rules for ra and for the lam in Allah are part of Tajweed.</p>$h$,
  '/images/learning/blog-heavy-letters-r1-1200.webp', 'Chart of the seven heavy letters in Arabic, kha, sad, dad, ghayn, ta, qaf and za, plus ra and lam, which change',
  'Tajweed', array['Tajweed','Tafkheem','Makharij'], 'Online Quran College', 6, 'published',
  'Heavy Letters in Arabic: 7 Letters, Chart and Rules', 'The seven heavy letters in Arabic with word pairs from the Quran, how heavy each one should be, and when ra and the lam in Allah are heavy or light.', 'heavy letters in arabic', now()
where not exists (select 1 from public.blog_posts where slug = 'heavy-letters-in-arabic');

insert into public.blog_posts (slug, locale, title, excerpt, body_html, cover_url, cover_alt, category, tags, author_name, reading_minutes, status, seo_title, seo_description, seo_focus_keyword, published_at)
select 'how-many-juz-in-the-quran', 'en', 'How Many Juz Are in the Quran? All 30 Juz, Pages and Surahs',
  'There are 30 juz. See where each one starts, its name and page number, how juz, hizb and manzil differ, and how to finish the Quran in a month.',
  $h$<p><strong>There are 30 juz in the Quran.</strong> A juz is one of thirty parts of nearly equal length, made so that a reader can finish the whole Quran in a month. In the common 604-page Madinah print, a juz is about 20 pages. The Quran also has 114 surahs, and most surahs do not start where a juz starts.</p>
<h2>The 30 juz: where each one starts</h2>
<p>Many families know a juz by its first words. In South Asia it is also called a <em>para</em> or <em>sipara</em>. The page numbers are for the 604-page Madinah print, which many apps also use.</p>
<table><thead><tr><th scope="col">Juz</th><th scope="col">Known by its first words</th><th scope="col">Starts at</th><th scope="col">Page</th></tr></thead><tbody>
<tr><td>1</td><td><span lang="ar" dir="rtl">الٓمٓ</span><br>Alif Lam Mim</td><td>Al-Fatihah 1:1</td><td>1</td></tr>
<tr><td>2</td><td><span lang="ar" dir="rtl">سَيَقُولُ</span><br>Sayaqul</td><td>Al-Baqarah 2:142</td><td>22</td></tr>
<tr><td>3</td><td><span lang="ar" dir="rtl">تِلْكَ ٱلرُّسُلُ</span><br>Tilkar Rusul</td><td>Al-Baqarah 2:253</td><td>42</td></tr>
<tr><td>4</td><td><span lang="ar" dir="rtl">لَن تَنَالُواْ</span><br>Lan Tanalu</td><td>Al Imran 3:93</td><td>62</td></tr>
<tr><td>5</td><td><span lang="ar" dir="rtl">وَٱلْمُحْصَنَٰتُ</span><br>Wal Muhsanat</td><td>An-Nisa 4:24</td><td>82</td></tr>
<tr><td>6</td><td><span lang="ar" dir="rtl">لَّا يُحِبُّ ٱللَّهُ</span><br>La Yuhibbullah</td><td>An-Nisa 4:148</td><td>102</td></tr>
<tr><td>7</td><td><span lang="ar" dir="rtl">وَإِذَا سَمِعُواْ</span><br>Wa Idha Samiu</td><td>Al-Maidah 5:82</td><td>121</td></tr>
<tr><td>8</td><td><span lang="ar" dir="rtl">وَلَوْ أَنَّنَا</span><br>Wa Law Annana</td><td>Al-Anam 6:111</td><td>142</td></tr>
<tr><td>9</td><td><span lang="ar" dir="rtl">قَالَ ٱلْمَلَأُ</span><br>Qalal Mala</td><td>Al-Araf 7:88</td><td>162</td></tr>
<tr><td>10</td><td><span lang="ar" dir="rtl">وَٱعْلَمُوٓاْ</span><br>Wa Alamu</td><td>Al-Anfal 8:41</td><td>182</td></tr>
<tr><td>11</td><td><span lang="ar" dir="rtl">يَعْتَذِرُونَ</span><br>Yatadhirun</td><td>At-Tawbah 9:93</td><td>201</td></tr>
<tr><td>12</td><td><span lang="ar" dir="rtl">وَمَا مِن دَآبَّةٍ</span><br>Wa Ma Min Dabbah</td><td>Hud 11:6</td><td>222</td></tr>
<tr><td>13</td><td><span lang="ar" dir="rtl">وَمَآ أُبَرِّئُ</span><br>Wa Ma Ubarriu</td><td>Yusuf 12:53</td><td>242</td></tr>
<tr><td>14</td><td><span lang="ar" dir="rtl">رُّبَمَا</span><br>Rubama</td><td>Al-Hijr 15:1</td><td>262</td></tr>
<tr><td>15</td><td><span lang="ar" dir="rtl">سُبْحَٰنَ ٱلَّذِيٓ</span><br>Subhanalladhi</td><td>Al-Isra 17:1</td><td>282</td></tr>
<tr><td>16</td><td><span lang="ar" dir="rtl">قَالَ أَلَمْ</span><br>Qala Alam</td><td>Al-Kahf 18:75</td><td>302</td></tr>
<tr><td>17</td><td><span lang="ar" dir="rtl">ٱقْتَرَبَ</span><br>Iqtaraba</td><td>Al-Anbiya 21:1</td><td>322</td></tr>
<tr><td>18</td><td><span lang="ar" dir="rtl">قَدْ أَفْلَحَ</span><br>Qad Aflaha</td><td>Al-Muminun 23:1</td><td>342</td></tr>
<tr><td>19</td><td><span lang="ar" dir="rtl">وَقَالَ ٱلَّذِينَ</span><br>Wa Qalalladhina</td><td>Al-Furqan 25:21</td><td>362</td></tr>
<tr><td>20</td><td><span lang="ar" dir="rtl">أَمَّنْ خَلَقَ</span><br>Amman Khalaqa</td><td>An-Naml 27:56</td><td>382</td></tr>
<tr><td>21</td><td><span lang="ar" dir="rtl">ٱتْلُ مَآ أُوحِيَ</span><br>Utlu Ma Uhiya</td><td>Al-Ankabut 29:46</td><td>402</td></tr>
<tr><td>22</td><td><span lang="ar" dir="rtl">وَمَن يَقْنُتْ</span><br>Wa Man Yaqnut</td><td>Al-Ahzab 33:31</td><td>422</td></tr>
<tr><td>23</td><td><span lang="ar" dir="rtl">وَمَالِيَ</span><br>Wa Maliya</td><td>Ya-Sin 36:28</td><td>442</td></tr>
<tr><td>24</td><td><span lang="ar" dir="rtl">فَمَنْ أَظْلَمُ</span><br>Faman Azlamu</td><td>Az-Zumar 39:32</td><td>462</td></tr>
<tr><td>25</td><td><span lang="ar" dir="rtl">إِلَيْهِ يُرَدُّ</span><br>Ilayhi Yuraddu</td><td>Fussilat 41:47</td><td>482</td></tr>
<tr><td>26</td><td><span lang="ar" dir="rtl">حمٓ</span><br>Ha Mim</td><td>Al-Ahqaf 46:1</td><td>502</td></tr>
<tr><td>27</td><td><span lang="ar" dir="rtl">قَالَ فَمَا خَطْبُكُمْ</span><br>Qala Fama Khatbukum</td><td>Adh-Dhariyat 51:31</td><td>522</td></tr>
<tr><td>28</td><td><span lang="ar" dir="rtl">قَدْ سَمِعَ ٱللَّهُ</span><br>Qad Sami Allah</td><td>Al-Mujadilah 58:1</td><td>542</td></tr>
<tr><td>29</td><td><span lang="ar" dir="rtl">تَبَٰرَكَ ٱلَّذِي</span><br>Tabarakalladhi</td><td>Al-Mulk 67:1</td><td>562</td></tr>
<tr><td>30</td><td><span lang="ar" dir="rtl">عَمَّ</span><br>Amma</td><td>An-Naba 78:1</td><td>582</td></tr>
</tbody></table>
<h3>Why your copy may start a juz one ayah later</h3>
<p>The words of the Quran are the same everywhere, but the division marks were added later to help readers, and two traditions differ slightly. In many South Asian copies seven juz begin at a nearby ayah: juz 4 at 3:92, juz 7 at 5:83, juz 11 at 9:94, juz 14 at 15:2, juz 20 at 27:60, juz 21 at 29:45 and juz 23 at 36:22. For those seven, the names in the table are the first words of the South Asian start, because that is how most people know them.</p>
<h2>Juz, hizb, manzil and surah</h2>
<table><thead><tr><th scope="col">Division</th><th scope="col">How many</th><th scope="col">What it is for</th></tr></thead><tbody>
<tr><td>Surah</td><td>114</td><td>The chapters of the Quran, from 3 to 286 ayahs long</td></tr>
<tr><td>Juz</td><td>30</td><td>One part a day finishes the Quran in a month</td></tr>
<tr><td>Hizb</td><td>60</td><td>Half a juz, about 10 pages</td></tr>
<tr><td>Quarter of a hizb</td><td>240</td><td>About two and a half pages, a useful unit for memorising</td></tr>
<tr><td>Manzil</td><td>7</td><td>One part a day finishes the Quran in a week</td></tr>
<tr><td>Ayah</td><td>6,236</td><td>The verses, in the count used with the Hafs reading</td></tr>
</tbody></table>
<p>Some copies give a different total of ayahs. That is a difference in where verses are divided and numbered, not in the text.</p>
<h2>How many pages are in the Quran?</h2>
<p>The most common print, the 15-line Madinah copy, has <strong>604 pages</strong>. Most apps and memorisation plans use this number. Copies printed in South Asia often have 13, 15 or 16 lines on a page, so their totals are different. The text is the same. Only the size of the writing and the page changes.</p>
<h2>How many pages and surahs are in one juz?</h2>
<p>In the Madinah print almost every juz fills 20 pages. The first has 21 and the last has 23. The number of surahs changes a lot. Juz 2 is all Surah Al-Baqarah, while juz 30 holds 37 short surahs, from An-Naba (78) to An-Nas (114). That is why most children start with juz 30, often called <em>Juz Amma</em>.</p>
<h2>How to finish the Quran in 30 days</h2>
<p>Abdullah ibn Amr reported that the Prophet, peace be upon him, told him to recite the whole Quran in a month, and then allowed him to do it in seven days when he said he could do more (Sahih al-Bukhari 5054). A month is a good target for a steady reader.</p>
<table><thead><tr><th scope="col">Goal</th><th scope="col">Pages a day</th><th scope="col">Pages after each of the five prayers</th></tr></thead><tbody>
<tr><td>30 days</td><td>About 20</td><td>4</td></tr>
<tr><td>29 days, a short Ramadan</td><td>About 21</td><td>4, plus one extra page a day</td></tr>
<tr><td>60 days</td><td>About 10</td><td>2</td></tr>
<tr><td>100 days</td><td>About 6</td><td>1, plus one extra page a day</td></tr>
<tr><td>One year</td><td>Less than 2</td><td>One page in the morning and one in the evening is enough</td></tr>
</tbody></table>
<p>To know how long this takes <em>you</em>, time yourself on two pages at your normal speed. At two minutes a page, a juz takes about 40 minutes a day. At four minutes a page, it takes about 80. If that is too much, choose the 60-day row and keep your recitation correct. For Ramadan, our <a href="/blog/ramadan-quran-plan-for-families">Ramadan Quran plan for families</a> turns this into a daily timetable.</p>
<h2>Which juz should you memorise first?</h2>
<p>Most learners begin with juz 30. The surahs are short, they are heard in prayer every day, and each one gives a quick sense of progress. After that, some teachers go on to juz 29 and work backwards, and others move to juz 1. Either way works if old portions are revised every day. Our <a href="/courses/hifz-quran">Hifz classes</a> set the order with each student.</p>
<h2>A simple way to track your juz</h2>
<ol>
<li>Write the numbers 1 to 30 on one sheet and keep it in your copy of the Quran.</li>
<li>Cross out a number only when the whole juz is finished.</li>
<li>If you miss a day, do not double the next one. Spread the missed pages over three or four days.</li>
<li>Note one ayah from each juz that you want to understand better, and read its translation.</li>
</ol>
<p>If reading 20 pages feels out of reach because reading itself is slow, work on fluency first. A few months of <a href="/courses/quran-nazara">Quran reading lessons</a> can change how much you finish each day. <a href="/free-trial">Request a 3-day free trial</a> on an eligible plan; the Weekend plan is excluded and no card is needed.</p>
<h2>Questions about the juz of the Quran</h2>
<h3>How many juz are in the Quran?</h3><p>There are 30 juz. Each one is divided into two hizb, so there are 60 hizb in total.</p>
<h3>How many pages are in the Quran?</h3><p>604 pages in the 15-line Madinah print, which is the copy most apps follow. Other prints have a different number of pages because they put more or fewer lines on each one.</p>
<h3>How many pages is one juz?</h3><p>About 20 pages in the 604-page Madinah print. Copies with a different number of lines on a page have different page counts, so go by the juz marks in the margin.</p>
<h3>Which juz is Juz Amma?</h3><p>Juz Amma is juz 30, the last one. It takes its name from its first word and runs from Surah An-Naba (78) to Surah An-Nas (114).</p>
<h3>Is a juz the same as a para?</h3><p>Yes. Para and sipara are the names used in Pakistan, India and Bangladesh for the same thirty parts. A few of them start one or more ayahs away from the Madinah print.</p>
<h3>Did the juz divisions exist in the time of the Prophet?</h3><p>Reports describe companions dividing the Quran by whole surahs so that they could finish it in a week. The thirty equal parts and their marks in the margin came later, as a help for readers.</p>$h$,
  '/images/learning/blog-thirty-juz-r1-1200.webp', 'Grid numbered 1 to 30 showing the thirty juz of the Quran, with 114 surahs, 60 hizb and 604 pages noted below',
  'Learning', array['Juz','Quran reading','Ramadan'], 'Online Quran College', 6, 'published',
  'How Many Juz & Pages in the Quran? List of All 30', 'There are 30 juz and 604 pages in the common Madinah print of the Quran. See where each juz starts, its name and page, and how to finish in 30 days.', 'how many juz in the quran', now()
where not exists (select 1 from public.blog_posts where slug = 'how-many-juz-in-the-quran');

-- Ramadan plan: expected 2027 dates (Fiqh Council of North America calendar), a daily timetable and pages per day.
update public.blog_posts set title = 'Ramadan 2027 Quran Plan for Families: A Daily Schedule',
  excerpt = 'A daily Quran schedule for Ramadan 2027: expected dates, how many pages to read, realistic targets for children and adults, and how to move online lessons.',
  body_html = $h$<p>A Ramadan Quran plan works best when it is set before the month starts: one realistic daily target for each person, a fixed time that fits around the fast, and a lesson schedule your teacher knows about in advance. Ramadan 2027 is expected to begin on Monday 8 February, so January is the time to plan.</p>
<h2>Ramadan 2027 dates</h2>
<ul><li><strong>First fast:</strong> expected on Monday 8 February 2027.</li><li><strong>Eid al-Fitr:</strong> expected on Tuesday 9 March 2027.</li></ul>
<p>These dates come from calculated calendars. The actual start depends on moon sighting and can move by a day, and communities in one city sometimes begin on different days. Follow your local mosque. In Europe, North America and the UK the month falls in winter, with short days and early iftar. In Australia it falls in summer, with long, hot days.</p>
<h2>Why Ramadan and the Quran go together</h2>
<p>Allah describes Ramadan as the month "in which the Quran was revealed as guidance for mankind" (<a href="https://quran.com/2/185">Surah al-Baqarah 2:185</a>). Ibn Abbas reported that the angel Jibril used to meet the Prophet ﷺ every night of Ramadan to study the Quran with him (<a href="https://sunnah.com/bukhari:6">Sahih al-Bukhari 6</a>). Many families therefore want to read more in Ramadan. The aim of a plan is to turn that wish into something each person can keep up for a whole month.</p>
<h2>A daily Quran schedule for Ramadan</h2>
<p>Here is one way to divide a school day. Move the rows to fit your own prayer times.</p>
<table><thead><tr><th scope="col">Time</th><th scope="col">Adults</th><th scope="col">Children</th></tr></thead><tbody>
<tr><td>After suhoor and Fajr</td><td>4 to 8 pages, while the house is quiet</td><td>Weekends only. Sleep matters on school nights.</td></tr>
<tr><td>After school or work</td><td>4 pages, or the translation of what you read in the morning</td><td>10 to 15 minutes: a Qaida page, or one page aloud to a parent</td></tr>
<tr><td>Online lesson</td><td>Finish at least 30 minutes before iftar</td><td>The same. A hungry child reads better at 4 pm than at 5 pm.</td></tr>
<tr><td>After iftar and Maghrib</td><td>Five minutes together: one short passage and its meaning</td><td>Join in, and let a child choose the passage</td></tr>
<tr><td>After Taraweeh</td><td>Any pages that are left</td><td>In bed</td></tr>
</tbody></table>
<h2>How many pages a day to finish the Quran in Ramadan?</h2>
<p>The common Madinah print has 604 pages. Over 30 days that is about 20 pages a day, which is one juz, or four pages after each of the five prayers. If the month has 29 days, add one extra page a day. Finishing is a worthy goal, not a requirement. If 20 pages means rushing, read ten well. Our list of the <a href="/blog/how-many-juz-in-the-quran">30 juz and where each one starts</a> helps you mark your place.</p>
<h2>Step 1: Start from each learner's real level</h2>
<p>A family usually has several levels at once. Write one line for each person:</p>
<ul><li><strong>Beginner reader:</strong> a few lines or one Qaida lesson a day, read aloud to a parent.</li><li><strong>Developing reader:</strong> one to two pages a day, with one Tajweed rule to focus on each week, such as the <a href="/blog/qalqalah-letters">qalqalah letters</a>.</li><li><strong>Fluent reader:</strong> a daily portion that fits the time available.</li><li><strong>Hifz student:</strong> agree with the teacher whether Ramadan is for revision, new memorisation or both, so the load stays manageable.</li></ul>
<p>If you are not sure where a child stands, ask the teacher for a short reading check in the last lesson before Ramadan.</p>
<h2>Step 2: Move online lessons, do not stop them</h2>
<p>Live lessons give children feedback that a reading chart cannot. If your usual lesson clashes with iftar or Taraweeh, ask the coordinator in January to move it to a time that suits your family in your own time zone. The teacher can also change the lesson itself, for example shorter reading with more revision.</p>
<h2>Step 3: Use a simple family tracker</h2>
<p>Children respond well to seeing progress. A paper chart on the fridge, ticked after each day's reading, is enough. You can print our <a href="/free-quran-learning-resources">free 30-day Ramadan tracker</a>. Keep the target modest so that most boxes get ticked.</p>
<h2>Step 4: Add meaning, not only reading</h2>
<p>Read the translation of a short passage together after iftar, or choose one short surah from Juz Amma to understand and memorise during the month. Adults who want more can ask about <a href="/courses/quran-translation">translation and Tafseer lessons</a>.</p>
<h2>A sample week for a family of four</h2>
<ul><li><strong>Child, age 6 (Noorani Qaida):</strong> 10 minutes after school with a parent; two online lessons a week, moved to before iftar.</li><li><strong>Child, age 11 (Quran reading):</strong> one page after school, and a Tajweed lesson on a weekend morning.</li><li><strong>Parent (fluent reader):</strong> one juz across the day in two sittings.</li><li><strong>Parent (returning learner):</strong> two pages a day and one online lesson a week.</li></ul>
<p>This is only an example. Adjust it to school days, work and health, and lower the targets if anyone is unwell.</p>
<h2>After Ramadan</h2>
<p>The best result of a Ramadan plan is a habit that continues. In the last week, agree with the teacher on a smaller daily target for Shawwal and the months after, so the progress made in Ramadan is not lost.</p>
<p>New to online lessons? Tell the coordinator each learner's level and the times that suit your family during Ramadan. New learners can <a href="/free-trial">request a free trial</a> (three days on eligible plans; the Weekend plan is excluded), or <a href="/courses">compare courses</a> for children and adults.</p>
<h2>Questions about a Ramadan Quran plan</h2>
<h3>When does Ramadan 2027 start?</h3><p>It is expected to begin on Monday 8 February 2027, with Eid al-Fitr expected on Tuesday 9 March 2027. Moon sighting can move either date by a day, so follow the announcement your local community uses.</p>
<h3>How many pages should I read each day to finish the Quran in Ramadan?</h3><p>About 20 pages a day in the 604-page Madinah print, which is one juz. Four pages after each of the five daily prayers reaches that total in 30 days.</p>
<h3>Should children try to finish the whole Quran in Ramadan?</h3><p>Not unless they already read fluently and want to. For most children a short daily portion, read aloud and corrected, builds more than a long one read in a hurry.</p>
<h3>Can online Quran lessons be moved during Ramadan?</h3><p>Usually, yes. Ask the coordinator before the month begins, because many families want the same afternoon hours. The new time depends on your teacher's availability.</p>$h$,
  tags = array['Ramadan','Ramadan 2027','Family','Quran reading'], reading_minutes = 5,
  seo_title = 'Ramadan 2027 Quran Plan: Daily Schedule for Families', seo_description = 'Ramadan 2027 is expected to begin on 8 February. A daily Quran schedule for adults and children, pages per day to finish, and how to move online lessons.', seo_focus_keyword = 'ramadan quran plan'
where slug = 'ramadan-quran-plan-for-families' and body_html like '%Step 3: Move online lessons, do not stop them%';

-- /courses/tajweed: searches such as "online tajweed classes" and "learn tajweed online" (US ~700 a month together)
-- met a page that mostly said what it was not. It now shows what is taught, who it suits and how a lesson runs.
update public.pages set title = 'Online Tajweed classes: learn to recite the Quran correctly',
  excerpt = 'Live one-to-one Tajweed lessons for children and adults. You recite, a teacher listens and corrects you, and each rule is taught on the page you are reading.',
  body_html = $h$<h2>What you learn in online Tajweed classes</h2>
<p>Tajweed is the set of rules for giving each letter of the Quran its proper sound. In our lessons you do not sit through a lecture on rules. You recite, the teacher listens, and each rule is taught at the moment it appears on your page. Most learners move through these steps, and a teacher starts you at the one you need.</p>
<table><thead><tr><th scope="col">Step</th><th scope="col">What you work on</th><th scope="col">Read more</th></tr></thead><tbody>
<tr><td>1. Letters</td><td>Saying each letter from the right place, and keeping similar letters apart</td><td><a href="/blog/makharij-explained-for-beginners">Makharij chart</a></td></tr>
<tr><td>2. Heavy and light</td><td>The seven full letters, plus ra and the lam in the name of Allah</td><td><a href="/blog/heavy-letters-in-arabic">Heavy letters</a></td></tr>
<tr><td>3. Noon and tanween</td><td>Izhar, idgham, iqlab and ikhfa, with the right length of nasal sound</td><td><a href="/blog/noon-sakinah-and-tanween-rules">Noon sakinah rules</a>, <a href="/blog/ikhfa-letters">ikhfa letters</a></td></tr>
<tr><td>4. Qalqalah</td><td>A clear echo on five letters, without adding a vowel</td><td><a href="/blog/qalqalah-letters">Qalqalah letters</a></td></tr>
<tr><td>5. Madd</td><td>Holding long vowels for the right number of counts</td><td><a href="/blog/tajweed-rules-for-beginners">Tajweed basics</a></td></tr>
<tr><td>6. Stopping</td><td>Where to pause, how to end a word and how to start again</td><td><a href="/blog/quran-stop-signs">Quran stop signs</a></td></tr>
</tbody></table>
<h2>Who these lessons suit</h2>
<ul>
<li><strong>Children who read but rush.</strong> They know the words and skip the lengths and nasal sounds.</li>
<li><strong>Adults who learned as a child.</strong> You can read, but nobody has corrected you for years.</li>
<li><strong>Arabic speakers.</strong> You read fluently, and some letters follow your dialect instead of the Quran.</li>
<li><strong>Hifz students.</strong> A mistake that is memorised is much harder to remove later, so it helps to fix recitation first.</li>
</ul>
<p>If you do not know the Arabic letters yet, begin with <a href="/courses/noorani-qaida">Noorani Qaida</a>. You will learn the correct sounds from the first page, which is where Tajweed really starts.</p>
<h2>What happens in a 30-minute lesson</h2>
<ol>
<li><strong>You recite.</strong> The teacher listens to a few lines and marks what they hear.</li>
<li><strong>The teacher chooses one or two corrections,</strong> not ten. The most important mistake comes first.</li>
<li><strong>You hear it and copy it.</strong> The teacher recites the word, you repeat it, and you go back and forth until the sound is right.</li>
<li><strong>You use it.</strong> You read the same rule in a new ayah, so you are not only copying from memory.</li>
<li><strong>You leave with one task.</strong> It is a short passage and one thing to listen for before the next class.</li>
</ol>
<p>Lessons are live and one-to-one, so every minute of recitation is yours. The article on <a href="/blog/tajweed-practice-with-feedback">practising with feedback</a> shows how to use the days between classes.</p>
<h2>Can Tajweed really be taught online?</h2>
<p>Yes, if the teacher can hear you clearly. Use a headset or earphones with a microphone, sit close to it and turn off background noise. If you are comfortable with it, switch the camera on for letters that depend on the lips or the tip of the tongue. What does not work well is a recorded course by itself. A video can explain a rule, but it cannot tell you that your own ḍad sounds like a dal.</p>
<h2>How to know you are improving</h2>
<p>Record the same half page on the first day and again after a month. Listen for three things: letters that used to sound alike, long vowels that are now even, and stops that make sense. Progress depends on your starting point and on how often you practise, so we do not promise a finish date. Your teacher will tell you which rule is steady and which one comes next.</p>
<h2>Course, fees and teachers</h2>
<p>Tajweed is taught as part of <a href="/courses/quran-nazara">Quran reading</a>. You can compare weekly plans on the <a href="/pricing">pricing page</a> and read about <a href="/teachers">our teachers</a>, female and male, before you choose. If you would like a female teacher, say so on the trial form and the coordinator will confirm who is available.</p>$h$
where slug = 'learning-tajweed' and body_html like '%What a Tajweed learning discussion should cover%';

-- Hifz timeline: a pace table for "how long does it take to memorize the quran".
update public.blog_posts set body_html = replace(body_html, '<h2>What changes the pace</h2>', $h$<h2>How long does it take to memorise the Quran at your pace?</h2><p>The common Madinah print has 604 pages in <a href="/blog/how-many-juz-in-the-quran">30 juz</a>. The table is simple arithmetic for five days of new memorisation a week, all year. Real life has holidays, exams and weeks that are only for revision, so most learners need longer than the figure shown.</p><table><thead><tr><th scope="col">New lines a day</th><th scope="col">One juz (20 pages)</th><th scope="col">The whole Quran</th></tr></thead><tbody><tr><td>3 lines</td><td>About 20 weeks</td><td>About 11 and a half years</td></tr><tr><td>5 lines</td><td>About 12 weeks</td><td>About 7 years</td></tr><tr><td>Half a page</td><td>About 8 weeks</td><td>About 4 and a half years</td></tr><tr><td>One page</td><td>About 4 weeks</td><td>About 2 years and 4 months</td></tr></tbody></table><p>Do not choose the bottom row because it is the fastest. The right row is the one that still leaves time to revise what you already know. Most learners begin with <a href="/blog/how-many-juz-in-the-quran">juz 30</a>, whose short surahs show quickly which pace is comfortable.</p><h2>What changes the pace</h2>$h$),
  seo_title = 'How Long Does It Take to Memorize the Quran? Hifz Pace',
  seo_description = 'How long Hifz takes at 3 lines, 5 lines, half a page or a page a day, what changes the pace, and how to balance new verses with revision.'
where slug = 'how-long-does-hifz-take-online' and body_html like '%<h2>What changes the pace</h2>%' and body_html not like '%/blog/how-many-juz-in-the-quran%';

-- Links from the older Tajweed articles to the new guides.

update public.blog_posts set body_html = replace(replace(replace(body_html, $h$<h2>2. Meem Sakinah</h2>$h$,
    $h$<p>See every letter with Quran examples in our guides to the <a href="/blog/noon-sakinah-and-tanween-rules">noon sakinah and tanween rules</a> and the <a href="/blog/ikhfa-letters">15 ikhfa letters</a>.</p>
<h2>2. Meem Sakinah</h2>$h$), $h$<h2>4. Ghunnah</h2>$h$,
    $h$<p>The guide to the <a href="/blog/qalqalah-letters">qalqalah letters</a> lists three short surahs that use the echo on every ayah.</p>
<h2>4. Ghunnah</h2>$h$), $h$<h2>How to practise</h2>$h$,
    $h$<h2>What comes after these five</h2><p>Two topics usually follow. One is the <a href="/blog/heavy-letters-in-arabic">heavy letters</a>, because one thin letter can change a word. The other is the <a href="/blog/quran-stop-signs">Quran stop signs</a>, which tell you where to pause.</p>
<h2>How to practise</h2>$h$)
where slug = 'tajweed-rules-for-beginners' and body_html not like '%/blog/qalqalah-letters%'
  and position($h$<h2>2. Meem Sakinah</h2>$h$ in body_html) > 0
  and position($h$<h2>4. Ghunnah</h2>$h$ in body_html) > 0
  and position($h$<h2>How to practise</h2>$h$ in body_html) > 0;

update public.blog_posts set body_html = replace(replace(body_html, $h$<h2>How to practise makharij</h2>$h$,
    $h$<p>Some pairs come from nearly the same place and differ in weight, such as <span lang="ar" dir="rtl">ت</span> and <span lang="ar" dir="rtl">ط</span>. Our chart of the <a href="/blog/heavy-letters-in-arabic">heavy letters in Arabic</a> has pairs of Quran words to practise.</p>
<h2>How to practise makharij</h2>$h$), $h$see <a href="/blog/tajweed-rules-for-beginners">Tajweed rules for beginners</a>.</p>$h$,
    $h$see <a href="/blog/tajweed-rules-for-beginners">Tajweed rules for beginners</a> or start with the five <a href="/blog/qalqalah-letters">qalqalah letters</a>.</p>$h$)
where slug = 'makharij-explained-for-beginners' and body_html not like '%/blog/qalqalah-letters%'
  and position($h$<h2>How to practise makharij</h2>$h$ in body_html) > 0
  and position($h$see <a href="/blog/tajweed-rules-for-beginners">Tajweed rules for beginners</a>.</p>$h$ in body_html) > 0;

-- The makharij chart is the most seen article: mark its letters as Arabic so they are read and sized as Arabic.
update public.blog_posts set body_html = regexp_replace(body_html, '<td>([ء-ي]( [ء-ي])*)</td>', '<td><span lang="ar" dir="rtl">\1</span></td>', 'g')
where slug = 'makharij-explained-for-beginners';

update public.blog_posts set body_html = replace(replace(replace(body_html, $h$Listen for the full, rounded sound only on these letters.</p>$h$,
    $h$Listen for the full sound only on these letters, and practise the word pairs in our guide to the <a href="/blog/heavy-letters-in-arabic">heavy letters</a>.</p>$h$), $h$The same nasal sound appears in rules such as idgham and ikhfa.</p>$h$,
    $h$The same nasal sound appears in rules such as <a href="/blog/noon-sakinah-and-tanween-rules">idgham</a> and <a href="/blog/ikhfa-letters">ikhfa</a>.</p>$h$), $h$with too much, it sounds like an extra vowel.</p>$h$,
    $h$with too much, it sounds like an extra vowel. The <a href="/blog/qalqalah-letters">qalqalah letters guide</a> has a five-minute drill.</p>$h$)
where slug = 'common-tajweed-mistakes' and body_html not like '%/blog/qalqalah-letters%'
  and position($h$Listen for the full, rounded sound only on these letters.</p>$h$ in body_html) > 0
  and position($h$The same nasal sound appears in rules such as idgham and ikhfa.</p>$h$ in body_html) > 0
  and position($h$with too much, it sounds like an extra vowel.</p>$h$ in body_html) > 0;

update public.blog_posts set body_html = replace(body_html, $h$<li><strong>Makharij</strong> — the points of articulation for each letter.</li><li><strong>Sifat</strong> — the qualities of letters, such as heaviness and lightness.</li><li><strong>Rules of noon sakinah and tanween</strong> — izhar, idgham, iqlab and ikhfa.</li><li><strong>Madd</strong> — lengthening vowels for the correct count.</li><li><strong>Waqf</strong> — where and how to stop and start.</li>$h$,
    $h$<li><strong>Makharij:</strong> the <a href="/blog/makharij-explained-for-beginners">points of articulation</a> for each letter.</li><li><strong>Sifat:</strong> the qualities of letters, such as <a href="/blog/heavy-letters-in-arabic">heaviness and lightness</a> or the echo of the <a href="/blog/qalqalah-letters">qalqalah letters</a>.</li><li><strong>Rules of noon sakinah and tanween:</strong> <a href="/blog/noon-sakinah-and-tanween-rules">izhar, idgham, iqlab and ikhfa</a>.</li><li><strong>Madd:</strong> lengthening vowels for the correct count.</li><li><strong>Waqf:</strong> where and how to stop and start, using the <a href="/blog/quran-stop-signs">stop signs</a> on the page.</li>$h$)
where slug = 'importance-of-reciting-quran-with-tajweed' and body_html not like '%/blog/qalqalah-letters%'
  and position($h$<li><strong>Makharij</strong> — the points of articulation for each letter.</li><li><strong>Sifat</strong> — the qualities of letters, such as heaviness and lightness.</li><li><strong>Rules of noon sakinah and tanween</strong> — izhar, idgham, iqlab and ikhfa.</li><li><strong>Madd</strong> — lengthening vowels for the correct count.</li><li><strong>Waqf</strong> — where and how to stop and start.</li>$h$ in body_html) > 0;

update public.blog_posts set body_html = replace(body_html, $h$so that all older juz are revised within a week or two.$h$,
    $h$so that all older <a href="/blog/how-many-juz-in-the-quran">juz</a> are revised within a week or two.$h$)
where slug = 'sabaq-sabqi-manzil-explained' and body_html not like '%/blog/how-many-juz-in-the-quran%'
  and position($h$so that all older juz are revised within a week or two.$h$ in body_html) > 0;

-- Editor notes left in the published text ("when published"); the linked articles are live, or replaced by one that is.

update public.blog_posts set body_html = replace(body_html, '</u></a> when published.</p>', '</u></a>.</p>') where slug = 'best-online-tajweed-classes-in-australia';
update public.blog_posts set body_html = replace(replace(body_html, '</u></a> when published.</p>', '</u></a>.</p>'), 'https://www.onlinequrancollege.com/blog/online-quran-learning-for-adults-returning-after-a-long-break', '/blog/returning-to-quran-study-adults') where slug = 'how-adults-can-choose-the-right-online-tajweed-lessons';
update public.blog_posts set body_html = replace(body_html, '<a href="/blog/tajweed-practice-with-feedback"><u>online Quran recitation classes with personalised feedback</u></a> once published.</p>', '<a href="/blog/online-quran-recitation-classes-with-personalised-feedback"><u>online Quran recitation classes with personalised feedback</u></a>.</p>') where slug = 'online-quran-reading-lessons-for-children-with-qualified-teachers';
