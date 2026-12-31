import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { tajweed } from "../src/lib/tajweed.js";
import { colourTajweed, colourWord, markArabic } from "../src/lib/tajweed-html.js";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
/** "مِ[nasal:ن] ..." is easier to read in a failure than a list of objects. */
const show = (text, ...topics) => tajweed(text, ...topics).map((part) => (part.rule ? `[${part.rule}:${part.text}]` : part.text)).join("");

test("noon sakinah and tanween follow the letter that comes next", () => {
  assert.equal(show("مِنْ عَلَقٍ", "noon"), "مِ[clear:نْ] [clear:عَ]لَقٍ");
  assert.equal(show("فَمَن يَعْمَلْ", "noon"), "فَمَ[nasal:ن] [nasal:يَ]عْمَلْ");
  assert.equal(show("مِّن رَّبِّهِمْ", "noon"), "مِّ[merged:ن] رَّبِّهِمْ");
  assert.equal(show("مِنۢ بَعْدِ", "noon"), "مِ[nasal:نۢ] [nasal:بَ]عْدِ");
  assert.equal(show("دَكًّا دَكًّا", "ikhfa"), "دَ[nasal:كًّ]ا [nasal:دَ]كًّا", "the alif under a tanween is not said, and the last tanween is a stop");
  assert.equal(show("أَحَدٌ", "noon"), "أَحَدٌ", "nothing follows a stop");
});

test("the exceptions of the noon rules stay clear", () => {
  for (const [text, marked] of [["ٱلدُّنْيَا", "نْيَ"], ["صِنْوَانٌ", "نْوَ"]]) assert.ok(show(text, "noon").includes(`[clear:${marked}]`), text);
  assert.equal(show("مَنْۜ رَاقٍ", "noon"), "مَ[clear:نْۜ] [clear:رَ]اقٍ", "Hafs pauses at 75:27");
  assert.equal(show("نٓ وَٱلْقَلَمِ", "noon"), "نٓ وَٱلْقَلَمِ", "the name of a letter, 68:1");
});

test("meem sakinah, ghunnah and the natural madd", () => {
  assert.equal(show("تَرْمِيهِم بِحِجَارَةٍ", "meem"), "تَرْمِيهِ[nasal:م] [nasal:بِ]حِجَارَةٍ");
  assert.equal(show("لَكُمْ دِينُكُمْ", "meem"), "لَكُ[clear:مْ] دِينُكُمْ");
  assert.equal(show("إِنَّ", "ghunnah"), "إِ[nasal:نَّ]");
  assert.equal(show("مِّن جُوعٍ", "ghunnah"), "مِّن جُوعٍ", "the first shaddah belongs to the word before");
  assert.equal(show("نّ مّ", "ghunnah"), "[nasal:نّ] [nasal:مّ]", "the letters shown on their own");
  assert.equal(show("قَالَ", "stretch"), "قَ[stretch:ا]لَ");
});

test("qalqalah needs a sukoon or a stop", () => {
  assert.equal(show("ٱلْفَلَقِ", "echo"), "ٱلْفَلَ[echo:قِ]");
  assert.equal(show("قَدْ أَفْلَحَ", "echo"), "قَ[echo:دْ] أَفْلَحَ");
  assert.equal(show("قُلْ أَعُوذُ بِرَبِّ ٱلْفَلَقِ", "echo"), "قُلْ أَعُوذُ بِرَبِّ ٱلْفَلَ[echo:قِ]", "a letter with a vowel does not echo");
  assert.equal(show("حُبًّا", "echo"), "حُبًّا", "stopping on a fathah tanween gives a long a");
  assert.equal(show("عٓسٓقٓ", "echo"), "عٓسٓقٓ", "42:2 ends in the name of a letter");
});

test("heavy letters, ra and the lam of Allah", () => {
  const ra = (text) => tajweed(text, "heavy").find((part) => part.text.includes("ر"))?.rule;
  assert.equal(ra("رَبِّ"), "heavy"); assert.equal(ra("رِحْلَةَ"), "light"); assert.equal(ra("فِرْعَوْنَ"), "light");
  assert.equal(ra("قِرْطَاسٍ"), "heavy", "a heavy letter follows in the word"); assert.equal(ra("ٱرْجِعِىٓ"), "heavy", "after a joining hamzah");
  assert.equal(ra("فِرْقٍ"), null, "26:63 is read both ways"); assert.equal(ra("مَجْر۪ىٰهَا"), "light", "the imalah of 11:41");
  assert.equal(ra("خَبِيرٌ"), "light", "stopping after a ya"); assert.equal(ra("ٱلْقَدْرِ"), "heavy", "stopping, with a fathah two letters back");
  const lam = (text) => tajweed(text, "heavy").find((part) => part.text.includes("لَّ"))?.rule;
  assert.equal(lam("قَالَ ٱللَّهُ"), "heavy"); assert.equal(lam("عَبْدُ ٱللَّهِ"), "heavy"); assert.equal(lam("ٱللَّهُ"), "heavy");
  assert.equal(lam("بِسْمِ ٱللَّهِ"), "light"); assert.equal(lam("لِلَّهِ"), "light"); assert.equal(lam("فِى ٱللَّهِ"), "light", "the long i shortens");
});

test("letters listed on their own take the colour of their group, words without vowel signs take none", () => {
  assert.equal(show("ي ن م و", "noon"), "[nasal:ي] [nasal:ن] [nasal:م] [nasal:و]");
  assert.equal(show("ل ر", "noon"), "[merged:ل] [merged:ر]");
  assert.equal(show("قُطْبُ جَدٍّ", "echo"), "[echo:قُطْبُ] [echo:جَدٍّ]");
  assert.equal(show("سكتة", "echo"), "سكتة"); assert.equal(show("القرآن", "noon"), "القرآن");
  assert.equal(show("قلى", "stop"), "[stop:قلى]");
  assert.equal(show("رَيْبَۛ فِيهِۛ هُدًى", "stop"), "رَيْ[stop:بَۛ] فِي[stop:هِۛ] هُدًى");
});

test("colouring never changes a letter, and joined letters stay joined across a colour", () => {
  for (const text of ["بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ", "وَمِن شَرِّ ٱلنَّفَّٰثَٰتِ فِى ٱلْعُقَدِ", "ٱلَّذِىٓ أَطْعَمَهُم مِّن جُوعٍ وَءَامَنَهُم مِّنْ خَوْفٍ"]) {
    assert.equal(tajweed(text, "echo", "noon", "meem", "ghunnah", "heavy", "stretch").map((part) => part.text).join(""), text);
    assert.equal(colourWord(text, "noon", "echo").replace(/<[^>]+>|\u200d/g, ""), text);
  }
  assert.equal(colourWord("ٱلْفَلَقِ", "echo"), 'ٱلْفَلَ\u200d<span class="tj-echo">\u200dقِ</span>');
  assert.equal(colourWord("مِن شَرِّ", "noon"), 'مِ\u200d<span class="tj-nasal">\u200dن</span> <span class="tj-nasal">شَ\u200d</span>\u200dرِّ');
});

test("Arabic typed straight into an article is marked as Arabic once", () => {
  assert.equal(markArabic("<p>before ب the Noon</p>"), '<p>before <span lang="ar" dir="rtl">ب</span> the Noon</p>');
  assert.equal(markArabic("<li>ء ه ع: say</li>"), '<li><span lang="ar" dir="rtl" class="whitespace-nowrap">ء ه ع</span>: say</li>', "a short phrase stays on one line");
  assert.doesNotMatch(markArabic("<li>ء ه ع ح غ خ: say</li>"), /nowrap/, "a long one may wrap on a phone");
  const marked = '<p><span lang="ar" dir="rtl">قَالَ</span> and <br><strong>x</strong> <em lang="ar"><b>ق</b></em></p>';
  assert.equal(markArabic(marked), marked);
});

test("a guide explains its colours before its first section, and other articles are left alone", () => {
  const html = '<p>Intro</p><h2>One</h2><p><span lang="ar" dir="rtl">ٱلْفَلَقِ</span></p>';
  const coloured = colourTajweed(html, "qalqalah-letters");
  assert.match(coloured, /^<p>Intro<\/p><p class="tajweed-key">In the Arabic examples, <b class="tajweed-swatch tj-echo">blue<\/b> marks the letter that echoes\.<\/p><h2>One/);
  assert.match(coloured, /<span class="tj-echo">/);
  assert.equal(colourTajweed(html, "how-many-juz-in-the-quran"), html);
  const lesson = colourTajweed('<p>a</p><h2>1. Noon Sakinah</h2><span lang="ar" dir="rtl">أَنتُمْ</span><h2>5. The natural Madd</h2><span lang="ar" dir="rtl">قَالَ</span><h2>How to practise</h2><span lang="ar" dir="rtl">قَالَ</span>', "tajweed-rules-for-beginners");
  assert.equal((lesson.match(/class="tj-nasal"/g) || []).length, 1); assert.equal((lesson.match(/class="tj-stretch"/g) || []).length, 1);
});

test("every rule has a colour that is readable on the article background", () => {
  const css = read("src/app/globals.css"), luminance = (hex) => {
    const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  for (const rule of ["nasal", "echo", "heavy", "stretch", "merged", "clear", "light", "stop"]) {
    const colour = css.match(new RegExp(`\\.tj-${rule}\\b[^{}]*\\{ --tj: (#[0-9a-f]{6})`))?.[1];
    assert.ok(colour, rule);
    for (const ground of ["#ffffff", "#f1f9ec"]) assert.ok((luminance(ground) + 0.05) / (luminance(colour) + 0.05) >= 4.5, `${rule} on ${ground}`);
  }
  const page = read("src/app/(site)/blog/[slug]/page.jsx");
  assert.match(page, /const text = markArabic\(cleanHtml\(post\.body_html(?:, \{ titles: await getLinkTitles\(\) \})?\)\);/);
  assert.match(page, /articleNavigation\(linkSources\(colourTajweed\(text, post\.slug\)\)\)/);
  assert.match(page, /articleQuestionAnswers\(text\)/, "structured data uses the plain text");
});
