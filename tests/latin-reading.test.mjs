import test from "node:test";
import assert from "node:assert/strict";
import TEXT from "../src/lib/surahs/text.json" with { type: "json" };
import { partsOf, rulesOf } from "../src/lib/ayah-rules.js";
import { easy, latin } from "../src/lib/latin.js";

const part = (key, ayah, n = 1) => partsOf(TEXT[key][ayah - 1].text)[n - 1];

// Written down by hand from how the ayah is read aloud with a stop at its end, then compared with the machine (30 Dec 2026).
const READINGS = [
  ["1", 1, "bismil-lāhir-raḥmānir-raḥīm"], ["1", 5, "iyyāka naʿbudu wa iyyāka nastaʿīn"], ["1", 7, "ṣirāṭal-ladhīna anʿamta ʿalayhim ghayril-maghḍūbi ʿalayhim wa laḍ-ḍāllīn"],
  ["36", 1, "yā sīn"], ["67", 26, "qul innamal-ʿilmu ʿindal-lāhi wa innamā ana nadhīrum mubīn"], ["78", 1, "ʿamma yatasāʾalūn"], ["78", 6, "alam najʿalil-arḍa mihādā"],
  ["84", 19, "latarkabunna ṭabaqan ʿan ṭabaq"], ["89", 4, "wal-layli idhā yasr"], ["96", 1, "iqraʾ bismi rabbikal-ladhī khalaq"], ["97", 4, "tanazzalul-malāʾikatu war-rūḥu fīhā biʾidhni rabbihim min kulli amr"],
  ["104", 4, "layumbadhanna fil-ḥuṭamah", 2], ["105", 4, "tarmīhim biḥijāratim min sijjīl"], ["105", 5, "fajaʿalahum kaʿaṣfim maʾkūl"], ["106", 1, "liʾīlāfi quraysh"], ["107", 2, "fadhālikal-ladhī yaduʿʿul-yatīm"],
  ["108", 1, "innā aʿṭaynākal-kawthar"], ["109", 4, "wa lā ana ʿābidum mā ʿabattum"], ["109", 6, "lakum dīnukum wa liya dīn"], ["110", 2, "wa raʾaytan-nāsa yadkhulūna fī dīnil-lāhi afwājā"],
  ["111", 5, "fī jīdihā ḥablum mim masad"], ["112", 1, "qul huwal-lāhu aḥad"], ["112", 4, "wa lam yakul lahū kufuwan aḥad"], ["113", 4, "wa min sharrin-naffāthāti fil-ʿuqad"], ["114", 4, "min sharril-waswāsil-khannās"],
  ["2:255", 1, "Allāhu lā ilāha illā huwal-ḥayyul-qayyūm"], ["2:285-286", 1, "āmanar-rasūlu bimā unzila ilayhi mir rabbihī wal-muʾminūn"], ["55", 64, "mud-hāmmatān"],
];

test("the reading in Latin letters follows the voice: joined words, merged noons, a stop at the end", () => {
  for (const [key, ayah, reading, n] of READINGS) assert.equal(latin(part(key, ayah, n)), reading, `${key}:${ayah}`);
  assert.equal(easy("ṣirāṭal-ladhīna anʿamta"), "siraatal-ladheena an’amta");
});

test("every ayah gets a reading of Latin letters only", () => {
  for (const [key, ayahs] of Object.entries(TEXT)) for (const [i, { text }] of ayahs.entries()) for (const piece of partsOf(text)) {
    assert.match(latin(piece), /^[a-zA-Zāīūḥṣḍṭẓʿʾ -]+$/, `${key} ayah ${i + 1}: ${latin(piece)}`);
  }
});

test("the rules under an ayah are the ones a teacher names", () => {
  const rules = (key, ayah, n) => rulesOf(part(key, ayah, n)).map(({ rule }) => rule);
  assert.deepEqual(rules("105", 4), ["meem-ikhfa", "idgham-hum", "ikhfa", "madd-arid"]);
  assert.deepEqual(rules("108", 1), ["ghunnah", "madd-munfasil"]);
  assert.deepEqual(rules("108", 2), ["izhar"]);
  assert.deepEqual(rules("112", 4), ["idgham", "izhar", "qalqalah"]);
  assert.deepEqual(rules("93", 7), ["madd-lazim", "ikhfa"]);
  assert.deepEqual(rules("104", 4, 2), ["iqlab", "ghunnah"]);
  assert.deepEqual(rules("106", 1), ["madd-leen"]);
  // A maddah that keeps its two counts names no rule: in ٱلۡأٓخِرَةُ, and before a hamza that is not reached because the reader stops.
  assert.deepEqual(rules("93", 5), []);
  assert.deepEqual(rules("93", 4), ["idgham"]);
});
