// Does every Quran example on the site stand in the verse whose number is printed beside it?
//   node scripts/check-quran-quotes.mjs quran.json            reads the published articles and pages from the CMS
//   node scripts/check-quran-quotes.mjs quran.json rows.json  reads [{ slug, body_html }] from a file, before a release
// quran.json is dist/quran.json of the npm package "quran-json": the Hafs text in the Uthmani script of the Noble Quran
// Encyclopedia (quranenc.com). Letters and vowels are compared. Stop signs are left out, and signs that one print writes
// differently from another (open and closed tanween, sukoon, the small meem of iqlab, imalah) count as the same.
// Exit code 1 when an example is not in its verse. /editorial-standards names this check and the day it last ran.
import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const ENTITIES = { nbsp: " ", zwj: "", zwnj: "", amp: "&" };
const decode = (html) => html.replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(parseInt(hex, 16))).replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code))).replace(/&(\w+);/g, (all, name) => ENTITIES[name] ?? all);

/** The same letters and vowels in one spelling, so that two prints can be compared. */
export const oneSpelling = (text) => text
  .replace(/[\u200c-\u200f\u0640\ufeff]/g, "").replace(/[\u06d6-\u06dc\u06dd\u06de\u06e9]/g, "").replace(/\u06e1/g, "\u0652")
  .replace(/\u0650[\u06e2\u06ed]/g, "\u064d").replace(/\u064e[\u06e2\u06ed]/g, "\u064b").replace(/\u064f[\u06e2\u06ed]/g, "\u064c") // tanween before ba
  .replace(/\u0656/g, "\u064d").replace(/\u0657/g, "\u064b").replace(/\u065e/g, "\u064c") // open tanween
  .replace(/[\u06e2\u06ed]/g, "").replace(/\u06ea/g, "\u065c").replace(/\u0649/g, "\u064a").normalize("NFC").replace(/\s+/g, "");

const ARABIC = "\\u0600-\\u06ff\\u0750-\\u077f\\u08a0-\\u08ff\\u200c-\\u200f";
const EXAMPLE = new RegExp(`([${ARABIC}][${ARABIC} \\u00a0]*)[^${ARABIC}|]{0,40}?\\(?(\\d{1,3}):(\\d{1,3})(?:[–-](\\d{1,3}))?`, "g");

/** Every Arabic example with a verse number in a piece of HTML, and whether it stands in that verse. */
export function quranExamples(html, quran) {
  const flat = decode(html).replace(/<(?!\/?(?:span|strong|em|b|i|bdi|a)\b)[^>]*>/g, " | ").replace(/<[^>]+>/g, "").replace(/\s+/g, " ");
  return [...flat.matchAll(EXAMPLE)].flatMap(([, arabic, surah, from, to]) => {
    const verses = quran[surah - 1]?.verses.slice(from - 1, to || from);
    // A word such as سكتة names a sign and quotes nothing: it has no vowels.
    if (!/[\u064b-\u0652\u0670]/.test(arabic) || !verses?.length) return [];
    return [{ arabic: arabic.trim(), verse: `${surah}:${from}${to ? `-${to}` : ""}`, found: oneSpelling(verses.map(({ text }) => text).join(" ")).includes(oneSpelling(arabic)) }];
  });
}

async function publishedRows() {
  const { SUPABASE_URL, SUPABASE_KEY } = await import("../src/lib/config.js");
  const read = async (path) => {
    const response = await fetch(`${SUPABASE_URL}/rest/v1/${path}&status=eq.published&deleted_at=is.null`, { headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}` } });
    if (!response.ok) throw new Error(`CMS answered ${response.status}`);
    return response.json();
  };
  return (await Promise.all(["blog_posts?select=slug,body_html", "pages?select=slug,body_html"].map(read))).flat();
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [quranPath, rowsPath] = process.argv.slice(2);
  if (!quranPath) { console.error("Usage: node scripts/check-quran-quotes.mjs quran.json [rows.json]"); process.exit(2); }
  const quran = JSON.parse(readFileSync(quranPath, "utf8"));
  const rows = rowsPath ? JSON.parse(readFileSync(rowsPath, "utf8")) : await publishedRows();
  const examples = rows.flatMap((row) => quranExamples(row.body_html || "", quran).map((example) => ({ ...example, slug: row.slug })));
  const wrong = examples.filter(({ found }) => !found);
  console.log(`${examples.length} examples with a verse number on ${new Set(examples.map(({ slug }) => slug)).size} pages, ${wrong.length} not found in their verse`);
  for (const { slug, verse, arabic } of wrong) console.log(`  ${slug}: ${arabic} (${verse})`);
  process.exitCode = wrong.length || !examples.length ? 1 : 0;
}
