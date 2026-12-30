import { PageHero } from "@/components/site/chrome";
import { NavigationLink as Link } from "@/components/site/navigation-link";
import { CtaBand, FaqList } from "@/components/site/sections";
import { partsOf } from "@/lib/ayah-rules";
import { SITE_URL } from "@/lib/config";
import { easy, latin } from "@/lib/latin";
import { plateVisual } from "@/lib/plates";
import { breadcrumbSchema, faqSchema, safeJsonLd } from "@/lib/seo";
import { contentMetadata } from "@/lib/seo-metadata";
import { LAST_TEN, LAST_TEN_PATH, SURAHS, SURAHS_PATH, SURAHS_UPDATED, ayahsOf, surahPath, wordCount, wordsIn } from "@/lib/surahs";

// All surahs that have a page of their own (30 Dec 2026). People look for them by name, by number and by their first words.
export const revalidate = 86400;
const COUNT = SURAHS.filter(({ key }) => !key.includes(":")).length;
export const metadata = contentMetadata(
  { title: `Quran Transliteration: ${COUNT} Surahs with Meaning and Tajweed`, seo_noindex: false },
  { path: SURAHS_PATH, description: `${COUNT} surahs, Ayatul Kursi and the end of Al-Baqarah in Arabic with Tajweed colours, in Latin letters and in English, with the rules under every ayah. Free.` },
);

const LINK = "font-semibold text-leaf-700 underline underline-offset-4";
const number = ({ key }) => Number(key.split(":")[0]);
const GROUPS = [
  ["last-ten", "The last ten surahs", "The shortest ones, and the ones most families begin with.", LAST_TEN],
  ["juz-amma", "The rest of Juz Amma", "From An-Naba, the first surah of the thirtieth juz, to Al-Humazah.", SURAHS.filter((surah) => number(surah) >= 78 && number(surah) < 105)],
  ["longer", "Al-Fatihah and longer surahs", "The one of every prayer, and five that many people read once a day or once a week.", SURAHS.filter((surah) => !surah.key.includes(":") && number(surah) < 78)],
  ["ayahs", "Famous ayahs", "Two passages of Al-Baqarah, cut at their pause signs into short parts.", SURAHS.filter(({ key }) => key.includes(":"))],
];
/** The first words of a surah, for people who know it by them. */
const begins = (surah) => easy(latin(wordsIn(partsOf(ayahsOf(surah)[0].text)[0]).slice(0, 5).join(" ")));

const FAQS = [
  ["Can I learn the Quran from transliteration?", "You can learn to say a short surah with it, if you listen to a reciter at the same time. You can’t learn to read with it. Latin letters have no sign for several Arabic sounds, and they don’t show the rules. Use the line to check what you hear, and start with the Arabic letters beside it."],
  ["Which surah should I learn first?", "Al-Fatihah, because it is said in every prayer. After it come Al-Ikhlas, Al-Falaq, An-Nas and Al-Kawthar. They have between ten and 23 words, and you hear them often."],
  ["What do the colours mean?", "Green is a hum in the nose, red a long vowel that is held for more than two counts, blue a letter that echoes, gold a noon you say clearly and grey a noon you don’t hear. Under each ayah you find the name of the rule and the words it stands in."],
  ["Why does the reading look different from other websites?", "It shows how the ayah sounds when you read it aloud: words are joined, the last vowel is dropped where you stop, and a letter that merges into the next is written the way it is heard. Dots under a letter mark a second kind of h, s, d, t or z. If you prefer aa, ee and oo without dots, choose “Easy spelling” above the text."],
  ["Where do the text and the translation come from?", "The Arabic is the Hafs reading as the Noble Quran Encyclopedia publishes it, compared letter by letter with Quran.com. The English is “The Meaning of the Glorious Koran” by Marmaduke Pickthall, published in 1930. The notes for learners are ours."],
];

export default function SurahsPage() {
  const crumbs = breadcrumbSchema([{ name: "Learning guides", path: "/learn" }, { name: "Surahs", path: SURAHS_PATH }], SITE_URL);
  const listSchema = { "@context": "https://schema.org", "@type": "ItemList", "@id": `${SITE_URL}${SURAHS_PATH}#surahs`, name: "Surahs with transliteration, meaning and Tajweed", itemListElement: GROUPS.flatMap(([, , , surahs]) => surahs).map((surah, i) => ({ "@type": "ListItem", position: i + 1, name: surah.name, url: `${SITE_URL}${surahPath(surah)}` })) };
  return (
    <>
      {[crumbs, listSchema, faqSchema(FAQS.map(([question, answer]) => ({ question, answer })))].map((data, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(data) }} />)}
      <PageHero path={SURAHS_PATH} title={`Quran transliteration: ${COUNT} surahs with meaning and Tajweed`} modified={SURAHS_UPDATED} mainEntity={`${SITE_URL}${SURAHS_PATH}#surahs`} imageOverride={plateVisual("fatihah-page")}
        intro="Each surah in Arabic with Tajweed colours, in Latin letters and in English. Under every ayah stand the rules that are in it. Start with a short one.">
        <nav aria-label="Breadcrumb" className="mt-4 text-ink-soft"><Link href="/learn" className="underline underline-offset-4">Learning guides</Link> / <span aria-current="page">Surahs</span></nav>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Link className="btn btn-primary" href={LAST_TEN_PATH}>The last ten on one page</Link>
          <a className="btn btn-outline" href="#questions">Can I learn it this way?</a>
        </div>
      </PageHero>
      <div className="page-wrap py-10 sm:py-14">
        <nav aria-label="On this page" className="flex flex-wrap gap-x-6">
          {GROUPS.map(([id, title]) => <a key={id} href={`#${id}`} className={`inline-flex min-h-11 items-center ${LINK}`}>{title}</a>)}
        </nav>
        {GROUPS.map(([id, title, intro, surahs]) => (
          <section key={id} aria-labelledby={id} className="mt-10">
            <h2 id={id} className="scroll-mt-28 text-3xl text-mushaf-900">{title}</h2>
            <p className="mt-3 max-w-3xl leading-relaxed text-ink-soft">{intro}</p>
            <ul className="mt-6 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
              {surahs.map((surah) => {
                const ayahs = ayahsOf(surah);
                return (
                  <li key={surah.slug} className="border-t border-gold-300 py-4">
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="text-xl"><Link prefetch={false} className={LINK} href={surahPath(surah)}>{surah.key.includes(":") ? surah.name : `${surah.key}. ${surah.name}`}</Link></h3>
                      <span lang="ar" dir="rtl" className="arabic shrink-0 text-xl text-mushaf-900">{surah.arabic}</span>
                    </div>
                    <p className="mt-1.5 text-ink">{surah.meaning}</p>
                    <p className="mt-1 text-[0.98rem] leading-relaxed text-ink-soft">{ayahs.length} {ayahs.length === 1 ? "ayah" : "ayahs"}, {wordCount(surah)} words. Begins: <span lang="ar-Latn">{begins(surah)}</span></p>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
        <section aria-labelledby="questions" className="mt-14 max-w-4xl">
          <h2 id="questions" className="scroll-mt-28 text-3xl text-mushaf-900">Questions about reading in Latin letters</h2>
          <div className="mt-5"><FaqList faqs={FAQS.map(([question, answer]) => ({ question, answer }))} /></div>
          <p className="mt-6 leading-relaxed text-ink">Next steps: <Link className={LINK} href="/courses/noorani-qaida">Noorani Qaida</Link> if you can’t read Arabic yet, <Link className={LINK} href="/blog/tajweed-rules-for-beginners">five Tajweed rules for beginners</Link>, <Link className={LINK} href="/blog/juz-amma-surahs">the 37 surahs of Juz Amma</Link> in a good order to learn, or <Link className={LINK} href="/blog/memorization-techniques-for-beginners">how to memorise</Link>.</p>
        </section>
      </div>
      <CtaBand title="Read one ayah to a teacher" text="Bring any surah from this page. The teacher hears you read, says the difficult word again and tells you where to start. Three days are free, no card needed. Only the Weekend plan is excluded." primaryHref="/free-trial?course=quran-nazara" ctaPlacement="surahs_hub_cta" />
    </>
  );
}
