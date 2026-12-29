-- 29 December 2026 (owner, written request in chat: as strong as possible for the most traffic, and live). Eleven guides that stand
-- near the top of Google got a test, a quiz or a calculator (src/lib/practice). Their search title and description now say so.
-- A title somebody has changed since keeps its words. Earlier texts stay in content_revisions, and a second run changes nothing.
update public.blog_posts as post
set seo_title = t.title, seo_description = t.description
from (values
    ('ikhfa-letters', '15 Ikhfa Letters with Quran Examples and a Chart', '15 Ikhfa Letters: Chart, Quran Examples and a Test',
     'All 15 ikhfa letters with a Quran example for each, how to hold the nasal sound and common mistakes. Then tap the letters and see if you know them all.'),
    ('izhar-letters', 'Izhar Letters: All 6 with Quran Examples', '6 Izhar Letters: Quran Examples and a Quick Test',
     'The six izhar letters are hamza, ha, ʿayn, ḥa, ghayn and kha. See each one in the Quran, which mistakes to listen for, and test yourself on the page.'),
    ('idgham-letters', 'Idgham Letters: With and Without Ghunnah, Examples', '6 Idgham Letters: With and Without Ghunnah, plus a Test',
     'The six idgham letters are ya, ra, meem, lam, waw and noon. Which four keep the nasal sound, an example for each, the exceptions, and a short test.'),
    ('qalqalah-letters', 'Qalqalah Letters: 5 Letters, Rules and Examples', '5 Qalqalah Letters: Rules, Examples and a Test',
     'The five qalqalah letters (qaf, ta, ba, jim, dal) with Quran examples, minor and major qalqalah, and a test: tap the letters that echo.'),
    ('heavy-letters-in-arabic', 'Heavy Letters in Arabic: 7 Letters, Chart and Rules', 'Heavy Letters in Arabic: 7 Letters, Chart and a Test',
     'The seven heavy letters in Arabic with word pairs from the Quran, when ra and the lam in Allah are heavy or light, and a test to see if you know them.'),
    ('sun-and-moon-letters', 'Sun and Moon Letters in Arabic, with Quran Words', 'Sun and Moon Letters in Arabic: Quran Words and a Test',
     'Arabic has 14 sun letters and 14 moon letters. See all 28 with a word from the Quran, learn to tell them apart, then find the sun letters yourself.'),
    ('noon-sakinah-and-tanween-rules', 'Noon Sakinah Rules: Izhar, Idgham, Iqlab, Ikhfa', 'Noon Sakinah Rules: Izhar, Idgham, Iqlab, Ikhfa + Quiz',
     'The four noon sakinah and tanween rules in one table, with their letters and Quran examples. Then a quiz: ten words from the Quran, and you name the rule.'),
    ('iqlab-letter-and-examples', 'Iqlab: Letter, Rule and Examples from the Quran', 'Iqlab: Letter, Rule, Quran Examples and a Quiz',
     'Iqlab has one letter, ba. Before it a noon sakinah or tanween becomes a soft meem. With the sign on the page, all twelve places in Juz Amma and a quiz.'),
    ('quran-stop-signs', 'Quran Stop Signs and Symbols: What Each One Means', 'Quran Stop Signs: What Each Symbol Means, with a Quiz',
     'What the small signs in the Quran mean: meem, jeem, laa, sala, qala and the three dots. With a chart, Ayat al-Kursi as an example and a short quiz.'),
    ('how-many-juz-in-the-quran', 'How Many Juz & Pages in the Quran? List of All 30', 'How Many Juz in the Quran? All 30, Pages and Juz Finder',
     'There are 30 juz and 604 pages in the common Madinah print of the Quran. See where each juz starts, or type a page or a surah and find its juz.'),
    ('how-long-does-it-take-to-read-the-quran', 'How Long Does It Take to Read the Quran? Time by Speed', 'How Long Does It Take to Read the Quran? Calculator',
     'About 20 hours at two minutes a page, 10 if you are fast and 50 if you read slowly. Type your own speed and see the hours, and the day you will finish.')
  ) as t(slug, before, title, description)
where post.slug = t.slug and post.locale = 'en' and post.seo_title = t.before;
