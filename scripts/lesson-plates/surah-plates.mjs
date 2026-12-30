// Two pictures for the surah pages, drawn from the same text as the pages (src/lib/surahs):
//   surah-NAME        the first ayahs on a page of the Quran, for the top of the page and for links that are shared
//   surah-NAME-card   a short surah with its reading and meaning under each ayah, to save or print
import { AYAH_RULES, partsOf, rulesOf } from "../../src/lib/ayah-rules.js";
import { latin } from "../../src/lib/latin.js";
import { BISMILLAH, SURAHS, ayahsOf, wordsIn } from "../../src/lib/surahs/index.js";
import { colourAyah } from "../../src/lib/tajweed-html.js";
import { ayahEnd } from "./theme.mjs";

const PAGE_WORDS = 56, CARD = { words: 56, ayahs: 11 };
const SHADES = { nasal: "green for a hum", stretch: "red for a long stretch", echo: "blue for an echo", clear: "gold for a clear noon", merged: "grey for a noon that is not heard" };
const list = (items) => (items.length > 1 ? `${items.slice(0, -1).join(", ")} and ${items.at(-1)}` : items[0]);
const words = (ayahs) => ayahs.reduce((sum, { text }) => sum + wordsIn(text).length, 0);
/** Which colours can be seen, for the description of the picture. */
function shades(ayahs) {
  const rules = ayahs.flatMap(({ text }) => partsOf(text).flatMap(rulesOf)).filter(({ rule }) => rule !== "madd-arid" && rule !== "madd-leen");
  return list(Object.keys(SHADES).filter((shade) => rules.some(({ rule }) => AYAH_RULES[rule].colour === shade)).map((shade) => SHADES[shade]));
}
/** As many whole ayahs as fit on the page, at least one. */
function opening(ayahs) {
  let n = 1;
  while (n < ayahs.length && words(ayahs.slice(0, n + 1)) <= PAGE_WORDS) n += 1;
  return ayahs.length === n || words(ayahs) <= PAGE_WORDS * 1.45 ? ayahs : ayahs.slice(0, n);
}
const capital = (text) => text[0].toUpperCase() + text.slice(1);
const place = ({ key }, ayahs, shown) => { const [surah] = key.split(":"); return `${surah}:${shown[0].number}${shown.length > 1 ? `–${shown.at(-1).number}` : ""}`; };
/** The green band with the name of the surah. The letters carry no vowel signs, so they are lifted to the middle. */
const band = ({ key, arabic }, box) => `<div style="${box};background:var(--deep);border:3px solid var(--gold);outline:3px solid var(--sun);outline-offset:4px;border-radius:44px;display:grid;place-items:center"><span class="a" style="font-size:46px;line-height:1;color:var(--sun);transform:translateY(-5px)">${key.includes(":") ? arabic : `سورة ${arabic}`}</span></div>`;

function onPage(surah) {
  const ayahs = ayahsOf(surah), shown = opening(ayahs), opens = !surah.key.includes(":") && surah.key !== "1";
  const text = shown.map((ayah) => `${partsOf(ayah.text).map(colourAyah).join(" ")} ${ayahEnd(ayah.number)}`).join(" ");
  return {
    files: { avif: [800, 1200], webp: [1200] }, quality: { avif: 50, webp: 72 },
    alt: `${capital(surah.say)} ${shown.length < ayahs.length ? `(${place(surah, ayahs, shown)}) ` : ""}in Arabic with Tajweed colours: ${shades(shown)}`,
    html: `<div class="plate page"><div class="leaf"></div>${band(surah, "position:absolute;left:330px;right:330px;top:94px;height:80px")}
${opens ? `<div class="q" style="position:absolute;top:184px;left:0;right:0;text-align:center;font-size:40px;line-height:1.9">${BISMILLAH.text}</div>` : ""}
<div data-fit="104" style="position:absolute;top:${opens ? 268 : 206}px;bottom:128px;left:98px;right:98px;display:grid;align-content:center"><div class="q" style="line-height:${/[\u06d6-\u06db]/.test(shown.map((ayah) => ayah.text).join("")) ? 2.08 : 1.86};text-align:center;text-wrap:balance">${text}</div></div>
<div style="position:absolute;left:104px;right:104px;bottom:82px;display:flex;justify-content:space-between;font:600 25px Outfit;color:#8f6c1c"><span>${capital(surah.name)} ${place(surah, ayahs, shown)}</span><span>onlinequrancollege.com</span></div></div>`,
  };
}

function asCard(surah) {
  const ayahs = ayahsOf(surah), split = ayahs.length === 1, opens = !split && surah.key !== "1";
  const rows = split ? partsOf(ayahs[0].text).map((part, i, all) => ({ parts: [part], en: ayahs[0].meanings[i], end: i === all.length - 1 && ayahs[0].number })) : ayahs.map(({ text, en, number }) => ({ parts: partsOf(text), en, end: number }));
  const row = ({ parts, en, end }) => `<div style="padding:${/[\u06d6-\u06db]/.test(parts.join("")) ? 32 : 16}px 0 18px;border-top:2px solid #eadfbf;text-align:center"><div class="q" style="font-size:58px;line-height:1.9;text-wrap:balance">${parts.map(colourAyah).join(" ")}${end ? `&nbsp;${ayahEnd(end)}` : ""}</div><div style="font:500 29px/1.45 Inter;color:var(--ink);margin-top:20px">${parts.map(latin).join(", ")}</div>${en ? `<div style="font:400 26px/1.45 Inter;color:var(--soft);margin-top:4px">${en}</div>` : ""}</div>`;
  return {
    width: 1200, grow: true, files: { avif: [800], webp: [1200] }, quality: { avif: 50, webp: 62 },
    alt: `${capital(surah.say)} with transliteration and English meaning under each ${split ? "part" : "ayah"}`,
    html: `<div class="plate page" style="height:auto"><div class="leaf"></div><div style="position:relative;padding:100px 104px 92px">
${band(surah, "height:88px;margin:0 240px")}
<div class="title" style="text-align:center;font-size:44px;margin-top:30px">${capital(surah.say)}</div><div style="text-align:center;font:400 28px Inter;color:var(--soft);margin:6px 0 ${opens ? 0 : 22}px">${surah.meaning}</div>
${opens ? `<div class="q" style="text-align:center;font-size:44px;line-height:2;margin-bottom:26px">${BISMILLAH.text}</div>` : ""}${rows.map(row).join("")}
<div style="display:flex;justify-content:space-between;font:600 26px Outfit;color:#8f6c1c;border-top:2px solid #eadfbf;padding-top:20px;margin-top:4px"><span>Meaning: M. Pickthall, 1930</span><span>onlinequrancollege.com</span></div></div></div>`,
  };
}

/** The surahs that are short enough for a card. */
const hasCard = (surah) => words(ayahsOf(surah)) <= CARD.words && ayahsOf(surah).length <= CARD.ayahs;
export const SURAH_PLATES = Object.fromEntries(SURAHS.flatMap((surah) => [[`surah-${surah.slug}`, onPage(surah)], ...(hasCard(surah) ? [[`surah-${surah.slug}-card`, asCard(surah)]] : [])]));
