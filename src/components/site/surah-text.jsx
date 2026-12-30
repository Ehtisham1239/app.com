import { Fragment } from "react";
import { Plus } from "@/components/site/icons";
import { NavigationLink as Link } from "@/components/site/navigation-link";
import { AYAH_RULES, partsOf, rulesOf } from "@/lib/ayah-rules";
import { easy, latin } from "@/lib/latin";
import { colourAyah } from "@/lib/tajweed-html";
import { BISMILLAH, countRules, wordsIn } from "@/lib/surahs";

// The parts every surah page is made of: the coloured text with its reading, meaning and rules, the switches above it, the table of the
// rules, and notes with words taken from the text. Everything is written by the server; the switches are plain CSS (.surah-view).
const LINK = "font-semibold text-leaf-700 underline underline-offset-4";
const arabicDigits = (number) => String(number).replace(/\d/g, (digit) => "٠١٢٣٤٥٦٧٨٩"[digit]);
// Said at every stop on a long vowel. It is in the table and in the notes; under each ayah it would only repeat itself.
const EVERYWHERE = new Set(["madd-arid", "madd-leen"]);

function Arabic({ html, children, className = "" }) {
  const props = { lang: "ar", dir: "rtl", className: `quran-text ${className}` };
  return html ? <span {...props} dangerouslySetInnerHTML={{ __html: html }} /> : <span {...props}>{children}</span>;
}

/** Words of an ayah on their own, without the pause signs behind them. */
const single = (word) => word.replace(/[\u06d6-\u06db]/g, "").trim();
const TOKEN = /\[\[(\d+):(\d+)(?:-(\d+))?\]\]/;
const wordsAt = (ayahs, [, ayah, from, to = from]) => single(wordsIn(ayahs[ayah - 1].text).slice(from - 1, Number(to)).join(" "));

/** A note in plain words. [[4:3-5]] becomes the words 3 to 5 of the fourth ayah on the page. */
export function Note({ children, ayahs }) {
  return children.split(/(\[\[[\d:-]+\]\])/).map((piece, i) => {
    const token = piece.match(TOKEN);
    return token ? <Arabic key={i} className="whitespace-nowrap text-[1.35em] leading-[1.6]">{wordsAt(ayahs, token)}</Arabic> : <Fragment key={i}>{piece}</Fragment>;
  });
}

/** The same note as plain text, for structured data. */
export const noteText = (note, ayahs) => note.replace(new RegExp(TOKEN, "g"), (...token) => wordsAt(ayahs, token));

const COLOURS = [
  ["nasal", "green", "a hum in the nose, two counts"],
  ["stretch", "red", "a long vowel held for more than two counts"],
  ["echo", "blue", "a letter that echoes"],
  ["clear", "gold", "a noon you say clearly"],
  ["merged", "grey", "a noon you don’t hear"],
];
const Fold = ({ title, children }) => (
  <details className="group rounded-2xl border border-line bg-white px-5 py-1 text-ink">
    <summary className="flex min-h-11 cursor-pointer items-center justify-between gap-4 font-semibold text-leaf-700">{title}<Plus className="size-5 shrink-0 text-gold-700 transition-transform group-open:rotate-45" aria-hidden="true" /></summary>
    <div className="pb-3 pt-1 leading-relaxed">{children}</div>
  </details>
);

/** What the colours mean, and the signs of the Latin line that English does not have. Folded, so that the text comes first. */
export function Keys() {
  return (
    <div data-article-tools className="mt-5 grid items-start gap-3 sm:grid-cols-2">
      <Fold title="What the colours mean">
        <ul className="grid gap-2">
          {COLOURS.map(([rule, colour, meaning]) => <li key={rule}><b className={`tj-${rule} tajweed-swatch`}>{colour}</b> {meaning}</li>)}
        </ul>
      </Fold>
      <Fold title="How to read the Latin letters">
        <ul className="grid gap-2">
          <li><b>ā ī ū</b> are long: hold them for two counts. A plain a, i or u is short.</li>
          <li><b>ʿ</b> is the letter ʿayn, from the middle of the throat. <b>ʾ</b> is a short catch in the throat.</li>
          <li><b>ḥ</b> is a strong breath from the throat, <b>h</b> a soft one.</li>
          <li><b>ṣ ḍ ṭ ẓ</b> are the heavy partners of s, d, t and z.</li>
          <li><b>th</b> is the sound in think, <b>dh</b> the one in this, <b>kh</b> the one in Scottish loch. <b>gh</b> is close to a French r, and <b>q</b> is a k from far back.</li>
          <li>A <b>doubled letter</b> is held a moment longer.</li>
        </ul>
        <p className="mt-3 text-ink-soft">Many websites write aa, ee and oo and leave the dots out. “Easy spelling” does the same. It is quicker to read, but it hides the difference between two kinds of h, s, d, t and z.</p>
      </Fold>
    </div>
  );
}

/** Where each page of the Madinah print begins, for the longer surahs. */
export function PageLinks({ ayahs }) {
  const begins = ayahs.filter((ayah, i) => ayah.page !== ayahs[i - 1]?.page);
  if (begins.length < 3) return null;
  return (
    <nav aria-label="Pages of the Madinah print" data-article-tools className="mt-5">
      <p className="text-ink-soft">Go to a page of the Madinah print:</p>
      <ul className="mt-1 flex flex-wrap gap-x-5">{begins.map(({ page, number }) => <li key={page}><a href={`#ayah-${number}`} className={`inline-flex min-h-11 items-center ${LINK}`}>{page}<span className="sr-only">, from ayah {number}</span></a></li>)}</ul>
    </nav>
  );
}

/** Puts the text and its switches together. Taking the tick away from "Latin letters" leaves the Arabic to be read alone. */
export function SurahView({ children, rules = true, rulesOn = true }) {
  const SWITCHES = [["latin", "Latin letters", true], ["easy", "Easy spelling", false], ["meaning", "Meaning", true], ...(rules ? [["rules", "Rules", rulesOn]] : [])];
  return (
    <div className="surah-view mt-4">
      <fieldset data-article-tools className="flex flex-wrap items-center gap-x-6 gap-y-1 rounded-2xl border border-line bg-leaf-50 px-4 py-2.5">
        <legend className="sr-only">What to show under each ayah</legend>
        {SWITCHES.map(([name, label, on]) => <label key={name} className="inline-flex min-h-11 items-center gap-2.5 text-ink"><input type="checkbox" name={`show-${name}`} defaultChecked={on} className="size-5 accent-leaf-700" />{label}</label>)}
      </fieldset>
      {children}
    </div>
  );
}

function RuleList({ rules }) {
  const shown = rules.filter(({ rule }) => !EVERYWHERE.has(rule));
  if (!shown.length) return null;
  return (
    <ul className="surah-rules mt-2.5 flex flex-wrap items-baseline gap-x-6 gap-y-1">
      {shown.map(({ rule, words }, i) => (
        <li key={i}><span className={`tj-${AYAH_RULES[rule].colour} font-semibold`}>{AYAH_RULES[rule].name}</span> <Arabic className="whitespace-nowrap text-[1.45rem] leading-[1.9] text-ink">{words}</Arabic></li>
      ))}
    </ul>
  );
}

const Line = ({ html }) => <p className="text-right"><Arabic html={html} className="text-[1.95rem] leading-[2.25] text-ink sm:text-[2.4rem]" /></p>;
function Reading({ children }) {
  const line = "surah-latin mt-1 text-[1.12rem] leading-relaxed text-ink";
  return <><p lang="ar-Latn" className={`${line} surah-exact`}>{children}</p><p lang="ar-Latn" className={`${line} surah-easy`}>{easy(children)}</p></>;
}

/**
 * Every ayah in colour, its reading in Latin letters, its meaning and the rules in it. `split` gives each part between two pause signs
 * a line of its own, `bismillah="arabic"` leaves out its reading, and `anchor` keeps the addresses of the ayahs apart where one page has several surahs.
 */
export function SurahText({ ayahs, bismillah = false, split = false, rules = true, anchor = "" }) {
  const lines = ayahs.flatMap((ayah) => {
    const parts = partsOf(ayah.text), end = { end: ayah.number, en: ayah.en };
    if (!split) return [{ id: `ayah-${ayah.number}`, label: `Ayah ${ayah.number}`, parts, ...end }];
    const name = ayahs.length > 1 ? `Ayah ${ayah.number}, part` : "Part";
    return parts.map((part, i) => ({ id: `${ayahs.length > 1 ? `ayah-${ayah.number}-` : ""}part-${i + 1}`, label: `${name} ${i + 1}`, parts: [part], ...(i === parts.length - 1 ? end : {}), en: ayah.meanings[i] }));
  });
  return (
    <>
      {bismillah && <div className="border-t border-gold-300 py-4"><Line html={colourAyah(BISMILLAH.text)} />{bismillah !== "arabic" && <><Reading>{latin(BISMILLAH.text)}</Reading><p className="surah-meaning mt-1 text-ink-soft">{BISMILLAH.en}</p></>}</div>}
      <ol className="border-b border-gold-300">
        {lines.map(({ id, label, parts, end, en }) => (
          <li key={id} id={anchor ? `${anchor}-${id}` : id} className="scroll-mt-28 border-t border-gold-300 py-4">
            <span className="text-[0.95rem] text-ink-soft">{label}</span>
            <Line html={parts.map(colourAyah).join(" ") + (end ? ` <span class="text-gold-700">۝${arabicDigits(end)}</span>` : "")} />
            <Reading>{parts.map(latin).join(", ")}</Reading>
            <p className="surah-meaning mt-1 text-ink-soft">{en}</p>
            {rules && <RuleList rules={parts.flatMap(rulesOf)} />}
          </li>
        ))}
      </ol>
    </>
  );
}

const list = (numbers) => (numbers.length > 1 ? `${numbers.slice(0, -1).join(", ")} and ${numbers.at(-1)}` : String(numbers[0]));
/** 3, 4, 5, 9 → "3–5 and 9": the long surahs would fill a column with numbers otherwise. */
function ranges(numbers) {
  const runs = [];
  for (const n of numbers) { if (runs.length && n === runs.at(-1)[1] + 1) runs.at(-1)[1] = n; else runs.push([n, n]); }
  return list(runs.flatMap(([a, b]) => (b - a > 1 ? [`${a}–${b}`] : a === b ? [a] : [a, b])));
}
const times = (n) => (n === 1 ? "Once" : n === 2 ? "Twice" : `${n} times`);
/** "Twice, in ayahs 4 and 5". */
function where(places, all, unit) {
  const found = [...new Set(places)];
  if (found.length === all) return all > 1 ? `${times(places.length)}, in every ${unit}` : times(places.length);
  return found.length > 12 ? `${times(places.length)}, in ${found.length} ${unit}s` : `${times(places.length)}, in ${unit}${found.length > 1 ? "s" : ""} ${ranges(found)}`;
}

export function RuleTable({ ayahs }) {
  const all = ayahs.length === 1 ? partsOf(ayahs[0].text).length : ayahs.length, unit = ayahs.length === 1 ? "part" : "ayah";
  return (
    <table className="mt-6 w-full border-collapse text-left">
      <caption className="sr-only">Every Tajweed rule in the text, what the reader does, how often it comes and where</caption>
      <thead><tr className="border-b border-gold-300 text-mushaf-900"><th scope="col" className="w-[27%] py-3 pr-3 font-semibold sm:pr-6">Rule</th><th scope="col" className="py-3 pr-3 font-semibold sm:pr-6">What you do</th><th scope="col" className="w-[33%] py-3 font-semibold">In this text</th></tr></thead>
      <tbody>
        {[...countRules(ayahs)].map(([rule, places]) => {
          const { name, does, href } = AYAH_RULES[rule];
          return (
            <tr key={rule} className="border-b border-line align-top">
              <th scope="row" className="py-3 pr-3 font-semibold sm:pr-6"><Link href={href} prefetch={false} className={LINK}>{name}</Link></th>
              <td className="py-3 pr-3 text-ink sm:pr-6">{does}</td>
              <td className="py-3 text-ink-soft">{where(places, all, unit)}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
