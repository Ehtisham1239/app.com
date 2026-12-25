-- 25 Dec 2026 (owner, in chat: check every rule in the Tajweed guides yourself, and give them good colours).
-- Every Quran quotation in the guides was compared with the Hafs text letter by letter, and every rule and count was
-- worked out again and compared with a separate published annotation of the whole Quran (scripts/check-tajweed-colours.mjs).
-- The rules held up. These are the corrections:
--  * ikhfa before the nearest letters is hidden more strongly, not shorter: the length is the same in every case;
--  * qaf and kaf, and dad and dal, differ in place as well as in weight;
--  * the one ra that Hafs reads with a tilt (11:41) and the two openings that stay clear (36:1, 68:1) were missing;
--  * four counts were one out: 21:88 has an ikhfa written with a small noon, 42:2 ends in the name of a letter, 68:1 is
--    read clearly and 75:27 is not merged;
--  * one example in the beginners' guide carried a sukoon sign that would mean a clear noon.
-- Twelve articles also get the new coloured charts as covers. Each text edit runs once, and only where the old words are
-- still in place; earlier versions stay in content_revisions.

do $m$
declare edit record;
begin
  for edit in select * from (values
    ('qalqalah-letters', $l$On stopping, 422 of them end with a qalqalah letter.$l$, $l$On stopping, 421 of them end with a qalqalah letter.$l$),
    ('qalqalah-letters', $l$followed by ba (162), qaf (41), ṭa (12) and jim (9).$l$, $l$followed by ba (162), qaf (40), ṭa (12) and jim (9).$l$),

    ('noon-sakinah-and-tanween-rules',
     $l$We then compared our count with the signs printed in the Madinah text, and the two agreed.$l$,
     $l$We then checked idgham, iqlab and ikhfa against a separate published annotation of the Quran, and the numbers agreed.$l$),
    ('noon-sakinah-and-tanween-rules', $l$<td>Ikhfa</td><td>5,300</td>$l$, $l$<td>Ikhfa</td><td>5,301</td>$l$),
    ('noon-sakinah-and-tanween-rules', $l$<td>Idgham with ghunnah</td><td>3,934</td>$l$, $l$<td>Idgham with ghunnah</td><td>3,933</td>$l$),
    ('noon-sakinah-and-tanween-rules',
     $l$<td>Izhar (including the four words above)</td><td>3,133</td>$l$,
     $l$<td>Izhar (including the four words above and 75:27)</td><td>3,134</td>$l$),
    ('noon-sakinah-and-tanween-rules', $l$<td>Idgham without ghunnah</td><td>1,036</td>$l$, $l$<td>Idgham without ghunnah</td><td>1,035</td>$l$),
    ('noon-sakinah-and-tanween-rules',
     $l$because Hafs pauses there for a moment without taking a breath.</p>$l$,
     $l$because Hafs pauses there for a moment without taking a breath.</p>
<p>Two surahs open with letters whose names end in a noon: <span lang="ar" dir="rtl">يسٓ</span> (36:1) and <span lang="ar" dir="rtl">نٓ</span> (68:1). If you read on into the <span lang="ar" dir="rtl">و</span> that follows, keep that noon clear too. This is how Hafs is read by the route most printed copies follow. The table leaves these two out.</p>$l$),

    ('ikhfa-letters', $l$(89:20)</td><td>125</td>$l$, $l$(89:20)</td><td>126</td>$l$),
    ('ikhfa-letters', $l$That is 5,300 places in all$l$, $l$That is 5,301 places in all$l$),
    ('ikhfa-letters',
     $l$The closer the next letter is to the place of noon, the less of the noon you hear.</p>$l$,
     $l$The closer the next letter is to the place of noon, the less of the noon you hear. Many teachers describe three levels, though some books do not list them. The length is about two counts in all three.</p>$l$),
    ('ikhfa-letters',
     $l$The nasal sound is short and close to the next letter, as in$l$,
     $l$The noon is hidden most strongly here and very little of it is left, as in$l$),

    ('heavy-letters-in-arabic',
     $l$These pairs are all words from the Quran. Only the weight of one letter separates them.$l$,
     $l$These pairs are all words from the Quran. Learners often say the heavy letter in the first column as the light letter in the second, and the word turns into another one.$l$),
    ('heavy-letters-in-arabic',
     $l$so scholars accept heavy or light.</p>$l$,
     $l$so scholars accept heavy or light. One more word stands apart: in <span lang="ar" dir="rtl">مَجْر۪ىٰهَا</span> (11:41) Hafs tilts the vowel of the <span lang="ar" dir="rtl">ر</span> towards a kasrah, and that <span lang="ar" dir="rtl">ر</span> is light.</p>$l$),

    ('tajweed-rules-for-beginners', $l$as in مِنْ قَبْلِ and$l$, $l$as in مِن قَبْلِ and$l$),
    ('tajweed-rules-for-beginners', $l$a Tanween (ً ٍ ٌ)$l$, $l$a Tanween (ـً ـٍ ـٌ)$l$),

    ('common-tajweed-mistakes',
     $l$Listen for the full sound only on these letters, and practise$l$,
     $l$Keep the full sound for these letters, and for ra and the lam of Allah where their own rules ask for it. You can practise$l$)
  ) as t(slug, old_text, new_text)
  loop
    update public.blog_posts set body_html = replace(body_html, edit.old_text, edit.new_text)
    where slug = edit.slug and locale = 'en' and status = 'published'
      and position(edit.old_text in body_html) > 0 and position(edit.new_text in body_html) = 0;
  end loop;
end $m$;

do $m$
declare cover record;
begin
  for cover in select * from (values
    ('qalqalah-letters', 'blog-qalqalah-letters-r1-1200.webp',
     '/images/plates/chart-qalqalah-v1-1200.webp',
     $l$Chart of the five qalqalah letters in blue: qaf, ta, ba, jim and dal, with the phrase qutbu jadd$l$),
    ('noon-sakinah-and-tanween-rules', 'blog-noon-sakinah-rules-r1-1200.webp',
     '/images/plates/chart-noon-v1-1200.webp',
     $l$Chart of the four noon sakinah and tanween rules in colour, izhar, idgham, iqlab and ikhfa, with the Arabic letters for each$l$),
    ('ikhfa-letters', 'blog-ikhfa-letters-r1-1200.webp',
     '/images/plates/chart-ikhfa-v1-1200.webp',
     $l$Chart of the 15 ikhfa letters in green, in three rows of five$l$),
    ('heavy-letters-in-arabic', 'blog-heavy-letters-r1-1200.webp',
     '/images/plates/chart-heavy-v1-1200.webp',
     $l$Chart of the seven heavy letters in navy, kha, sad, dad, ghayn, ta, qaf and za, with ra and lam, which change$l$),
    ('quran-stop-signs', 'blog-quran-stop-signs-r1-1200.webp',
     '/images/plates/chart-stops-v1-1200.webp',
     $l$Chart of six Quran stop signs with their meanings: stop, do not stop, stop or continue, better to continue, better to stop, and three dots$l$),
    ('how-many-juz-in-the-quran', 'blog-thirty-juz-r1-1200.webp',
     '/images/plates/chart-juz-v1-1200.webp',
     $l$Grid of the 30 juz of the Quran, numbered from 1 to 30, with 114 surahs, 60 hizb and 604 pages noted below$l$),
    ('tajweed-rules-for-beginners', 'guide-tajweed-r2-1200.webp',
     '/images/plates/chart-five-rules-v1-1200.webp',
     $l$Chart of five first Tajweed rules with a coloured example of each: noon sakinah, meem sakinah, qalqalah, ghunnah and madd$l$),
    ('makharij-explained-for-beginners', 'blog-tajweed-recitation-r2-1200.webp',
     '/images/plates/chart-makharij-v1-1200.webp',
     $l$Chart of where Arabic letters are formed: throat, tongue, lips, the open mouth and the nose, with the letters of each$l$),
    ('common-tajweed-mistakes', 'blog-feedback-practice-r2-1200.webp',
     '/images/plates/sound-pairs-v1-1200.webp',
     $l$Four pairs of Arabic letters that learners mix up: sin and sad, ta and heavy ta, ha and deep ha, kaf and qaf$l$),
    ('sabaq-sabqi-manzil-explained', 'course-hifz-memory-r2-1200.webp',
     '/images/plates/chart-hifz-parts-v1-1200.webp',
     $l$Chart of the three daily parts of Hifz: sabaq, today's new lines, sabqi, the recent pages, and manzil, everything before them$l$),
    ('how-long-does-hifz-take-online', 'course-hifz-memory-r2-1200.webp',
     '/images/plates/chart-hifz-time-v1-1200.webp',
     $l$Chart of how long memorising the Quran takes with new lines five days a week: 3 lines a day about 11 and a half years, 5 lines about 7, half a page about 4 and a half, one page about 2 years and 4 months$l$),
    ('ramadan-quran-plan-for-families', 'noorani-qaida-child-r2-1200.webp',
     '/images/plates/chart-ramadan-v1-1200.webp',
     $l$Chart for finishing the Quran in Ramadan: four pages after each of the five prayers make twenty pages, one juz a day$l$)
  ) as t(slug, old_file, url, alt)
  loop
    update public.blog_posts set cover_url = cover.url, cover_alt = cover.alt
    where slug = cover.slug and locale = 'en' and status = 'published' and cover_url like '%/' || cover.old_file;
  end loop;
end $m$;
