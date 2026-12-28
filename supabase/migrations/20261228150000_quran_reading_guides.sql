-- 28 Dec 2026 (owner, written request in chat: make the site as strong as possible so that the most visitors come, and take it live).
-- Twelve reading guides on things people look up and the site had no page for: the lessons of Noorani Qaida, the vowel signs, sun and
-- moon letters, tanween, izhar, idgham, iqlab, the Quran in numbers, Juz Amma, the places of sajdah, what a hafiz is and what an ijazah is.
-- Quran words are copied by surah:ayah and word number from the Hafs text (quran-json 3.1.2, KFGQPC), never typed. The counts are made
-- from that text; the rules come from src/lib/tajweed.js and agree with the signs of the print (1,716 noons with a written sukoon).
-- Older articles get a link where a reader would want the new page next. The number of izhar in the guide to the noon rules was one
-- short: the hamza of 6:26 sits on a joining line, and the count had passed over it.
-- An article is added only if its address is free. An older text changes only while its known words still stand; earlier versions stay
-- in content_revisions.

insert into public.blog_posts (slug, locale, title, excerpt, body_html, cover_url, cover_alt, category, tags, author_name, reading_minutes, status, seo_title, seo_description, seo_focus_keyword, published_at)
select 'noorani-qaida-lessons', 'en', 'Noorani Qaida: what each of the 17 lessons teaches',
  'From single letters to the rules of noon: every lesson of the common edition with a word from the Quran, and what zabar, zer and pesh mean.',
  $h$<p><strong>Noorani Qaida is a thin book of 17 lessons that teaches you to read Arabic script aloud. It begins with single letters and ends with words that have every sign of the Quran on them.</strong> It takes its name from its author, Noor Muhammad, a Quran teacher from India. You learn to read, not to understand.</p>
<h2>The 17 lessons in order</h2>
<p>This is the common edition. Others join two lessons or leave one out, so go by the subject and not by the number.</p>
<table><thead><tr><th scope="col">Lesson</th><th scope="col">What it teaches</th><th scope="col">Example</th></tr></thead><tbody>
<tr><td>1</td><td>Single letters and where each is made</td><td><span lang="ar" dir="rtl">ا ب ت ث</span></td></tr>
<tr><td>2</td><td>Joined letters: the same letter at the beginning, in the middle and at the end</td><td><span lang="ar" dir="rtl">بـ ـبـ ـب</span></td></tr>
<tr><td>3</td><td>The letters that open 29 surahs, said by their names</td><td><span lang="ar" dir="rtl">يسٓ</span> (36:1)</td></tr>
<tr><td>4</td><td>The three short vowels</td><td><span lang="ar" dir="rtl">بَ بِ بُ</span></td></tr>
<tr><td>5</td><td>Tanween: the same vowels with an n</td><td><span lang="ar" dir="rtl">بً بٍ بٌ</span></td></tr>
<tr><td>6</td><td>Practice with vowels and tanween</td><td><span lang="ar" dir="rtl">كُتُبٌ</span> (98:3)</td></tr>
<tr><td>7</td><td>Standing vowels: small upright signs, held for two counts</td><td><span lang="ar" dir="rtl">مَٰلِكِ</span> (1:4)</td></tr>
<tr><td>8</td><td>Long vowels, and the soft <em>ay</em> and <em>aw</em></td><td><span lang="ar" dir="rtl">خَوْفٍ</span> (106:4)</td></tr>
<tr><td>9</td><td>Practice with everything so far</td><td><span lang="ar" dir="rtl">ذَاتَ</span> (111:3)</td></tr>
<tr><td>10</td><td>Sukoon: a letter without a vowel, tied to the one before</td><td><span lang="ar" dir="rtl">قُلْ</span> (112:1)</td></tr>
<tr><td>11</td><td>Practice with sukoon</td><td><span lang="ar" dir="rtl">أَنْعَمْتَ</span> (1:7)</td></tr>
<tr><td>12</td><td>Tashdeed: a doubled letter</td><td><span lang="ar" dir="rtl">رَبِّ</span> (1:2)</td></tr>
<tr><td>13</td><td>Practice with tashdeed</td><td><span lang="ar" dir="rtl">إِيَّاكَ</span> (1:5)</td></tr>
<tr><td>14</td><td>Tashdeed and sukoon in one word</td><td><span lang="ar" dir="rtl">بِٱلصَّبْرِ</span> (103:3)</td></tr>
<tr><td>15</td><td>Two tashdeeds in one word</td><td><span lang="ar" dir="rtl">يَذَّكَّرُ</span> (80:4)</td></tr>
<tr><td>16</td><td>Tashdeed before a long vowel</td><td><span lang="ar" dir="rtl">ٱلضَّآلِّينَ</span> (1:7)</td></tr>
<tr><td>17</td><td>First rules: noon sakinah and tanween</td><td><span lang="ar" dir="rtl">مِن شَرِّ</span> (113:2)</td></tr>
</tbody></table>
<p>Lessons 6, 9, 11 and 13 bring nothing new. They are easy to rush, and they decide whether you can read a word you have never seen.</p>
<h2>Zabar, zer, pesh: the names you will hear</h2>
<p>Many teachers use the Urdu names of the signs, and most books in English use the Arabic ones. They mean the same.</p>
<table><thead><tr><th scope="col">Sign</th><th scope="col">Urdu name</th><th scope="col">Arabic name</th><th scope="col">Sound</th></tr></thead><tbody>
<tr><td><span lang="ar" dir="rtl">بَ</span></td><td>Zabar</td><td>Fatha</td><td>a</td></tr>
<tr><td><span lang="ar" dir="rtl">بِ</span></td><td>Zer</td><td>Kasra</td><td>i</td></tr>
<tr><td><span lang="ar" dir="rtl">بُ</span></td><td>Pesh</td><td>Damma</td><td>u</td></tr>
<tr><td><span lang="ar" dir="rtl">بً</span><br><span lang="ar" dir="rtl">بٍ</span><br><span lang="ar" dir="rtl">بٌ</span></td><td>Do zabar, do zer, do pesh</td><td>Tanween</td><td>an, in, un</td></tr>
<tr><td><span lang="ar" dir="rtl">بْ</span></td><td>Jazm</td><td>Sukoon</td><td>no vowel</td></tr>
<tr><td><span lang="ar" dir="rtl">بّ</span></td><td>Tashdeed</td><td>Shaddah</td><td>doubled</td></tr>
<tr><td><span lang="ar" dir="rtl">بٰ</span></td><td>Khara zabar</td><td>Small alif</td><td>long a</td></tr>
</tbody></table>
<p>Each sign is explained with Quran words in our guide to the <a href="/blog/arabic-harakat">harakat</a>.</p>
<h2>Spelling first, then reading</h2>
<p>Every line in the book is read in two ways. First you spell it: “ba zabar <em>ba</em>, ta zabar <em>ta</em>”. Teachers call this <em>hijje</em>. Then you read the word in one go, which is called <em>rawan</em>, flowing. Spelling shows the teacher what you see. Flowing shows whether you can use it. When the flowing goes well, the spelling may stop.</p>
<h2>What the book does not teach</h2>
<ul>
<li><strong>The meaning.</strong> You can finish it without knowing a word of Arabic.</li>
<li><strong>All of Tajweed.</strong> It gives you correct letters, lengths and the first rules. The rest comes in <a href="/courses/tajweed">Tajweed lessons</a>.</li>
<li><strong>The sounds by themselves.</strong> The page can’t tell you whether your ʿayn is right. That needs someone who listens.</li>
</ul>
<h2>How do you know that you are done?</h2>
<p>Open the Quran at a page you don’t know by heart. If you can read three lines aloud with every sign, slowly and without help, you have finished. If you stop at the doubled letters, go back to lesson 12. If you stop where a letter has no vowel, go back to lesson 10. You don’t have to begin at lesson 1 again.</p>
<p>How long it takes is <a href="/blog/how-long-to-learn-noorani-qaida">a question of its own</a>: about four months at a lesson a week, a year at three weeks each.</p>
<h2>Learning it with a teacher</h2>
<p>In our <a href="/courses/noorani-qaida">Noorani Qaida course</a> the book is on the screen, and you read while one teacher listens. There is an article for <a href="/blog/noorani-qaida-for-adults-online">adults who start</a> and a checklist for <a href="/blog/noorani-qaida-home-practice-checklist">ten minutes at home</a>. In the <a href="/free-trial">free trial</a> the teacher finds the lesson where you would begin. It lasts three days and comes with every plan except the Weekend plan.</p>
<h2>Questions about Noorani Qaida</h2>
<h3>How many lessons are in Noorani Qaida?</h3><p>Seventeen in the common edition, on a little over thirty pages. Some editions have sixteen or number them differently.</p>
<h3>Is Noorani Qaida only for children?</h3><p>No. Adults who can’t read Arabic use the same book and usually get through it faster.</p>
<h3>What is the difference between Noorani Qaida and other Qaidas?</h3><p>The letters and signs are the same, and the order and the exercises differ a little. Stay with one book to the end.</p>
<h3>Is it the same as Al-Qaidah An-Nooraniyyah?</h3><p>Yes, that is its Arabic name. You will also see it written Nurani, Norani or Noorani Qaidah.</p>
<h3>What comes after it?</h3><p><a href="/courses/quran-nazara">Reading the Quran itself</a>, a few lines at a time. If you are unsure which you need, do the check in <a href="/blog/noorani-qaida-or-quran-reading">Noorani Qaida or Quran reading?</a></p>$h$,
  '/images/plates/chart-qaida-steps-v1-1200.webp', 'Six steps of Noorani Qaida: the letter ba, joined ba, ba with vowels, a long vowel, a word with a sukoon and a word with a doubled letter',
  'First steps', array['Noorani Qaida'], 'Online Quran College', 4, 'published',
  'Noorani Qaida: All 17 Lessons Explained in English',
  'What is in Noorani Qaida? All 17 lessons in order with a Quran word for each, the Urdu names of the signs in English, and how to tell that you are done.',
  'noorani qaida', now() - interval '0 minutes'
where not exists (select 1 from public.blog_posts where slug = 'noorani-qaida-lessons');

insert into public.blog_posts (slug, locale, title, excerpt, body_html, cover_url, cover_alt, category, tags, author_name, reading_minutes, status, seo_title, seo_description, seo_focus_keyword, published_at)
select 'arabic-harakat', 'en', 'Arabic harakat: fatha, kasra, damma and the signs around them',
  'Three vowel signs do most of the work. What each one sounds like, what the other signs on the page mean, and a word that changes when one sign changes.',
  $h$<p><strong>Harakat are the small signs above and below Arabic letters that tell you the vowel. There are three: fatha (a), kasra (i) and damma (u).</strong> The letters themselves are nearly all consonants. Without the signs you would have to know the word already in order to read it.</p>
<h2>The three harakat</h2>
<table><thead><tr><th scope="col">Sign</th><th scope="col">Name (Urdu)</th><th scope="col">Sounds like</th><th scope="col">In the Quran</th></tr></thead><tbody>
<tr><td><span lang="ar" dir="rtl">بَ</span></td><td>Fatha (zabar), a stroke above</td><td>ba, short, as in “but”</td><td><span lang="ar" dir="rtl">خَلَقَ</span> (96:1)</td></tr>
<tr><td><span lang="ar" dir="rtl">بِ</span></td><td>Kasra (zer), a stroke below</td><td>bi, as in “bit”</td><td><span lang="ar" dir="rtl">بِسْمِ</span> (1:1)</td></tr>
<tr><td><span lang="ar" dir="rtl">بُ</span></td><td>Damma (pesh), a small loop above</td><td>bu, as in “put”</td><td><span lang="ar" dir="rtl">هُوَ</span> (112:1)</td></tr>
</tbody></table>
<p>All three are short. Hold one for too long and it turns into a long vowel, which is a different letter and often a different word.</p>
<h2>The other signs on the page</h2>
<p>These are not vowels, although many lists put them under the same name.</p>
<table><thead><tr><th scope="col">Sign</th><th scope="col">Name (Urdu)</th><th scope="col">What it tells you</th><th scope="col">In the Quran</th></tr></thead><tbody>
<tr><td><span lang="ar" dir="rtl">بْ</span></td><td>Sukoon (jazm)</td><td>No vowel: go straight to the next letter</td><td><span lang="ar" dir="rtl">قُلْ</span> (112:1)</td></tr>
<tr><td><span lang="ar" dir="rtl">بّ</span></td><td>Shaddah (tashdeed)</td><td>The letter is doubled: press on it</td><td><span lang="ar" dir="rtl">رَبِّ</span> (1:2)</td></tr>
<tr><td><span lang="ar" dir="rtl">بً</span><br><span lang="ar" dir="rtl">بٍ</span><br><span lang="ar" dir="rtl">بٌ</span></td><td>Tanween (do zabar, do zer, do pesh)</td><td>The vowel with an n after it; see <a href="/blog/tanween-in-arabic">tanween</a></td><td><span lang="ar" dir="rtl">عَلَقٍ</span> (96:2)</td></tr>
<tr><td><span lang="ar" dir="rtl">بٰ</span></td><td>Small alif (khara zabar)</td><td>A long a of two counts</td><td><span lang="ar" dir="rtl">مَٰلِكِ</span> (1:4)</td></tr>
<tr><td><span lang="ar" dir="rtl">آ</span></td><td>Maddah</td><td>Hold the vowel longer than two counts</td><td><span lang="ar" dir="rtl">جَآءَ</span> (110:1)</td></tr>
</tbody></table>
<h2>One sign, another meaning</h2>
<p>Take the three letters <span lang="ar" dir="rtl">ك ت ب</span>. With different signs they are three words, and all of them are in the Quran:</p>
<ul>
<li><span lang="ar" dir="rtl">كَتَبَ</span> (6:12), <em>kataba</em>: he wrote, he decreed</li>
<li><span lang="ar" dir="rtl">كُتِبَ</span> (2:183), <em>kutiba</em>: it was written, it was made a duty</li>
<li><span lang="ar" dir="rtl">كُتُبٌ</span> (98:3), <em>kutubun</em>: books, writings</li>
</ul>
<p>The best known example is in al-Fatihah. In <span lang="ar" dir="rtl">أَنْعَمْتَ</span> (1:7) the last letter has a fatha: “<em>You</em> have blessed”. With a damma it would say “<em>I</em> have blessed”. This is why teachers are strict about a stroke that is two millimetres long.</p>
<h2>Which one will you meet most?</h2>
<p>We counted the signs in the Hafs text of the Quran. There are about 122,700 fathas, 46,000 kasras and 37,300 dammas. Six out of ten short vowels are an a. The sukoon comes about 37,100 times and the shaddah about 22,700 times.</p>
<h2>Why don’t books and newspapers have them?</h2>
<p>Readers who know Arabic well fill in the vowels themselves, the way you read “bldg” as “building”. The Quran is different. It is recited letter by letter, by people who speak every language, so printed copies show every sign.</p>
<p>The oldest copies had none. Muslim historians credit the first signs, coloured dots, to Abu al-Aswad ad-Duʾali, who died in the year 69 after the Hijrah. The shapes we use today came about a century later. Damma is still easy to recognise as a very small <span lang="ar" dir="rtl">و</span>.</p>
<h2>How to learn them</h2>
<ol>
<li>Take one letter you know well and read it with the three vowels: ba, bi, bu. Then go to the next letter.</li>
<li>Read the row backwards and in jumps, or you will be singing and not reading.</li>
<li>Put three letters together: <span lang="ar" dir="rtl">خَلَقَ</span>, <span lang="ar" dir="rtl">كُتِبَ</span>. Say each letter with its vowel first, then the whole word.</li>
<li>Only then add the sukoon. It ties a letter to the one before it, and from there on you read words.</li>
</ol>
<p>This is the order in <a href="/blog/noorani-qaida-lessons">Noorani Qaida</a>, where the vowels are lesson four. Children and adults can learn it with a teacher in the <a href="/courses/noorani-qaida">Noorani Qaida course</a>, and the <a href="/free-trial">first three days are free</a> on every plan except the Weekend plan.</p>
<h2>Questions about harakat</h2>
<h3>How many harakat are there in Arabic?</h3><p>Three: fatha, kasra and damma. Sukoon, shaddah and tanween are separate signs that are often taught with them.</p>
<h3>Is sukoon a haraka?</h3><p>Strictly no. Haraka means movement and sukoon means rest. It shows that a letter has no vowel.</p>
<h3>What are zabar, zer and pesh?</h3><p>The Urdu names for fatha, kasra and damma. You will hear them from many teachers from Pakistan and India.</p>
<h3>What is the difference between a short and a long vowel?</h3><p>The length. A haraka takes one count. With <span lang="ar" dir="rtl">ا</span>, <span lang="ar" dir="rtl">و</span> or <span lang="ar" dir="rtl">ي</span> after it, it takes two.</p>$h$,
  '/images/plates/chart-harakat-v1-1200.webp', 'Chart of the Arabic vowel signs on the letter ba: fatha, kasra, damma, sukoon, shaddah and the three tanween signs with their sounds',
  'First steps', array['Quran reading', 'Noorani Qaida'], 'Online Quran College', 3, 'published',
  'Arabic Harakat: Fatha, Kasra, Damma and Other Signs',
  'Harakat are the small signs that give an Arabic letter its vowel. Fatha, kasra, damma, sukoon and shaddah with Quran words, sounds and Urdu names.',
  'arabic harakat', now() - interval '1 minutes'
where not exists (select 1 from public.blog_posts where slug = 'arabic-harakat');

insert into public.blog_posts (slug, locale, title, excerpt, body_html, cover_url, cover_alt, category, tags, author_name, reading_minutes, status, seo_title, seo_description, seo_focus_keyword, published_at)
select 'sun-and-moon-letters', 'en', 'Sun and moon letters: when you don’t say the l of al-',
  'Ash-shams, but al-qamar: all 28 letters with a word from the Quran, and the sign on the page that saves you from learning the list by heart.',
  $h$<p><strong>Arabic has 14 sun letters and 14 moon letters. They decide how you read <em>al-</em>, the Arabic “the”. Before a moon letter you say the l: al-qamar, the moon. Before a sun letter the l is silent and the next letter is doubled: ash-shams, the sun.</strong> The two groups are named after these two words.</p>
<p>Both open Surah Ash-Shams, one after the other: <span lang="ar" dir="rtl">وَٱلشَّمْسِ</span> (91:1) and <span lang="ar" dir="rtl">وَٱلْقَمَرِ</span> (91:2). If you can read those two words, you know the rule.</p>
<h2>The 14 sun letters: the l is silent</h2>
<table><thead><tr><th scope="col">Letter</th><th scope="col">Word</th><th scope="col">You read</th></tr></thead><tbody>
<tr><td><span lang="ar" dir="rtl">ت</span> ta</td><td><span lang="ar" dir="rtl">وَٱلتِّينِ</span> (95:1)</td><td>wat-tīn</td></tr>
<tr><td><span lang="ar" dir="rtl">ث</span> tha</td><td><span lang="ar" dir="rtl">ٱلثَّاقِبُ</span> (86:3)</td><td>ath-thāqib</td></tr>
<tr><td><span lang="ar" dir="rtl">د</span> dal</td><td><span lang="ar" dir="rtl">ٱلدِّينِ</span> (1:4)</td><td>ad-dīn</td></tr>
<tr><td><span lang="ar" dir="rtl">ذ</span> dhal</td><td><span lang="ar" dir="rtl">ٱلذَّكَرَ</span> (92:3)</td><td>adh-dhakar</td></tr>
<tr><td><span lang="ar" dir="rtl">ر</span> ra</td><td><span lang="ar" dir="rtl">ٱلرَّحْمَٰنِ</span> (1:3)</td><td>ar-raḥmān</td></tr>
<tr><td><span lang="ar" dir="rtl">ز</span> zay</td><td><span lang="ar" dir="rtl">وَٱلزَّيْتُونِ</span> (95:1)</td><td>waz-zaytūn</td></tr>
<tr><td><span lang="ar" dir="rtl">س</span> sin</td><td><span lang="ar" dir="rtl">ٱلسَّمَآءُ</span> (78:19)</td><td>as-samāʾ</td></tr>
<tr><td><span lang="ar" dir="rtl">ش</span> shin</td><td><span lang="ar" dir="rtl">وَٱلشَّمْسِ</span> (91:1)</td><td>wash-shams</td></tr>
<tr><td><span lang="ar" dir="rtl">ص</span> ṣad</td><td><span lang="ar" dir="rtl">ٱلصِّرَٰطَ</span> (1:6)</td><td>aṣ-ṣirāṭ</td></tr>
<tr><td><span lang="ar" dir="rtl">ض</span> ḍad</td><td><span lang="ar" dir="rtl">وَٱلضُّحَىٰ</span> (93:1)</td><td>waḍ-ḍuḥā</td></tr>
<tr><td><span lang="ar" dir="rtl">ط</span> ṭa</td><td><span lang="ar" dir="rtl">وَٱلطَّارِقِ</span> (86:1)</td><td>waṭ-ṭāriq</td></tr>
<tr><td><span lang="ar" dir="rtl">ظ</span> ẓa</td><td><span lang="ar" dir="rtl">ٱلظُّلُمَٰتِ</span> (2:257)</td><td>aẓ-ẓulumāt</td></tr>
<tr><td><span lang="ar" dir="rtl">ل</span> lam</td><td><span lang="ar" dir="rtl">ٱلَّيْلُ</span> (36:37)</td><td>al-layl</td></tr>
<tr><td><span lang="ar" dir="rtl">ن</span> noon</td><td><span lang="ar" dir="rtl">ٱلنَّاسِ</span> (114:1)</td><td>an-nās</td></tr>
</tbody></table>
<h2>The 14 moon letters: you hear the l</h2>
<table><thead><tr><th scope="col">Letter</th><th scope="col">Word</th><th scope="col">You read</th></tr></thead><tbody>
<tr><td><span lang="ar" dir="rtl">ء</span> hamza</td><td><span lang="ar" dir="rtl">ٱلْإِنسَٰنَ</span> (103:2)</td><td>al-insān</td></tr>
<tr><td><span lang="ar" dir="rtl">ب</span> ba</td><td><span lang="ar" dir="rtl">ٱلْبَلَدِ</span> (90:1)</td><td>al-balad</td></tr>
<tr><td><span lang="ar" dir="rtl">ج</span> jim</td><td><span lang="ar" dir="rtl">ٱلْجِبَالُ</span> (81:3)</td><td>al-jibāl</td></tr>
<tr><td><span lang="ar" dir="rtl">ح</span> ḥa</td><td><span lang="ar" dir="rtl">ٱلْحَمْدُ</span> (1:2)</td><td>al-ḥamd</td></tr>
<tr><td><span lang="ar" dir="rtl">خ</span> kha</td><td><span lang="ar" dir="rtl">ٱلْخَيْرِ</span> (100:8)</td><td>al-khayr</td></tr>
<tr><td><span lang="ar" dir="rtl">ع</span> ʿayn</td><td><span lang="ar" dir="rtl">ٱلْعَٰلَمِينَ</span> (1:2)</td><td>al-ʿālamīn</td></tr>
<tr><td><span lang="ar" dir="rtl">غ</span> ghayn</td><td><span lang="ar" dir="rtl">ٱلْغَٰشِيَةِ</span> (88:1)</td><td>al-ghāshiyah</td></tr>
<tr><td><span lang="ar" dir="rtl">ف</span> fa</td><td><span lang="ar" dir="rtl">ٱلْفَجْرِ</span> (97:5)</td><td>al-fajr</td></tr>
<tr><td><span lang="ar" dir="rtl">ق</span> qaf</td><td><span lang="ar" dir="rtl">ٱلْقَدْرِ</span> (97:1)</td><td>al-qadr</td></tr>
<tr><td><span lang="ar" dir="rtl">ك</span> kaf</td><td><span lang="ar" dir="rtl">ٱلْكَوْثَرَ</span> (108:1)</td><td>al-kawthar</td></tr>
<tr><td><span lang="ar" dir="rtl">م</span> meem</td><td><span lang="ar" dir="rtl">ٱلْمُسْتَقِيمَ</span> (1:6)</td><td>al-mustaqīm</td></tr>
<tr><td><span lang="ar" dir="rtl">ه</span> ha</td><td><span lang="ar" dir="rtl">ٱلْهُدَىٰٓ</span> (96:11)</td><td>al-hudā</td></tr>
<tr><td><span lang="ar" dir="rtl">و</span> waw</td><td><span lang="ar" dir="rtl">ٱلْوَسْوَاسِ</span> (114:4)</td><td>al-waswās</td></tr>
<tr><td><span lang="ar" dir="rtl">ي</span> ya</td><td><span lang="ar" dir="rtl">ٱلْيَتِيمَ</span> (107:2)</td><td>al-yatīm</td></tr>
</tbody></table>
<h2>You don’t have to learn the lists</h2>
<p>The page tells you. Look at the letter after the <span lang="ar" dir="rtl">ل</span>. If it has a shaddah (<span lang="ar" dir="rtl">ّ</span>) and the <span lang="ar" dir="rtl">ل</span> has no sign at all, skip the l. If the <span lang="ar" dir="rtl">ل</span> has a sukoon (<span lang="ar" dir="rtl">لْ</span>), say it. The lists are useful when you read a text without signs or say an Arabic word from memory.</p>
<p>If you want to remember one group, take the moon letters. They are collected in an old line: <span lang="ar" dir="rtl">ابغ حجك وخف عقيمه</span>. All the others are sun letters.</p>
<h2>Why the l disappears</h2>
<p>The <span lang="ar" dir="rtl">ل</span> is made with the front of the tongue at the upper gums. Nearly all sun letters are made there or right beside it, so the l slides into them. Moon letters come from the lips, the middle and back of the tongue or the throat, far enough away for the l to be heard. The places are in our <a href="/blog/makharij-explained-for-beginners">makharij chart</a>.</p>
<h2>Which are more common in the Quran?</h2>
<p>We counted the words in the Hafs text that are written with <em>al-</em>. About 5,400 begin with a moon letter and about 2,600 with a sun letter, leaving out the name Allah and words such as alladhīna. So you say the l in about two words out of three.</p>
<h2>And the a of al-?</h2>
<p>You only say it when you begin with the word. After another word it is silent. In the Madinah print the sign <span lang="ar" dir="rtl">ٱ</span> reminds you: <span lang="ar" dir="rtl">ٱلْحَمْدُ</span> (1:2) is <em>al-ḥamdu</em> at the beginning, but <span lang="ar" dir="rtl">بِسْمِ ٱللَّهِ</span> (1:1) is <em>bismi-llāh</em>. Join a sun letter in the same way: <span lang="ar" dir="rtl">وَٱلشَّمْسِ</span> (91:1) is <em>wash-shamsi</em>, with neither the a nor the l.</p>
<h2>Three mistakes to listen for</h2>
<ul>
<li>Saying the l before a sun letter because you see it: <em>al-raḥmān</em>.</li>
<li>Leaving out the l and forgetting to double the next letter. The shaddah is there to be heard.</li>
<li>Treating <span lang="ar" dir="rtl">ج</span> as a sun letter. Some spoken dialects do. In the Quran it is a moon letter: <span lang="ar" dir="rtl">ٱلْجَنَّةُ</span> (81:13).</li>
</ul>
<p>Beginners meet this towards the end of <a href="/blog/noorani-qaida-lessons">Noorani Qaida</a>, together with the shaddah. If you can read letters and vowels and trip over <em>al-</em>, a few lessons of <a href="/courses/quran-nazara">Quran reading with Tajweed</a> usually settle it. The <a href="/free-trial">three-day trial</a> is free on every plan except the Weekend plan.</p>
<h2>Questions about sun and moon letters</h2>
<h3>How many sun letters are there?</h3><p>Fourteen: <span lang="ar" dir="rtl">ت ث د ذ ر ز س ش ص ض ط ظ ل ن</span>. The other fourteen are moon letters.</p>
<h3>Is lam a sun letter?</h3><p>Yes. In <span lang="ar" dir="rtl">ٱلَّيْلُ</span> the l of <em>al-</em> merges with the l of <em>layl</em>, and many such words are written with a single <span lang="ar" dir="rtl">ل</span>.</p>
<h3>What are they called in Arabic?</h3><p>Huruf shamsiyyah (sun letters) and huruf qamariyyah (moon letters).</p>
<h3>Do the rules change in everyday Arabic?</h3><p>No. Standard Arabic follows the same two groups. Only some dialects treat single letters differently.</p>$h$,
  '/images/plates/chart-sun-moon-v1-1200.webp', 'Chart of the 14 sun letters in gold and the 14 moon letters in green, with ash-shams and al-qamar',
  'First steps', array['Quran reading', 'Arabic'], 'Online Quran College', 4, 'published',
  'Sun and Moon Letters in Arabic, with Quran Words',
  'Arabic has 14 sun letters and 14 moon letters. See all 28 with a word from the Quran, how to tell them apart on the page and how to read al- after a word.',
  'sun and moon letters', now() - interval '2 minutes'
where not exists (select 1 from public.blog_posts where slug = 'sun-and-moon-letters');

insert into public.blog_posts (slug, locale, title, excerpt, body_html, cover_url, cover_alt, category, tags, author_name, reading_minutes, status, seo_title, seo_description, seo_focus_keyword, published_at)
select 'tanween-in-arabic', 'en', 'Tanween: the double vowel signs and how to read them',
  'A doubled sign, an n that nobody wrote, and three different endings when you stop. With Quran examples for each case.',
  $h$<p><strong>Tanween is a doubled vowel sign at the end of a word. It adds an n that you hear and don’t see as a letter: <span lang="ar" dir="rtl">بً</span> is <em>ban</em>, <span lang="ar" dir="rtl">بٍ</span> is <em>bin</em> and <span lang="ar" dir="rtl">بٌ</span> is <em>bun</em>.</strong> The n is there when you read on. When you stop, it goes.</p>
<h2>The three signs</h2>
<table><thead><tr><th scope="col">Sign</th><th scope="col">Arabic name</th><th scope="col">Urdu name</th><th scope="col">In the Quran</th></tr></thead><tbody>
<tr><td><span lang="ar" dir="rtl">ـً</span> an</td><td>Fathatain</td><td>Do zabar</td><td><span lang="ar" dir="rtl">وَأَبًّا</span> (80:31)</td></tr>
<tr><td><span lang="ar" dir="rtl">ـٍ</span> in</td><td>Kasratain</td><td>Do zer</td><td><span lang="ar" dir="rtl">عَلَقٍ</span> (96:2)</td></tr>
<tr><td><span lang="ar" dir="rtl">ـٌ</span> un</td><td>Dammatain</td><td>Do pesh</td><td><span lang="ar" dir="rtl">كُتُبٌ</span> (98:3)</td></tr>
</tbody></table>
<p>We counted 8,893 of them in the Hafs text, more than one in every ayah on average. Fathatain comes most often (3,741), then kasratain (2,633) and dammatain (2,519).</p>
<h2>Why fathatain has an alif after it</h2>
<p>A word that ends in <em>an</em> usually gets an extra <span lang="ar" dir="rtl">ا</span>, as in <span lang="ar" dir="rtl">وَأَبًّا</span> (80:31). You don’t read that alif when you go on. It is a seat for the sign, and it tells you what to do when you stop. Two kinds of word go without it:</p>
<ul>
<li>Words that end in a round ta: <span lang="ar" dir="rtl">لَٰغِيَةً</span> (88:11).</li>
<li>Words that end in a hamza after a long a: <span lang="ar" dir="rtl">مَآءً</span> (78:14).</li>
</ul>
<p>Some words have <span lang="ar" dir="rtl">ى</span> in its place, as in <span lang="ar" dir="rtl">هُدًى</span> (2:2). That letter is not read either as long as you go on.</p>
<h2>What happens when you stop</h2>
<p>This is where most beginners slip, because the three signs behave differently.</p>
<table><thead><tr><th scope="col">The word ends in</th><th scope="col">When you stop</th><th scope="col">Example</th></tr></thead><tbody>
<tr><td>Dammatain or kasratain</td><td>The sign falls away and the last letter is at rest</td><td><span lang="ar" dir="rtl">أَحَدٌ</span>, read <em>aḥad</em></td></tr>
<tr><td>Fathatain</td><td>The n becomes a long a of two counts</td><td><span lang="ar" dir="rtl">أَفْوَاجًا</span>, read <em>afwājā</em></td></tr>
<tr><td>Any of the three on <span lang="ar" dir="rtl">ة</span></td><td>The round ta becomes a soft h</td><td><span lang="ar" dir="rtl">حَامِيَةٌ</span>, read <em>ḥāmiyah</em></td></tr>
</tbody></table>
<p>2,008 ayahs, almost one in three, end in a tanween, and the end of an ayah is where most readers stop. So the stopping form is not a detail.</p>
<h2>What happens when you read on</h2>
<p>The hidden n follows the same rules as a written noon without a vowel. The next letter decides whether you say it clearly, merge it, change it or hide it. All four cases are in the <a href="/blog/noon-sakinah-and-tanween-rules">table of the noon rules</a>.</p>
<p>The printed page helps. In copies that follow the Madinah print, look at the two strokes. If one stands exactly above the other, say the n clearly. If they are shifted, it merges or hides. If you see one stroke and a tiny meem, the next letter is <span lang="ar" dir="rtl">ب</span> and you say an m (<a href="/blog/iqlab-letter-and-examples">iqlab</a>).</p>
<h2>Tanween before a joining alif</h2>
<p>Sometimes the next word begins with <span lang="ar" dir="rtl">ٱ</span>, the alif that is silent when you read on. Then two letters without a vowel would meet, and Arabic puts a short i between them. If you join the first two ayahs of Al-Ikhlas, <span lang="ar" dir="rtl">أَحَدٌ</span> and <span lang="ar" dir="rtl">ٱللَّهُ ٱلصَّمَدُ</span>, you read <em>aḥaduni-llāhu ṣ-ṣamad</em>. Inside an ayah this happens 46 times. Copies from Pakistan and India often show it with a tiny noon. The Madinah print doesn’t, so somebody has to tell you once.</p>
<h2>What tanween says about the word</h2>
<p>Tanween stands on names of things, not on verbs, and usually means “a” or “some”. A word can’t have both <em>al-</em> and tanween: <span lang="ar" dir="rtl">ٱلْكِتَٰبُ</span> (2:2) is “the book”, and <span lang="ar" dir="rtl">كِتَٰبًا</span> (6:7) is “a book” or “a writing”. If you ever read an n at the end of a word that starts with <em>al-</em>, something has gone wrong.</p>
<h2>A short exercise</h2>
<ol>
<li>Read <span lang="ar" dir="rtl">أَحَدٌ</span>, <span lang="ar" dir="rtl">أَفْوَاجًا</span> and <span lang="ar" dir="rtl">حَامِيَةٌ</span> as if the ayah ended there.</li>
<li>Read the same words and go on with the next word in your copy. Listen for the n that comes back.</li>
<li>Open Al-Ghashiyah (88). From the second ayah to the sixteenth, nearly every one ends in a round ta with tanween. Stop on each.</li>
</ol>
<p>Children meet tanween in the fifth lesson of <a href="/blog/noorani-qaida-lessons">Noorani Qaida</a>. If you read already and are unsure where to stop, that is a good question for a <a href="/free-trial">trial lesson</a>: three days, free, with every plan except the Weekend plan.</p>
<h2>Questions about tanween</h2>
<h3>What is tanween in Arabic?</h3><p>A doubled fatha, kasra or damma at the end of a word. It is read as the vowel plus n: an, in or un.</p>
<h3>What is the difference between tanween and noon sakinah?</h3><p>To the ear there is none, and the rules are the same. A noon sakinah is a written letter that can also stand inside a word and is still said when you stop. Tanween is only a sign, stands at the end and falls away when you stop.</p>
<h3>Are there tanween letters?</h3><p>No. Any letter at the end of a word can carry the sign. What people mean are the letters that follow it, because they decide how the n is read.</p>
<h3>What are do zabar, do zer and do pesh?</h3><p>The Urdu names for fathatain, kasratain and dammatain. Do means two.</p>$h$,
  '/images/plates/chart-tanween-v1-1200.webp', 'Chart of the three tanween signs on the letter ba, ban, bin and bun, and how each sounds when you stop',
  'Tajweed', array['Tajweed', 'Quran reading'], 'Online Quran College', 4, 'published',
  'Tanween in Arabic: Fathatain, Kasratain, Dammatain',
  'Tanween is a doubled vowel sign that adds an n: an, in or un. How to read it when you go on, when you stop, and before a word that starts with alif.',
  'tanween', now() - interval '3 minutes'
where not exists (select 1 from public.blog_posts where slug = 'tanween-in-arabic');

insert into public.blog_posts (slug, locale, title, excerpt, body_html, cover_url, cover_alt, category, tags, author_name, reading_minutes, status, seo_title, seo_description, seo_focus_keyword, published_at)
select 'izhar-letters', 'en', 'Izhar letters: the six that keep the noon clear',
  'Six letters from the throat, an example for each inside a word and between two words, and three words that you meet only once in the whole Quran.',
  $h$<p><strong>There are six izhar letters: <span lang="ar" dir="rtl">ء ه ع ح غ خ</span>. When one of them follows a noon sakinah (<span lang="ar" dir="rtl">نْ</span>) or a tanween, you say the noon clearly.</strong> You don’t hum, and you don’t pause. All six are made in the throat, so the rule is also called izhar halqi, the izhar of the throat.</p>
<h2>The six letters in the Quran</h2>
<p>The table goes from the deepest place in the throat to the highest. The last column says how often the letter causes izhar in the whole Quran. We counted from the Hafs text, reading on from word to word within each ayah.</p>
<table><thead><tr><th scope="col">Letter</th><th scope="col">Inside one word</th><th scope="col">Between two words</th><th scope="col">Times</th></tr></thead><tbody>
<tr><td><span lang="ar" dir="rtl">ء</span> hamza</td><td><span lang="ar" dir="rtl">وَيَنْـَٔوْنَ</span> (6:26)</td><td><span lang="ar" dir="rtl">مَنْ ءَامَنَ</span> (2:62)</td><td>1,253</td></tr>
<tr><td><span lang="ar" dir="rtl">ه</span> ha</td><td><span lang="ar" dir="rtl">يَنْهَوْنَ</span> (6:26)</td><td><span lang="ar" dir="rtl">مِنْ هَادٍ</span> (13:33)</td><td>732</td></tr>
<tr><td><span lang="ar" dir="rtl">ع</span> ʿayn</td><td><span lang="ar" dir="rtl">أَنْعَمْتَ</span> (1:7)</td><td><span lang="ar" dir="rtl">مِنْ عَلَقٍ</span> (96:2)</td><td>593</td></tr>
<tr><td><span lang="ar" dir="rtl">ح</span> ḥa</td><td><span lang="ar" dir="rtl">وَٱنْحَرْ</span> (108:2)</td><td><span lang="ar" dir="rtl">وَمِنْ حَيْثُ</span> (2:149)</td><td>215</td></tr>
<tr><td><span lang="ar" dir="rtl">غ</span> ghayn</td><td><span lang="ar" dir="rtl">فَسَيُنْغِضُونَ</span> (17:51)</td><td><span lang="ar" dir="rtl">مِّنْ غِلٍّ</span> (7:43)</td><td>82</td></tr>
<tr><td><span lang="ar" dir="rtl">خ</span> kha</td><td><span lang="ar" dir="rtl">وَٱلْمُنْخَنِقَةُ</span> (5:3)</td><td><span lang="ar" dir="rtl">مِّنْ خَوْفٍ</span> (106:4)</td><td>134</td></tr>
</tbody></table>
<p>That makes 3,009 places. If you have little time, begin with hamza and ha. Together they are two thirds of all of them.</p>
<h2>Three words you meet only once</h2>
<p>Look at the second column again. Inside a single word, a noon sakinah meets hamza only in 6:26, ghayn only in 17:51 and kha only in 5:3. Teachers like to ask for these three. With ha it is the opposite: it happens inside a word 615 times, mostly in small words such as minhu, minhum and ʿanhum.</p>
<h2>Izhar after a tanween</h2>
<p>The same six letters work after a tanween, which always stands at the end of a word: <span lang="ar" dir="rtl">سَلَٰمٌ هِيَ</span> (97:5), <span lang="ar" dir="rtl">نَارٌ حَامِيَةٌ</span> (101:11), <span lang="ar" dir="rtl">جَنَّةٍ عَالِيَةٍ</span> (88:10), <span lang="ar" dir="rtl">كُفُوًا أَحَدٌ</span> (112:4), <span lang="ar" dir="rtl">أَجْرٌ غَيْرُ</span> (95:6). Say the n of the tanween as clearly as a written noon. In copies that follow the Madinah print the two strokes of the tanween stand level, one exactly above the other, when izhar follows.</p>
<h2>Why these six?</h2>
<p>A noon is made with the tip of the tongue behind the upper front teeth. The throat is the other end of the road. When two neighbouring sounds are far apart, neither pulls on the other, so nothing has to change. The letters of <a href="/blog/idgham-letters">idgham</a> are the opposite case: they are made close to the noon and swallow it.</p>
<h2>What goes wrong</h2>
<ul>
<li><strong>Humming.</strong> Someone who has just learned ikhfa holds every noon for two counts. In izhar the noon is as short as in “ten”.</li>
<li><strong>A little extra vowel.</strong> <span lang="ar" dir="rtl">مِنْ عَلَقٍ</span> becomes <em>mina ʿalaq</em>. Put the tongue up for the noon and leave it there until the throat takes over.</li>
<li><strong>A gap.</strong> Some readers stop for a moment to be sure that the noon is clear. Clear doesn’t mean separate.</li>
<li><strong>Forgetting the tanween.</strong> The written noon is read well, and two words later the tanween before <span lang="ar" dir="rtl">ح</span> is hidden in the nose.</li>
</ul>
<h2>Other rules with the same name</h2>
<p>Izhar only means “making clear”, so you will hear the word in three more places.</p>
<table><thead><tr><th scope="col">Name</th><th scope="col">What is said clearly</th><th scope="col">Example</th></tr></thead><tbody>
<tr><td>Izhar shafawi</td><td>A meem sakinah before any letter except <span lang="ar" dir="rtl">ب</span> and <span lang="ar" dir="rtl">م</span></td><td><span lang="ar" dir="rtl">أَلَمْ تَرَ</span> (105:1)</td></tr>
<tr><td>Izhar qamari</td><td>The l of <em>al-</em> before a <a href="/blog/sun-and-moon-letters">moon letter</a></td><td><span lang="ar" dir="rtl">وَٱلْقَمَرِ</span> (91:2)</td></tr>
<tr><td>Izhar mutlaq</td><td>The noon in four words in which <span lang="ar" dir="rtl">ي</span> or <span lang="ar" dir="rtl">و</span> follows inside the word</td><td><span lang="ar" dir="rtl">ٱلدُّنْيَا</span> (2:85)</td></tr>
</tbody></table>
<h2>Ten minutes of practice</h2>
<ol>
<li>Say each letter after a short <em>an</em>: <span lang="ar" dir="rtl">أَنْأَ، أَنْهَ، أَنْعَ، أَنْحَ، أَنْغَ، أَنْخَ</span>. The n must sound the same six times.</li>
<li>Read Al-Ghashiyah (88). It has 26 short ayahs and six izhar. Find them before you begin.</li>
<li>Record the surah and listen only to the noons.</li>
<li>Then take a page with all four noon rules mixed. Our <a href="/blog/noon-sakinah-and-tanween-rules">table of the noon rules</a> helps you to name each one.</li>
</ol>
<p>A teacher hears in one line whether your noon is clear. In our <a href="/courses/tajweed">Tajweed lessons</a> you work on one rule at a time. You can <a href="/free-trial">try three days free</a> on every plan except the Weekend plan, without a card.</p>
<h2>Questions about izhar</h2>
<h3>How many izhar letters are there?</h3><p>Six: <span lang="ar" dir="rtl">ء ه ع ح غ خ</span>. Before all other letters the noon merges, changes or hides.</p>
<h3>Is there ghunnah in izhar?</h3><p>None that you hold. A noon always has a trace of sound in the nose, because that is what makes it a noon. You just don’t lengthen it.</p>
<h3>What is the difference between izhar and ikhfa?</h3><p>In izhar the tongue touches the place of noon and the sound is short. In <a href="/blog/ikhfa-letters">ikhfa</a> the tongue stays away from that place and the sound is held in the nose for about two counts.</p>
<h3>Does izhar apply when I stop on the word?</h3><p>When you stop, there is no next letter and no rule. A noon sakinah is then simply said, and a tanween is dropped.</p>$h$,
  '/images/plates/chart-izhar-v1-1200.webp', 'Chart of the six izhar letters by their place in the throat: hamza and ha deepest, ayn and ha in the middle, ghayn and kha at the top',
  'Tajweed', array['Tajweed'], 'Online Quran College', 4, 'published',
  'Izhar Letters: All 6 with Quran Examples',
  'The six izhar letters are hamza, ha, ʿayn, ḥa, ghayn and kha. See each one in the Quran, how often it comes, and which mistakes to listen for.',
  'izhar letters', now() - interval '4 minutes'
where not exists (select 1 from public.blog_posts where slug = 'izhar-letters');

insert into public.blog_posts (slug, locale, title, excerpt, body_html, cover_url, cover_alt, category, tags, author_name, reading_minutes, status, seo_title, seo_description, seo_focus_keyword, published_at)
select 'idgham-letters', 'en', 'Idgham: six letters that swallow the noon',
  'Four letters keep a sound in the nose and two do not. With an example for each, the words where the rule does not apply, and what idgham means for other letters.',
  $h$<p><strong>Idgham means merging. A noon sakinah (<span lang="ar" dir="rtl">نْ</span>) or a tanween merges into the next letter when that letter is one of six: <span lang="ar" dir="rtl">ي ر م ل و ن</span>.</strong> The six are collected in the word <span lang="ar" dir="rtl">يَرْمَلُونَ</span>. Before four of them, <span lang="ar" dir="rtl">ي ن م و</span>, you keep a nasal sound for two counts. Before <span lang="ar" dir="rtl">ل</span> and <span lang="ar" dir="rtl">ر</span> nothing is left of the noon.</p>
<h2>All six letters with examples</h2>
<table><thead><tr><th scope="col">Letter</th><th scope="col">After a noon</th><th scope="col">After a tanween</th><th scope="col">Times in the Quran</th></tr></thead><tbody>
<tr><td><span lang="ar" dir="rtl">و</span> waw</td><td><span lang="ar" dir="rtl">مِن وَرَآئِهِم</span> (85:20)</td><td><span lang="ar" dir="rtl">وَفَٰكِهَةً وَأَبًّا</span> (80:31)</td><td>1,460</td></tr>
<tr><td><span lang="ar" dir="rtl">م</span> meem</td><td><span lang="ar" dir="rtl">مِن مَّآءٍ</span> (86:6)</td><td><span lang="ar" dir="rtl">سُرُرٌ مَّرْفُوعَةٌ</span> (88:13)</td><td>1,298</td></tr>
<tr><td><span lang="ar" dir="rtl">ي</span> ya</td><td><span lang="ar" dir="rtl">فَمَن يَعْمَلْ</span> (99:7)</td><td><span lang="ar" dir="rtl">وُجُوهٌ يَوْمَئِذٍ</span> (88:2)</td><td>970</td></tr>
<tr><td><span lang="ar" dir="rtl">ن</span> noon</td><td><span lang="ar" dir="rtl">مِن نِّعْمَةٍ</span> (92:19)</td><td><span lang="ar" dir="rtl">يَوْمَئِذٍ نَّاعِمَةٌ</span> (88:8)</td><td>205</td></tr>
<tr><td><span lang="ar" dir="rtl">ل</span> lam</td><td><span lang="ar" dir="rtl">يَكُن لَّهُۥ</span> (112:4)</td><td><span lang="ar" dir="rtl">وَيْلٌ لِّكُلِّ</span> (104:1)</td><td>748</td></tr>
<tr><td><span lang="ar" dir="rtl">ر</span> ra</td><td><span lang="ar" dir="rtl">مِّن رَّبِّهِمْ</span> (2:5)</td><td><span lang="ar" dir="rtl">عِيشَةٍ رَّاضِيَةٍ</span> (101:7)</td><td>287</td></tr>
</tbody></table>
<p>We counted 4,968 places in the Hafs text. In 3,933 of them you keep the nasal sound, and in 1,035 you don’t. Nearly three out of four come after a tanween, so look at the ends of words first.</p>
<h2>With ghunnah: ya, noon, meem, waw</h2>
<p>Ghunnah is the sound that comes through the nose. Read <span lang="ar" dir="rtl">فَمَن يَعْمَلْ</span> (99:7): your tongue doesn’t go up for the noon at all. It goes straight to the <span lang="ar" dir="rtl">ي</span>, while the nose hums for about two counts. Learners remember these four letters with the word <span lang="ar" dir="rtl">يَنْمُو</span>.</p>
<p>There is a small difference inside the group. Before <span lang="ar" dir="rtl">ن</span> and <span lang="ar" dir="rtl">م</span> the noon disappears completely, and the page shows a shaddah on the next letter. Before <span lang="ar" dir="rtl">ي</span> and <span lang="ar" dir="rtl">و</span> a trace of it stays in the nose, so most books call the merging incomplete. Copies that follow the Madinah print show no shaddah there. Many copies from Pakistan and India do, and the reading is the same.</p>
<h2>Without ghunnah: lam and ra</h2>
<p>Here there is nothing to hold. <span lang="ar" dir="rtl">وَيْلٌ لِّكُلِّ</span> (104:1) is read <em>waylul-likulli</em>, and <span lang="ar" dir="rtl">مِّن رَّبِّهِمْ</span> (2:5) is read <em>mir-rabbihim</em>. Go directly into the second letter and press on it for a moment, as its shaddah tells you. A hum before <span lang="ar" dir="rtl">ل</span> or <span lang="ar" dir="rtl">ر</span> is one of the commonest mistakes.</p>
<h2>Where the noon does not merge</h2>
<ul>
<li><strong>Inside one word.</strong> Idgham needs two words. In four words of the Quran a <span lang="ar" dir="rtl">ي</span> or a <span lang="ar" dir="rtl">و</span> follows the noon inside the same word, and it stays clear: <span lang="ar" dir="rtl">ٱلدُّنْيَا</span> (2:85), <span lang="ar" dir="rtl">بُنْيَٰنٌ</span> (61:4), <span lang="ar" dir="rtl">صِنْوَانٌ</span> (13:4) and <span lang="ar" dir="rtl">قِنْوَانٌ</span> (6:99).</li>
<li><strong>At 75:27.</strong> In <span lang="ar" dir="rtl">مَنْۜ رَاقٍ</span> the reader pauses for a moment without breathing, so the noon can’t reach the <span lang="ar" dir="rtl">ر</span>. This is how Hafs is read by the route that most printed copies follow.</li>
<li><strong>When you stop.</strong> If you stop after the first word, there is nothing to merge into.</li>
</ul>
<h2>Idgham of other letters</h2>
<p>The noon is not the only letter that merges. Later in your lessons you will meet these, and the page marks them all with a shaddah on the second letter.</p>
<table><thead><tr><th scope="col">What meets</th><th scope="col">Example</th><th scope="col">How it sounds</th></tr></thead><tbody>
<tr><td>Two meems (idgham shafawi)</td><td><span lang="ar" dir="rtl">قُلُوبِهِم مَّرَضٌ</span> (2:10)</td><td>One long meem, held for two counts</td></tr>
<tr><td>The same letter twice</td><td><span lang="ar" dir="rtl">وَقَد دَّخَلُواْ</span> (5:61)</td><td><em>wa qad-dakhalū</em></td></tr>
<tr><td>Two letters from one place</td><td><span lang="ar" dir="rtl">قَد تَّبَيَّنَ</span> (2:256)</td><td><em>qat-tabayyana</em></td></tr>
<tr><td>Two letters from places close together</td><td><span lang="ar" dir="rtl">وَقُل رَّبِّ</span> (17:24)</td><td><em>wa qur-rabbi</em></td></tr>
</tbody></table>
<h2>A surah to practise with</h2>
<p>Az-Zalzalah (99) is the best short surah for idgham. It has 36 words and six places where a noon or a tanween merges. Mark them with a pencil before you read. In five of them you hum before a <span lang="ar" dir="rtl">ي</span>. In one, <span lang="ar" dir="rtl">أَشْتَاتًا لِّيُرَوْاْ</span> (99:6), you don’t.</p>
<p>If the names are new to you, read the <a href="/blog/noon-sakinah-and-tanween-rules">four noon rules in one table</a> first. In <a href="/courses/tajweed">Tajweed lessons</a> a teacher listens for the length of the hum, which is hard to judge alone. The <a href="/free-trial">free trial</a> lasts three days and comes with every plan except the Weekend plan.</p>
<h2>Questions about idgham</h2>
<h3>What are the letters of idgham?</h3><p><span lang="ar" dir="rtl">ي ر م ل و ن</span>: ya, ra, meem, lam, waw and noon. Together they spell yarmalūn.</p>
<h3>Which idgham letters have ghunnah?</h3><p>Four of them: <span lang="ar" dir="rtl">ي ن م و</span>. Lam and ra have none.</p>
<h3>How long do I hold idgham with ghunnah?</h3><p>About two counts, the same as in ikhfa. A count is roughly the time in which you open or close one finger.</p>
<h3>What is the difference between idgham and ikhfa?</h3><p>In idgham the noon goes into the next letter. In <a href="/blog/ikhfa-letters">ikhfa</a> it stays a sound of its own in the nose, and the next letter is said normally.</p>$h$,
  '/images/plates/chart-idgham-v1-1200.webp', 'Chart of the six idgham letters: ya, noon, meem and waw in green with a nasal sound, lam and ra in grey without one',
  'Tajweed', array['Tajweed'], 'Online Quran College', 4, 'published',
  'Idgham Letters: With and Without Ghunnah, Examples',
  'The six idgham letters are ya, ra, meem, lam, waw and noon. Which four keep the nasal sound, an example for each, the exceptions and the other kinds.',
  'idgham letters', now() - interval '5 minutes'
where not exists (select 1 from public.blog_posts where slug = 'idgham-letters');

insert into public.blog_posts (slug, locale, title, excerpt, body_html, cover_url, cover_alt, category, tags, author_name, reading_minutes, status, seo_title, seo_description, seo_focus_keyword, published_at)
select 'iqlab-letter-and-examples', 'en', 'Iqlab: one letter turns a noon into a meem',
  'The shortest of the noon rules: one letter, one tiny sign on the page, and all twelve places in Juz Amma where you can practise it.',
  $h$<p><strong>Iqlab means turning over. When a noon sakinah or a tanween comes before the letter <span lang="ar" dir="rtl">ب</span>, you don’t say an n. You say a soft m and hum it through the nose for about two counts.</strong> It is the shortest of the four noon rules, because it has only one letter.</p>
<h2>How it sounds</h2>
<p>Take <span lang="ar" dir="rtl">مِنۢ بَعْدِ</span> (98:4). You see a noon, and you say <em>mim baʿdi</em>. English does the same thing without noticing: say “ten boys” quickly and listen to the n. The lips are already closing for the b, so the n becomes an m.</p>
<p>In Tajweed you do this on purpose and give it time. The lips meet lightly, the sound goes through the nose for about two counts, and then the <span lang="ar" dir="rtl">ب</span> opens. If you press the lips hard, it turns into an ordinary meem. Some teachers ask you to leave a hair’s breadth between the lips. Follow the teacher you learn with; the length is the same.</p>
<h2>The sign on the page</h2>
<p>You don’t have to spot the <span lang="ar" dir="rtl">ب</span> yourself. Most printed copies put a tiny meem above the noon, or in place of the second stroke of the tanween:</p>
<table><thead><tr><th scope="col">What stands before the ba</th><th scope="col">Example</th><th scope="col">You say</th></tr></thead><tbody>
<tr><td>A noon inside one word</td><td><span lang="ar" dir="rtl">ٱنۢبَعَثَ</span> (91:12)</td><td><em>imbaʿatha</em></td></tr>
<tr><td>A noon at the end of a word</td><td><span lang="ar" dir="rtl">مَنۢ بَخِلَ</span> (92:8)</td><td><em>mam bakhila</em></td></tr>
<tr><td>Tanween with damma</td><td><span lang="ar" dir="rtl">حِلُّۢ بِهَٰذَا</span> (90:2)</td><td><em>ḥillum bihādhā</em></td></tr>
<tr><td>Tanween with kasra</td><td><span lang="ar" dir="rtl">كِرَامِۭ بَرَرَةٍ</span> (80:16)</td><td><em>kirāmim bararah</em></td></tr>
<tr><td>Tanween with fatha</td><td><span lang="ar" dir="rtl">لَنَسْفَعَۢا بِٱلنَّاصِيَةِ</span> (96:15)</td><td><em>lanasfaʿam bin-nāṣiyah</em></td></tr>
</tbody></table>
<p>In the last row the noon of a verb is written like a tanween. It is read the same way.</p>
<h2>How often it comes</h2>
<p>We counted 562 places in the Hafs text: 270 after a noon and 292 after a tanween. In 71 of them the noon and the <span lang="ar" dir="rtl">ب</span> stand inside one word, as in <span lang="ar" dir="rtl">أَنۢبِئْهُم</span> (2:33). One phrase accounts for almost a fifth of all iqlab: “after”, <span lang="ar" dir="rtl">مِنۢ بَعْدِ</span>, comes with its different endings 104 times. Learn that one well and you have a good part of the rule.</p>
<h2>All twelve places in Juz Amma</h2>
<p>The last part of the Quran, which most people know best, has only twelve within an ayah. That is one evening of practice.</p>
<table><thead><tr><th scope="col">Surah and ayah</th><th scope="col">The words</th></tr></thead><tbody>
<tr><td>ʿAbasa (80:16)</td><td><span lang="ar" dir="rtl">كِرَامِۭ بَرَرَةٍ</span></td></tr>
<tr><td>ʿAbasa (80:27)</td><td><span lang="ar" dir="rtl">فَأَنۢبَتْنَا</span></td></tr>
<tr><td>At-Takwir (81:9)</td><td><span lang="ar" dir="rtl">ذَنۢبٍ</span></td></tr>
<tr><td>At-Tariq (86:7)</td><td><span lang="ar" dir="rtl">مِنۢ بَيْنِ</span></td></tr>
<tr><td>Al-Fajr (89:23)</td><td><span lang="ar" dir="rtl">يَوْمَئِذِۭ بِجَهَنَّمَ</span></td></tr>
<tr><td>Al-Balad (90:2)</td><td><span lang="ar" dir="rtl">حِلُّۢ بِهَٰذَا</span></td></tr>
<tr><td>Ash-Shams (91:12)</td><td><span lang="ar" dir="rtl">ٱنۢبَعَثَ</span></td></tr>
<tr><td>Ash-Shams (91:14)</td><td><span lang="ar" dir="rtl">بِذَنۢبِهِمْ</span></td></tr>
<tr><td>Al-Layl (92:8)</td><td><span lang="ar" dir="rtl">مَنۢ بَخِلَ</span></td></tr>
<tr><td>Al-ʿAlaq (96:15)</td><td><span lang="ar" dir="rtl">لَنَسْفَعَۢا بِٱلنَّاصِيَةِ</span></td></tr>
<tr><td>Al-Bayyinah (98:4)</td><td><span lang="ar" dir="rtl">مِنۢ بَعْدِ</span></td></tr>
<tr><td>Al-Humazah (104:4)</td><td><span lang="ar" dir="rtl">لَيُنۢبَذَنَّ</span></td></tr>
</tbody></table>
<p>If you read on without stopping at the end of an ayah, you meet two more: from 80:14 to 80:15 and from 85:20 to 85:21.</p>
<h2>What goes wrong</h2>
<ul>
<li><strong>Saying the n first.</strong> The tongue goes up, and only then do the lips close. Keep the tongue down.</li>
<li><strong>Too short.</strong> Without the two counts it sounds like everyday speech.</li>
<li><strong>Missing it in a tanween.</strong> The noon in <span lang="ar" dir="rtl">مِنۢ بَعْدِ</span> is easy to see. The one in <span lang="ar" dir="rtl">حِلُّۢ بِهَٰذَا</span> is only a sign above a letter.</li>
</ul>
<p>Iqlab sounds exactly like a meem before <span lang="ar" dir="rtl">ب</span>, as in <span lang="ar" dir="rtl">تَرْمِيهِم بِحِجَارَةٍ</span> (105:4). That rule is called ikhfa shafawi. Only the letter you see on the page is different.</p>
<p>The other three rules are in our guide to <a href="/blog/noon-sakinah-and-tanween-rules">noon sakinah and tanween</a>. To have somebody listen to your lips and your timing, look at the <a href="/courses/tajweed">Tajweed lessons</a> or begin with the <a href="/free-trial">three-day free trial</a>. It comes with every plan except the Weekend plan.</p>
<h2>Questions about iqlab</h2>
<h3>How many letters does iqlab have?</h3><p>Only one, the letter <span lang="ar" dir="rtl">ب</span>. Before no other letter does a noon turn into a meem.</p>
<h3>What does iqlab mean?</h3><p>Turning something over or changing it. The noon is changed into a meem in the reading, while the writing stays as it is.</p>
<h3>Is there ghunnah in iqlab?</h3><p>Yes, for about two counts, as in ikhfa and in idgham with ghunnah.</p>
<h3>Does iqlab happen when I stop?</h3><p>No. If you stop on the first word, the <span lang="ar" dir="rtl">ب</span> is no longer the next letter. The noon is then read plainly.</p>$h$,
  '/images/plates/chart-iqlab-v1-1200.webp', 'The words min baʿdi (Quran 98:4) with a teacher''s notes: a tiny meem marks the noon, you say m and hum for two counts because of the ba',
  'Tajweed', array['Tajweed'], 'Online Quran College', 3, 'published',
  'Iqlab: Letter, Rule and Examples from the Quran',
  'Iqlab has one letter, ba. Before it a noon sakinah or tanween becomes a soft meem. With the sign on the page and all twelve places in Juz Amma.',
  'iqlab letters', now() - interval '6 minutes'
where not exists (select 1 from public.blog_posts where slug = 'iqlab-letter-and-examples');

insert into public.blog_posts (slug, locale, title, excerpt, body_html, cover_url, cover_alt, category, tags, author_name, reading_minutes, status, seo_title, seo_description, seo_focus_keyword, published_at)
select 'how-many-surahs-in-the-quran', 'en', 'How many surahs are in the Quran? Ayahs, words and the longest and shortest',
  '114 surahs and 6,236 ayahs, and where the number 6,666 comes from. With the longest and shortest surah and ayah, counted from the text.',
  $h$<p><strong>The Quran has 114 surahs. In the copies most people use they hold 6,236 ayahs and about 77,400 words.</strong> The longest surah is Al-Baqarah (2) with 286 ayahs. The shortest is Al-Kawthar (108) with three ayahs and ten words.</p>
<h2>The Quran in numbers</h2>
<table><thead><tr><th scope="col">What</th><th scope="col">How many</th><th scope="col">Good to know</th></tr></thead><tbody>
<tr><td>Surahs</td><td>114</td><td>113 begin with the bismillah; At-Tawbah (9) doesn’t</td></tr>
<tr><td>Ayahs</td><td>6,236</td><td>In the Kufan count, which is printed in copies of the Hafs reading</td></tr>
<tr><td>Words</td><td>77,428</td><td>Our count of the words as they are separated in print</td></tr>
<tr><td>Letters</td><td>About 325,000</td><td>Every count differs, because it depends on what you call a letter</td></tr>
<tr><td>Juz</td><td>30</td><td>About 20 pages each; <a href="/blog/how-many-juz-in-the-quran">all 30 with their pages</a></td></tr>
<tr><td>Pages</td><td>604</td><td>In the Madinah print</td></tr>
<tr><td>Places of sajdah</td><td>15</td><td>Not every school of law counts all of them; <a href="/blog/sajdah-in-the-quran">the list</a></td></tr>
</tbody></table>
<p>The bismillah still appears 114 times. The one that is missing before At-Tawbah stands inside An-Naml, in the letter of Sulayman: <span lang="ar" dir="rtl">بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</span> (27:30).</p>
<h2>Why do some people say 6,666 verses?</h2>
<p>Because it is easy to remember. You will find the number in old schoolbooks and on many websites, and no printed copy has that many ayahs. Add up the 114 surahs in yours and you get 6,236. <a href="https://dergipark.org.tr/en/pub/hid/issue/66270/939361">A study of the counts</a> says the same: 6,666 is widely known and not accurate.</p>
<p>There is a real difference behind it, but a small one. The early teachers in Kufa, Basra, Makkah, Madinah and Damascus had the same text and did not always end an ayah at the same word. Their totals lie between <a href="https://ejournal.uinmadura.ac.id/index.php/nuansa/article/view/6188">6,204 in Basra and 6,236 in Kufa</a>. One example: <span lang="ar" dir="rtl">الٓمٓ</span> (2:1) is an ayah of its own in the Kufan count and part of the next ayah in the others. Not a letter is added or missing.</p>
<h2>The five longest surahs</h2>
<table><thead><tr><th scope="col">Surah</th><th scope="col">Ayahs</th><th scope="col">Words</th><th scope="col">Pages in the Madinah print</th></tr></thead><tbody>
<tr><td>Al-Baqarah (2)</td><td>286</td><td>6,117</td><td>2 to 49</td></tr>
<tr><td>An-Nisa (4)</td><td>176</td><td>3,747</td><td>77 to 106</td></tr>
<tr><td>Al Imran (3)</td><td>200</td><td>3,481</td><td>50 to 76</td></tr>
<tr><td>Al-Aʿraf (7)</td><td>206</td><td>3,320</td><td>151 to 176</td></tr>
<tr><td>Al-Anʿam (6)</td><td>165</td><td>3,050</td><td>128 to 150</td></tr>
</tbody></table>
<p>If you go by ayahs, Ash-Shuʿara (26) is second with 227. But they are short: the whole surah has 1,318 words, fewer than half of what Al Imran has.</p>
<h2>The shortest surahs</h2>
<table><thead><tr><th scope="col">Surah</th><th scope="col">Ayahs</th><th scope="col">Words</th></tr></thead><tbody>
<tr><td>Al-Kawthar (108)</td><td>3</td><td>10</td></tr>
<tr><td>Al-ʿAsr (103)</td><td>3</td><td>14</td></tr>
<tr><td>Al-Ikhlas (112)</td><td>4</td><td>15</td></tr>
<tr><td>Quraysh (106)</td><td>4</td><td>17</td></tr>
<tr><td>An-Nasr (110)</td><td>3</td><td>19</td></tr>
<tr><td>An-Nas (114)</td><td>6</td><td>20</td></tr>
</tbody></table>
<p>Three surahs have three ayahs: Al-Kawthar, Al-ʿAsr and An-Nasr. All the short ones are in the last juz, which is why people begin to memorise there. The full list is in our guide to <a href="/blog/juz-amma-surahs">Juz Amma</a>.</p>
<h2>The longest and the shortest ayah</h2>
<p>The longest is 2:282. It has 128 words and fills a page, and it is about writing down a loan. At the other end, 28 ayahs are a single word. Some are only letters, such as <span lang="ar" dir="rtl">طه</span> (20:1). Others are whole statements, such as <span lang="ar" dir="rtl">ٱلرَّحْمَٰنُ</span> (55:1), the Most Merciful.</p>
<h2>Where is the middle?</h2>
<p>By number of surahs the middle is after surah 57. By words it is in surah 18, Al-Kahf. The long surahs stand at the front, so the first 18 surahs hold about as many words as the other 96 together. That is good news for anyone who starts reading at the front and feels slow. The second half of the list goes much faster.</p>
<h2>Makki and Madani</h2>
<p>Surahs revealed before the move to Madinah are called Makki, those after it Madani. In the usual list 86 are Makki and 28 are Madani. Scholars place a few surahs differently, so you may read other numbers.</p>
<p>Numbers don’t teach you to read. If you want to get through your first surah with somebody listening, look at <a href="/courses/quran-nazara">Quran reading with Tajweed</a> or, if the letters are new, <a href="/courses/noorani-qaida">Noorani Qaida</a>. The <a href="/free-trial">free trial</a> lasts three days on every plan except the Weekend plan.</p>
<h2>Questions about the surahs of the Quran</h2>
<h3>How many surahs are in the Quran?</h3><p>114. The first is Al-Fatihah and the last is An-Nas.</p>
<h3>How many verses are in the Quran?</h3><p>6,236 in the count used with the Hafs reading. Other early counts are between 6,204 and 6,236 for the same text.</p>
<h3>What is the longest surah?</h3><p>Al-Baqarah (2), with 286 ayahs on 48 pages of the Madinah print.</p>
<h3>What is the shortest surah?</h3><p>Al-Kawthar (108). It has three ayahs, ten words and 42 letters.</p>
<h3>Which surah has no bismillah?</h3><p>At-Tawbah (9).</p>$h$,
  '/images/plates/chart-surahs-v1-1200.webp', 'Chart of the Quran in numbers: 114 surahs, 6,236 ayahs and 77,428 words, with bars for the five longest surahs by words',
  'First steps', array['Quran reading'], 'Online Quran College', 4, 'published',
  'How Many Surahs in the Quran? Verses, Longest, Shortest',
  'The Quran has 114 surahs and 6,236 ayahs. See the longest and the shortest surah and ayah, the number of words, and why some people say 6,666 verses.',
  'how many surahs in the quran', now() - interval '7 minutes'
where not exists (select 1 from public.blog_posts where slug = 'how-many-surahs-in-the-quran');

insert into public.blog_posts (slug, locale, title, excerpt, body_html, cover_url, cover_alt, category, tags, author_name, reading_minutes, status, seo_title, seo_description, seo_focus_keyword, published_at)
select 'juz-amma-surahs', 'en', 'Juz Amma: all 37 surahs, and which to learn first',
  'Every surah of the last juz with its meaning, ayahs and words, the ten shortest in a good order, and how long the whole of it takes at your pace.',
  $h$<p><strong>Juz Amma is the last of the thirty parts of the Quran. It holds 37 surahs, from An-Naba (78) to An-Nas (114), with 564 ayahs on 23 pages.</strong> It is called after its first word, <span lang="ar" dir="rtl">عَمَّ</span> (78:1). Most people learn it first, because its surahs are short and are heard in the prayers every day.</p>
<h2>The ten to begin with</h2>
<p>These are the shortest by number of words, which says more than the number of ayahs. All ten together have 189 words. That is about as long as one long surah at the other end of the juz: An-Naziʿat has 179.</p>
<table><thead><tr><th scope="col">Surah</th><th scope="col">Words</th><th scope="col">Why it is a good place to start</th></tr></thead><tbody>
<tr><td>Al-Kawthar (108)</td><td>10</td><td>Three ayahs that all end in the same sound</td></tr>
<tr><td>Al-ʿAsr (103)</td><td>14</td><td>Three ayahs, and the third says one thing twice</td></tr>
<tr><td>Al-Ikhlas (112)</td><td>15</td><td>Most people know the sound of it already</td></tr>
<tr><td>Quraysh (106)</td><td>17</td><td>Four ayahs; take care with the first word</td></tr>
<tr><td>An-Nasr (110)</td><td>19</td><td>Three longer ayahs, good for breathing</td></tr>
<tr><td>An-Nas (114)</td><td>20</td><td>One word comes back at the end of five ayahs</td></tr>
<tr><td>Al-Fil (105)</td><td>23</td><td>A story, so the order stays in your mind</td></tr>
<tr><td>Al-Masad (111)</td><td>23</td><td>Every ayah ends with an echo on the last letter</td></tr>
<tr><td>Al-Falaq (113)</td><td>23</td><td>The same beginning, <span lang="ar" dir="rtl">مِن شَرِّ</span>, four times</td></tr>
<tr><td>Al-Maʿun (107)</td><td>25</td><td>Seven ayahs, and none has more than five words</td></tr>
</tbody></table>
<p>Al-Kafirun (109) has only one word more than Al-Maʿun and is harder than it looks. Its ayahs are so alike that you go in circles. Learn it when the ten are safe.</p>
<h2>All 37 surahs of Juz Amma</h2>
<table><thead><tr><th scope="col">Surah</th><th scope="col">Meaning of the name</th><th scope="col">Ayahs</th><th scope="col">Words</th></tr></thead><tbody>
<tr><td>An-Naba (78)</td><td>The News</td><td>40</td><td>173</td></tr>
<tr><td>An-Naziʿat (79)</td><td>Those Who Pull Out</td><td>46</td><td>179</td></tr>
<tr><td>ʿAbasa (80)</td><td>He Frowned</td><td>42</td><td>133</td></tr>
<tr><td>At-Takwir (81)</td><td>The Folding Up</td><td>29</td><td>104</td></tr>
<tr><td>Al-Infitar (82)</td><td>The Splitting</td><td>19</td><td>80</td></tr>
<tr><td>Al-Mutaffifin (83)</td><td>Those Who Give Short Measure</td><td>36</td><td>169</td></tr>
<tr><td>Al-Inshiqaq (84)</td><td>The Bursting Open</td><td>25</td><td>107</td></tr>
<tr><td>Al-Buruj (85)</td><td>The Constellations</td><td>22</td><td>109</td></tr>
<tr><td>At-Tariq (86)</td><td>The Night Comer</td><td>17</td><td>61</td></tr>
<tr><td>Al-Aʿla (87)</td><td>The Most High</td><td>19</td><td>72</td></tr>
<tr><td>Al-Ghashiyah (88)</td><td>The Overwhelming</td><td>26</td><td>92</td></tr>
<tr><td>Al-Fajr (89)</td><td>The Dawn</td><td>30</td><td>137</td></tr>
<tr><td>Al-Balad (90)</td><td>The City</td><td>20</td><td>82</td></tr>
<tr><td>Ash-Shams (91)</td><td>The Sun</td><td>15</td><td>54</td></tr>
<tr><td>Al-Layl (92)</td><td>The Night</td><td>21</td><td>71</td></tr>
<tr><td>Ad-Duha (93)</td><td>The Morning Light</td><td>11</td><td>40</td></tr>
<tr><td>Ash-Sharh (94)</td><td>The Relief</td><td>8</td><td>27</td></tr>
<tr><td>At-Tin (95)</td><td>The Fig</td><td>8</td><td>34</td></tr>
<tr><td>Al-ʿAlaq (96)</td><td>The Clinging Substance</td><td>19</td><td>72</td></tr>
<tr><td>Al-Qadr (97)</td><td>The Night of Decree</td><td>5</td><td>30</td></tr>
<tr><td>Al-Bayyinah (98)</td><td>The Clear Proof</td><td>8</td><td>94</td></tr>
<tr><td>Az-Zalzalah (99)</td><td>The Earthquake</td><td>8</td><td>36</td></tr>
<tr><td>Al-ʿAdiyat (100)</td><td>The Runners</td><td>11</td><td>40</td></tr>
<tr><td>Al-Qariʿah (101)</td><td>The Striking Calamity</td><td>11</td><td>36</td></tr>
<tr><td>At-Takathur (102)</td><td>The Race for More</td><td>8</td><td>28</td></tr>
<tr><td>Al-ʿAsr (103)</td><td>Time</td><td>3</td><td>14</td></tr>
<tr><td>Al-Humazah (104)</td><td>The Slanderer</td><td>9</td><td>33</td></tr>
<tr><td>Al-Fil (105)</td><td>The Elephant</td><td>5</td><td>23</td></tr>
<tr><td>Quraysh (106)</td><td>The Quraysh</td><td>4</td><td>17</td></tr>
<tr><td>Al-Maʿun (107)</td><td>Small Kindnesses</td><td>7</td><td>25</td></tr>
<tr><td>Al-Kawthar (108)</td><td>Abundance</td><td>3</td><td>10</td></tr>
<tr><td>Al-Kafirun (109)</td><td>Those Who Disbelieve</td><td>6</td><td>26</td></tr>
<tr><td>An-Nasr (110)</td><td>The Help</td><td>3</td><td>19</td></tr>
<tr><td>Al-Masad (111)</td><td>The Palm Fibre</td><td>5</td><td>23</td></tr>
<tr><td>Al-Ikhlas (112)</td><td>Sincerity</td><td>4</td><td>15</td></tr>
<tr><td>Al-Falaq (113)</td><td>The Daybreak</td><td>5</td><td>23</td></tr>
<tr><td>An-Nas (114)</td><td>People</td><td>6</td><td>20</td></tr>
</tbody></table>
<p>We counted the words as they are separated in the printed Hafs text, 2,308 in all. The opening bismillah is not included.</p>
<h2>How long will it take?</h2>
<p>Take the 2,308 words and divide. With new words on five days a week and the other two for revision, it looks like this:</p>
<table><thead><tr><th scope="col">New words a day</th><th scope="col">About as much as</th><th scope="col">The whole juz</th></tr></thead><tbody>
<tr><td>10</td><td>Al-Kawthar</td><td>46 weeks</td></tr>
<tr><td>20</td><td>An-Nas</td><td>23 weeks</td></tr>
<tr><td>30</td><td>Al-Qadr</td><td>15 to 16 weeks</td></tr>
</tbody></table>
<p>This is arithmetic, not a promise. Illness, exams and Ramadan are not in it. What makes the difference is revision: if you only learn new surahs, the first ones are gone when you reach the last. <a href="/blog/sabaq-sabqi-manzil-explained">Sabaq, sabqi and manzil</a> is the old way to share out a day between new and old.</p>
<h2>In which order?</h2>
<ol>
<li>Al-Fatihah, if you don’t know it by heart yet. It is not part of Juz Amma, but no prayer is without it.</li>
<li>The ten above. With a surah a week that is one school term.</li>
<li>The other surahs under 40 words: 109, 94, 102, 97, 104, 95, 99, 101. Then 93 and 100, with 40 each.</li>
<li>From Ash-Shams (91) on, learn two or three ayahs at a time instead of a whole surah.</li>
<li>The long ones last: ʿAbasa, Al-Fajr, Al-Mutaffifin, An-Naba and An-Naziʿat.</li>
</ol>
<p>Learn from the page as soon as you can read it. A surah learned by ear carries its small mistakes with it for years. If you can’t read yet, take the first ten by ear with a teacher and learn the letters at the same time in <a href="/courses/noorani-qaida">Noorani Qaida</a>.</p>
<h2>With a teacher</h2>
<p>In our <a href="/courses/hifz-quran">Hifz course</a> you can choose Juz Amma as your goal instead of the whole Quran. The teacher hears the new lines, the lines of the week and an older surah in every lesson. The <a href="/free-trial">trial</a> is free for three days on every plan except the Weekend plan. Begin with a surah you think you know, and see what the teacher hears.</p>
<h2>Questions about Juz Amma</h2>
<h3>How many surahs are in Juz Amma?</h3><p>37, from An-Naba (78) to An-Nas (114). They have 564 ayahs.</p>
<h3>Is Juz Amma the same as juz 30?</h3><p>Yes. It is also called the thirtieth para. The other parts and their first words are in our <a href="/blog/how-many-juz-in-the-quran">list of all 30 juz</a>.</p>
<h3>What is the easiest surah to memorise?</h3><p>Al-Kawthar (108) is the shortest: three ayahs and ten words. Many people already know Al-Ikhlas (112) from hearing it.</p>
<h3>Which surah in Juz Amma is the longest?</h3><p>An-Naziʿat (79), with 46 ayahs and 179 words. An-Naba (78) comes close with 173 words.</p>
<h3>How old should a child be to start?</h3><p>Many children repeat the shortest surahs before they can read. Learning a whole juz needs reading and a little patience; see <a href="/blog/is-my-child-ready-for-hifz">is my child ready for Hifz?</a></p>$h$,
  '/images/plates/chart-amma-v1-1200.webp', 'Chart of Juz Amma, the 37 surahs from 78 to 114, with the ten shortest marked in gold',
  'Hifz', array['Hifz', 'Quran reading'], 'Online Quran College', 5, 'published',
  'Juz Amma: List of All 37 Surahs & the Easiest First',
  'Juz Amma is the last of the 30 parts of the Quran: 37 surahs, 564 ayahs, 23 pages. Every surah with its length, the ten easiest first, and a plan.',
  'juz amma', now() - interval '8 minutes'
where not exists (select 1 from public.blog_posts where slug = 'juz-amma-surahs');

insert into public.blog_posts (slug, locale, title, excerpt, body_html, cover_url, cover_alt, category, tags, author_name, reading_minutes, status, seo_title, seo_description, seo_focus_keyword, published_at)
select 'sajdah-in-the-quran', 'en', 'Sajdah in the Quran: the fifteen places and what to do there',
  'A table with surah, ayah, juz and page, which places the schools of law count, and what readers do when they come to one.',
  $h$<p><strong>There are fifteen places in the Quran where readers make a sajdah, a prostration. All scholars agree on ten of them. The schools of law differ about the other five, so you will hear 14, 15 or 11, depending on whom you ask.</strong> The page marks each place with the sign <span lang="ar" dir="rtl">۩</span>.</p>
<h2>All fifteen places</h2>
<p>Juz and page are those of the Madinah print, which many apps also use.</p>
<table><thead><tr><th scope="col">Surah and ayah</th><th scope="col">Juz</th><th scope="col">Page</th><th scope="col">Who counts it</th></tr></thead><tbody>
<tr><td>Al-Aʿraf (7:206)</td><td>9</td><td>176</td><td>All</td></tr>
<tr><td>Ar-Raʿd (13:15)</td><td>13</td><td>251</td><td>All</td></tr>
<tr><td>An-Nahl (16:50)</td><td>14</td><td>272</td><td>All</td></tr>
<tr><td>Al-Isra (17:109)</td><td>15</td><td>293</td><td>All</td></tr>
<tr><td>Maryam (19:58)</td><td>16</td><td>309</td><td>All</td></tr>
<tr><td>Al-Hajj (22:18)</td><td>17</td><td>334</td><td>All</td></tr>
<tr><td>Al-Hajj (22:77)</td><td>17</td><td>341</td><td>Shafiʿi, Hanbali</td></tr>
<tr><td>Al-Furqan (25:60)</td><td>19</td><td>365</td><td>All</td></tr>
<tr><td>An-Naml (27:26)</td><td>19</td><td>379</td><td>All</td></tr>
<tr><td>As-Sajdah (32:15)</td><td>21</td><td>416</td><td>All</td></tr>
<tr><td>Ṣad (38:24)</td><td>23</td><td>454</td><td>Hanafi, Maliki</td></tr>
<tr><td>Fussilat (41:38)</td><td>24</td><td>480</td><td>All</td></tr>
<tr><td>An-Najm (53:62)</td><td>27</td><td>528</td><td>All but Maliki</td></tr>
<tr><td>Al-Inshiqaq (84:21)</td><td>30</td><td>589</td><td>All but Maliki</td></tr>
<tr><td>Al-ʿAlaq (96:19)</td><td>30</td><td>597</td><td>All but Maliki</td></tr>
</tbody></table>
<h2>Why the numbers differ</h2>
<ul>
<li><strong>14 in the Hanafi school:</strong> with Ṣad, without the second place in Al-Hajj.</li>
<li><strong>14 in the Shafiʿi school:</strong> with both places in Al-Hajj. The one in Ṣad is a prostration of thanks for them, not one of recitation. The better known Hanbali view is the same.</li>
<li><strong>11 in the Maliki school:</strong> without the second place in Al-Hajj and without the three in the last part of the Quran.</li>
<li><strong>15</strong> if you count every place that one of them counts. Many printed copies mark all fifteen.</li>
</ul>
<p>None of this changes the text. If you learned one number at home and your teacher uses another, ask which school it comes from.</p>
<h2>How the sajdah is made</h2>
<p>You finish the ayah, say Allahu akbar, go down into one prostration and get up again. In it many people say the words of every sajdah. ʿAishah also reported what the Prophet ﷺ used to say: “I have prostrated my face to the One Who created it, and made its hearing and vision” (Jami’ at-Tirmidhi 580).</p>
<p>The schools differ on the details: whether you stand first, whether you say salam at the end, and what happens during the prayer. Most scholars ask for wudu and for facing the qiblah, as in prayer. For your own case, ask a scholar you follow.</p>
<h2>Is it a duty?</h2>
<p>In the Hanafi school it is wajib, required, for the one who recites and the one who listens. The other three schools call it a sunnah: rewarded, and no sin if left. Their evidence includes ʿUmar, who made the sajdah on one Friday and left it on the next, and said that nobody sins by leaving it (Sahih al-Bukhari 1077).</p>
<p>All agree that it is worth a great deal. The Prophet ﷺ said that when a person recites a sajdah and prostrates, Shaytan goes away weeping (Sahih Muslim 81).</p>
<h2>How to find it on the page</h2>
<p>Look for <span lang="ar" dir="rtl">۩</span> at the end of the ayah. In the Madinah print the word that speaks of prostration also has a line above it, and the margin says <span lang="ar" dir="rtl">سجدة</span>. Four of the places cover two or three ayahs that belong together, so the sign stands at the end of the last one: 16:50, 17:109, 27:26 and 41:38. That is why some lists give the ayah before.</p>
<h2>In a lesson</h2>
<p>Children often read past the sign because they are busy with the words. When you prepare a page, look for it first and mark it with a pencil. In an online lesson, tell the teacher when you reach one. You can ask how it is done in your school of law and practise it once.</p>
<p>Two of the fifteen are in the last juz, so learners who memorise <a href="/blog/juz-amma-surahs">Juz Amma</a> meet them early. If you are still working on fluent reading, our <a href="/courses/quran-nazara">Quran reading course</a> goes through the signs on the page as they come. You can <a href="/free-trial">try it free for three days</a> on every plan except the Weekend plan.</p>
<h2>Questions about sajdah in the Quran</h2>
<h3>How many sajdahs are in the Quran?</h3><p>Fifteen places are marked. Hanafis and Shafiʿis count 14 of them, though not the same 14, and Malikis count 11.</p>
<h3>Which surah has two sajdahs?</h3><p>Al-Hajj (22), at ayahs 18 and 77. The second is counted in the Shafiʿi and Hanbali schools.</p>
<h3>Is Surah As-Sajdah the only one with a sajdah?</h3><p>No. Surah As-Sajdah (32) is named after its ayah 15, but thirteen other surahs have one too.</p>
<h3>Do I need wudu for it?</h3><p>Most scholars say yes. If you are not in that state when you reach the ayah, ask a scholar whether you should make it later.</p>$h$,
  '/images/plates/chart-sajdah-v1-1200.webp', 'Chart of the fifteen places of sajdah in the Quran by surah and ayah: ten in green that all schools count and five in gold that not all of them count',
  'First steps', array['Quran reading'], 'Online Quran College', 4, 'published',
  'Sajdah in the Quran: All 15 Places, Juz and Page',
  'Where the verses of prostration are, with surah, ayah, juz and page. Why some count 14, 15 or 11, what the sign looks like and how the sajdah is made.',
  'sajdah in the quran', now() - interval '9 minutes'
where not exists (select 1 from public.blog_posts where slug = 'sajdah-in-the-quran');

insert into public.blog_posts (slug, locale, title, excerpt, body_html, cover_url, cover_alt, category, tags, author_name, reading_minutes, status, seo_title, seo_description, seo_focus_keyword, published_at)
select 'hafiz-meaning', 'en', 'What is a hafiz? Hifz, hafiza and huffaz explained',
  'Somebody who keeps the whole Quran by heart. Where the word comes from, what a hafiz knows in numbers, how you become one, and why the work never ends.',
  $h$<p><strong>A hafiz is a person who has memorised the whole Quran and can recite it without looking at the page.</strong> The Arabic word means “one who keeps” or “one who guards”. A woman is called a hafiza, several are huffaz, and the memorising itself is hifz.</p>
<table><thead><tr><th scope="col">Word</th><th scope="col">Arabic</th><th scope="col">Meaning</th></tr></thead><tbody>
<tr><td>Hifz</td><td><span lang="ar" dir="rtl">حِفْظ</span></td><td>Keeping, guarding; learning the Quran by heart</td></tr>
<tr><td>Hafiz</td><td><span lang="ar" dir="rtl">حَافِظ</span></td><td>A man or boy who knows the whole Quran by heart</td></tr>
<tr><td>Hafiza</td><td><span lang="ar" dir="rtl">حَافِظَة</span></td><td>A woman or girl who does</td></tr>
<tr><td>Huffaz</td><td><span lang="ar" dir="rtl">حُفَّاظ</span></td><td>The plural of hafiz</td></tr>
</tbody></table>
<h2>A word about keeping, not about cleverness</h2>
<p>All four words come from the letters <span lang="ar" dir="rtl">ح ف ظ</span>, and the Quran uses them for things that are guarded. Allah says of the reminder He sent down: “We are its guardians” (<span lang="ar" dir="rtl">لَحَٰفِظُونَ</span>, 15:9). The Quran is <span lang="ar" dir="rtl">لَوْحٍ مَّحْفُوظٍ</span>, “on a preserved tablet” (85:22). And in Ayat al-Kursi, keeping the heavens and the earth does not tire Him (2:255).</p>
<p>So a hafiz is not somebody who once learned the Quran. It is somebody who still has it.</p>
<h2>What a hafiz knows, in numbers</h2>
<p>114 surahs, 6,236 ayahs and about 77,400 words, on 604 pages of the Madinah print (<a href="/blog/how-many-surahs-in-the-quran">how the numbers are counted</a>). At two minutes a page, reciting all of it takes about twenty hours. Many huffaz go through it aloud once a year in the night prayers of Ramadan, one juz a night, and have somebody behind them who corrects a slip.</p>
<h2>How does a person become a hafiz?</h2>
<ol>
<li><strong>They learn to read well.</strong> A mistake that is memorised is hard to remove. That is why Hifz comes after <a href="/courses/quran-nazara">reading with Tajweed</a> and not before.</li>
<li><strong>They learn a few lines a day.</strong> The teacher hears them until they are right.</li>
<li><strong>They go back every day.</strong> New lines, the lines of the last week and older pages: <a href="/blog/sabaq-sabqi-manzil-explained">sabaq, sabqi and manzil</a>.</li>
<li><strong>They recite the whole of it to a teacher.</strong> In some countries a school or a board adds an examination and a certificate. What counts everywhere is a teacher who has heard all of it.</li>
</ol>
<p>How many years this takes depends on the lines per day. At half a page on five days a week it is about four and a half years, and at one page a little over two. <a href="/blog/how-long-does-hifz-take-online">The arithmetic</a> is in an article of its own.</p>
<h2>And afterwards?</h2>
<p>Afterwards the longer part begins. The Prophet ﷺ compared the memorised Quran to camels that slip out of their ropes if nobody looks after them (Sahih al-Bukhari 5033). A hafiz who recites one juz a day meets every page once a month. Whoever stops for a year has to learn large parts again.</p>
<p>There is also a promise. It will be said to the one who kept the Quran: recite and rise, for your place is at the last ayah you recite (Jami’ at-Tirmidhi 2914).</p>
<h2>Other places where you hear the word</h2>
<ul>
<li><strong>Allah hafiz.</strong> The goodbye used in Pakistan, India and Bangladesh means “may Allah be your guardian”. It has the same root and nothing to do with memorising.</li>
<li><strong>Al-Hafiz as a scholar’s title.</strong> In books of hadith it stands before the name of a scholar who knew a very large number of hadith with their chains, such as Ibn Hajar.</li>
<li><strong>Hafez, the poet.</strong> The Persian poet took his pen name from the word. He is said to have known the Quran by heart.</li>
<li><strong>Hafeez.</strong> With a long second vowel it is one of the names of Allah, the Preserver.</li>
</ul>
<h2>If you know a part of it</h2>
<p>There is no title for one juz or ten surahs, and none is needed. People just say how much they know. Most begin with the <a href="/blog/juz-amma-surahs">37 surahs of Juz Amma</a>, and for many that is the goal.</p>
<p>In our <a href="/courses/hifz-quran">Hifz course</a> you choose the goal yourself: the whole Quran, one juz or the surahs you want for your prayers. The teacher first listens to how you read. That works in the <a href="/free-trial">free trial</a> too, which lasts three days and comes with every plan except the Weekend plan.</p>
<h2>Questions about huffaz</h2>
<h3>Can a woman be a hafiza?</h3><p>Yes. Women have memorised and taught the Quran since the time of the Prophet ﷺ.</p>
<h3>Can an adult become a hafiz?</h3><p>Yes. Adults have less time and plan better. The number of days on which you really revise matters more than your age.</p>
<h3>Does a hafiz understand the Quran?</h3><p>Not automatically. Someone who speaks no Arabic can know every word by heart and need a translation. Many learn the <a href="/courses/quran-translation">meaning</a> alongside.</p>
<h3>Is hafiz a name?</h3><p>Also. In families it is often put before the name of someone who has completed Hifz, and some people have it as a first or family name.</p>$h$,
  '/images/plates/root-guarding-v1-1200.webp', 'The Arabic root ha-fa-zha and four words made from it: hifz, hafiz, hafiza and huffaz',
  'Hifz', array['Hifz'], 'Online Quran College', 4, 'published',
  'Hafiz Meaning: What Is a Hafiz of the Quran?',
  'A hafiz is someone who knows the whole Quran by heart. What hafiz, hafiza, huffaz and hifz mean, how a person becomes one, and what Allah hafiz means.',
  'hafiz meaning', now() - interval '10 minutes'
where not exists (select 1 from public.blog_posts where slug = 'hafiz-meaning');

insert into public.blog_posts (slug, locale, title, excerpt, body_html, cover_url, cover_alt, category, tags, author_name, reading_minutes, status, seo_title, seo_description, seo_focus_keyword, published_at)
select 'ijazah-and-hafs-an-asim', 'en', 'What is an ijazah, and what does “Hafs from Asim” mean?',
  'Two terms from teacher profiles, in plain words: what the permission says, whose reading most of us recite, and five questions to ask about a certificate.',
  $h$<p><strong>An ijazah is a permission. A teacher gives it to a student who has recited the Quran to them correctly, usually from beginning to end, and it allows the student to teach that recitation to others.</strong> “Hafs from Asim” is the name of the recitation that most people in the world learn. The two often stand together in a teacher’s profile, so here is what they mean.</p>
<h2>What an ijazah says</h2>
<p>The Arabic word means permission or licence. For the Quran it says three things:</p>
<ul>
<li>This person recited to me, and I corrected them until it was right.</li>
<li>They may recite and teach in this way.</li>
<li>I learned it from my teacher, who learned it from theirs. The names follow.</li>
</ul>
<p>That list of names is called the sanad, the chain. In a complete one it goes back, teacher by teacher, to the Prophet ﷺ. It reminds everyone that the Quran has been handed on by mouth and not only on paper.</p>
<h2>Who were Hafs and Asim?</h2>
<p>Asim ibn Abi an-Najud was a teacher of recitation in Kufa, in today’s Iraq. He died in the year 127 after the Hijrah (745). His own teacher, Abu Abd ar-Rahman as-Sulami, had learned from companions of the Prophet ﷺ. Hafs ibn Sulayman was Asim’s student. He died in the year 180 (796). What Hafs passed on from Asim is the reading printed in most copies today, from Egypt and Saudi Arabia to Turkey, Pakistan and Indonesia.</p>
<h2>Are there other readings?</h2>
<p>Yes. Ten are recognised, each with two transmitters, and scholars trace them all back to the Prophet ﷺ. In North and West Africa many people recite the reading of Warsh from Nafiʿ. The differences are mostly in the length and shade of a vowel. One example from al-Fatihah: Hafs reads <span lang="ar" dir="rtl">مَٰلِكِ</span> (1:4) with a long a, and Warsh reads the same word with a short one, <span lang="ar" dir="rtl">مَلِكِ</span>.</p>
<p>As a learner, stay with one. Everything on this site follows Hafs, by the route described in a poem called ash-Shatibiyyah. That is the route most printed copies and recordings use.</p>
<h2>What an ijazah does not tell you</h2>
<p>It says that somebody recites well and may teach. It doesn’t say that they are patient with a six-year-old, that they speak your language or that they are free on Tuesdays. For a child who is learning the letters, clear sounds and a kind voice matter more. For advanced Tajweed or Hifz, it is worth asking for.</p>
<table><thead><tr><th scope="col">You want to</th><th scope="col">How much an ijazah matters</th></tr></thead><tbody>
<tr><td>Learn the letters</td><td>Little. Look for patience and clear sounds</td></tr>
<tr><td>Read fluently with the first rules</td><td>It helps. Ask how the teacher corrects</td></tr>
<tr><td>Correct your Tajweed in detail</td><td>A lot</td></tr>
<tr><td>Memorise the whole Quran</td><td>A lot, together with experience in Hifz</td></tr>
<tr><td>Receive an ijazah yourself</td><td>Only someone who has one can give it</td></tr>
</tbody></table>
<h2>Five questions about a certificate</h2>
<ol>
<li>In which reading is it, and does it cover the whole Quran?</li>
<li>From whom did you receive it, and when?</li>
<li>Did you recite in person or online?</li>
<li>May I see it?</li>
<li>Do you still recite to your own teacher?</li>
</ol>
<p>A teacher who has one answers these with pleasure. A certificate for attending a course is something else. It can be useful, but it is not an ijazah.</p>
<h2>At Online Quran College</h2>
<p>Our <a href="/teachers">teacher profiles</a> say who has an ijazah and in which reading. If it matters to you, write it in the notes of the <a href="/free-trial">trial form</a>. The coordinator will tell you whether that teacher is free at your hour. More questions for a first talk are in our guide to <a href="/blog/online-quran-teacher-qualifications-child-safety-checks">teachers’ qualifications and child safety</a>.</p>
<h2>Questions about ijazah and Hafs</h2>
<h3>What does ijazah mean?</h3><p>Permission. For the Quran it is a teacher’s permission to recite and teach what the student has recited to them.</p>
<h3>Can I get an ijazah online?</h3><p>Some teachers give one after hearing the whole Quran in live video lessons, others only in person. Ask before you begin, and expect it to take years rather than months.</p>
<h3>Do I need an ijazah to recite the Quran?</h3><p>No. Nobody needs a certificate to read, to pray or to teach their own children what they know.</p>
<h3>What is Hafs an Asim?</h3><p>The reading of Asim of Kufa as his student Hafs passed it on. It is the one in most printed copies of the Quran.</p>
<h3>What is a sanad?</h3><p>The chain of teachers named in an ijazah, from the student back to the Prophet ﷺ.</p>$h$,
  '/images/plates/chart-sanad-v1-1200.webp', 'A chain of teachers: Asim of Kufa, died 745, his student Hafs, died 796, teacher after teacher, your teacher and you',
  'Teachers', array['Tajweed', 'Teachers'], 'Online Quran College', 4, 'published',
  'Ijazah Meaning, Sanad and Hafs an Asim Explained',
  'An ijazah is a teacher’s permission to pass on a recitation of the Quran. What it proves, what a sanad is, who Hafs and Asim were, and what to ask.',
  'ijazah meaning', now() - interval '11 minutes'
where not exists (select 1 from public.blog_posts where slug = 'ijazah-and-hafs-an-asim');

do $m$
declare edit record;
begin
  for edit in select * from (values
    ('noon-sakinah-and-tanween-rules',
     $l$Do not stretch the noon, and do not slip a vowel in after it.</p>$l$,
     $l$Do not stretch the noon, and do not slip a vowel in after it. Each letter has examples of its own in our guide to the <a href="/blog/izhar-letters">izhar letters</a>.</p>$l$),
    ('noon-sakinah-and-tanween-rules',
     $l$while tanween only comes at the end of one.</p>$l$,
     $l$while <a href="/blog/tanween-in-arabic">tanween</a> only comes at the end of one.</p>$l$),
    ('noon-sakinah-and-tanween-rules',
     $l$Close your lips gently. Pressing them hard turns it into an ordinary meem.</p>$l$,
     $l$Close your lips gently. Pressing them hard turns it into an ordinary meem. All twelve places in Juz Amma are listed under <a href="/blog/iqlab-letter-and-examples">iqlab</a>.</p>$l$),
    ('noon-sakinah-and-tanween-rules',
     $l$<p><strong>The exception is inside a word.</strong> Idgham happens between two words.$l$,
     $l$<p>The six letters one by one, and the other kinds of merging, are in our guide to <a href="/blog/idgham-letters">idgham</a>.</p>
<p><strong>The exception is inside a word.</strong> Idgham happens between two words.$l$),
    ('noon-sakinah-and-tanween-rules',
     $l$<td>3,134</td>$l$,
     $l$<td>3,135</td>$l$),
    ('tajweed-rules-for-beginners',
     $l$and the <a href="/blog/ikhfa-letters">15 ikhfa letters</a>.</p>$l$,
     $l$and the <a href="/blog/ikhfa-letters">15 ikhfa letters</a>. The other three have a page each: <a href="/blog/izhar-letters">izhar</a>, <a href="/blog/idgham-letters">idgham</a> and <a href="/blog/iqlab-letter-and-examples">iqlab</a>.</p>$l$),
    ('ikhfa-letters',
     $l$<p>In idgham the noon merges into the next letter, which is then doubled.$l$,
     $l$<p>In <a href="/blog/idgham-letters">idgham</a> the noon merges into the next letter, which is then doubled.$l$),
    ('makharij-explained-for-beginners',
     $l$so that you are listening for one thing only.</p>$l$,
     $l$so that you are listening for one thing only. The place of a letter also decides whether you say the l of <em>al-</em> before it: see <a href="/blog/sun-and-moon-letters">sun and moon letters</a>.</p>$l$),
    ('online-quran-learning-for-adults-who-cannot-read-arabic',
     $l$In the Quran the short vowels are printed as small marks above and below, so you never have to guess them.</p>$l$,
     $l$In the Quran the short vowels are printed as small marks above and below, the <a href="/blog/arabic-harakat">harakat</a>, so you never have to guess them.</p>$l$),
    ('adult-quran-beginner-first-month',
     $l$That is nearly all there is to it.</p>$l$,
     $l$That is nearly all there is to it. The other signs you will meet are explained under <a href="/blog/arabic-harakat">harakat</a>.</p>$l$),
    ('noorani-qaida-for-adults-online',
     $l$Editions differ a little. The order is nearly always this one:</p>$l$,
     $l$Editions differ a little. The order is nearly always this one, and <a href="/blog/noorani-qaida-lessons">all 17 lessons</a> have a page of their own:</p>$l$),
    ('how-long-to-learn-noorani-qaida',
     $l$<p>The seventeen lessons are not equally long.$l$,
     $l$<p>The <a href="/blog/noorani-qaida-lessons">seventeen lessons</a> are not equally long.$l$),
    ('noorani-qaida-home-practice-checklist',
     $l$The course is described on the <a href="/courses/noorani-qaida">Noorani Qaida page</a>.$l$,
     $l$What comes in which lesson is in our list of <a href="/blog/noorani-qaida-lessons">the 17 lessons</a>, and the course is described on the <a href="/courses/noorani-qaida">Noorani Qaida page</a>.$l$),
    ('how-many-juz-in-the-quran',
     $l$The Quran also has 114 surahs, and most surahs do not start where a juz starts.</p>$l$,
     $l$The Quran also has <a href="/blog/how-many-surahs-in-the-quran">114 surahs</a>, and most surahs do not start where a juz starts.</p>$l$),
    ('how-many-juz-in-the-quran',
     $l$The surahs are short, they are heard in prayer every day, and each one gives a quick sense of progress.$l$,
     $l$The surahs are short, they are heard in prayer every day, and each one gives a quick sense of progress. Our list of <a href="/blog/juz-amma-surahs">all 37 surahs of Juz Amma</a> shows the easiest first.$l$),
    ('is-my-child-ready-for-hifz',
     $l$The last one, Juz Amma, has 37 surahs, most of them short,$l$,
     $l$The last one, <a href="/blog/juz-amma-surahs">Juz Amma</a>, has 37 surahs, most of them short,$l$),
    ('how-to-choose-online-quran-recitation-lessons-for-beginners',
     $l$You can learn more short surahs, or you can read from the page$l$,
     $l$You can learn more <a href="/blog/juz-amma-surahs">short surahs from Juz Amma</a>, or you can read from the page$l$),
    ('online-hifz-classes-how-it-works',
     $l$It is the oldest way of learning the Quran,$l$,
     $l$It is the way in which every <a href="/blog/hafiz-meaning">hafiz</a> has learned the Quran,$l$),
    ('sabaq-sabqi-manzil-explained',
     $l$<p>This guide explains each part and how they fit into an online Hifz routine.</p>$l$,
     $l$<p>This guide explains each part and how they fit into an online Hifz routine. If the words around Hifz are new to you, start with <a href="/blog/hafiz-meaning">what a hafiz is</a>.</p>$l$),
    ('quran-stop-signs',
     $l$means something else: say the letter as <em>sin</em>.</p>$l$,
     $l$means something else: say the letter as <em>sin</em>. The sign that looks like a small ornament is none of these. It marks a <a href="/blog/sajdah-in-the-quran">place of sajdah</a>.</p>$l$),
    ('online-quran-teacher-qualifications-child-safety-checks',
     $l$<p>An ijazah is a teacher’s permission to pass on a recitation.$l$,
     $l$<p>An <a href="/blog/ijazah-and-hafs-an-asim">ijazah</a> is a teacher’s permission to pass on a recitation.$l$),
    ('how-to-choose-a-qualified-online-quran-teacher-for-your-child-in-australia',
     $l$<p>For a child who is learning the letters an ijazah is a bonus.$l$,
     $l$<p>For a child who is learning the letters an <a href="/blog/ijazah-and-hafs-an-asim">ijazah</a> is a bonus.$l$)
  ) as t(slug, old, new)
  loop
    update public.blog_posts set body_html = replace(body_html, edit.old, edit.new)
    where slug = edit.slug and locale = 'en' and position(edit.old in body_html) > 0 and position(edit.new in body_html) = 0;
  end loop;
end $m$;
