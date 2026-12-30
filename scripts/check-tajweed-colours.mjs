// Compares src/lib/tajweed.js with a separate, published annotation of the whole Quran.
//   node scripts/check-tajweed-colours.mjs quran.json annotations.json
// quran.json        dist/quran.json of the npm package "quran-json" (Hafs, Uthmani script)
// annotations.json  output/tajweed.hafs.uthmani-pause-sajdah.json of github.com/cpfair/quran-tajweed
// Prints, for each rule, how many places each side finds and the ayahs in which they differ.
import { readFileSync } from "node:fs";
import { tajweed } from "../src/lib/tajweed.js";

const [quranPath, annotationPath] = process.argv.slice(2);
if (!quranPath || !annotationPath) { console.error("Usage: node scripts/check-tajweed-colours.mjs quran.json annotations.json"); process.exit(2); }
const quran = JSON.parse(readFileSync(quranPath, "utf8"));
const annotations = JSON.parse(readFileSync(annotationPath, "utf8"));
const ayahs = new Map(quran.flatMap((surah) => surah.verses.map((ayah) => [`${surah.id}:${ayah.id}`, ayah.text])));

const RULES = {
  "ikhfa": ["ikhfa", (r) => r.noon.filter((h) => h.rule === "nasal" && !"ينموب".includes(h.next.letter)).length],
  "iqlab": ["iqlab", (r) => r.noon.filter((h) => h.next.letter === "ب").length],
  "idgham with ghunnah": ["idghaam_ghunnah", (r) => r.noon.filter((h) => h.rule === "nasal" && "ينمو".includes(h.next.letter)).length],
  "idgham without ghunnah": ["idghaam_no_ghunnah", (r) => r.noon.filter((h) => h.rule === "merged").length],
  "ikhfa shafawi": ["ikhfa_shafawi", (r) => r.meem.filter((h) => h.next.letter === "ب").length],
  "idgham shafawi": ["idghaam_shafawi", (r) => r.meem.filter((h) => h.next.letter === "م").length],
  "qalqalah": ["qalqalah", (r) => r.echo.length],
  // A noon or meem that already belongs to idgham is annotated there and not a second time as ghunnah.
  "ghunnah": ["ghunnah", (r) => {
    const merged = new Set([...r.noon, ...r.meem].filter((h) => h.rule === "nasal").map((h) => h.next.index));
    return r.ghunnah.filter((h) => !merged.has(h.index)).length;
  }],
  "madd muttasil": ["madd_muttasil", (r) => r.long.filter((h) => h.rule === "madd-muttasil").length],
  "madd munfasil": ["madd_munfasil", (r) => r.long.filter((h) => h.rule === "madd-munfasil").length],
  "madd lazim": ["madd_6", (r) => r.long.filter((h) => h.rule === "madd-lazim").length],
};

const totals = {};
for (const { surah, ayah, annotations: marks } of annotations) {
  const text = ayahs.get(`${surah}:${ayah}`);
  const found = Object.fromEntries(["noon", "meem", "echo", "ghunnah", "long"].map((topic) => {
    const parts = tajweed(text, topic);
    if (parts.map((part) => part.text).join("") !== text) throw new Error(`${surah}:${ayah} ${topic}: the text changed`);
    return [topic, parts.hits];
  }));
  for (const [name, [key, count]] of Object.entries(RULES)) {
    const ours = count(found), theirs = marks.filter((mark) => mark.rule === key).length;
    const total = (totals[name] ??= { ours: 0, theirs: 0, differ: [] });
    total.ours += ours; total.theirs += theirs;
    if (ours !== theirs) total.differ.push(`${surah}:${ayah} (${ours}/${theirs})`);
  }
}
for (const [name, { ours, theirs, differ }] of Object.entries(totals)) {
  console.log(`${name.padEnd(24)} here ${String(ours).padStart(5)}  there ${String(theirs).padStart(5)}  ayahs that differ: ${differ.length}${differ.length ? `  ${differ.slice(0, 12).join(", ")}` : ""}`);
}
