import { PageHero } from "@/components/site/chrome";
import { NavigationLink as Link } from "@/components/site/navigation-link";
import { ArticleTools } from "@/components/site/article-tools";
import { CtaBand, FaqList } from "@/components/site/sections";
import { Keys, SurahText, SurahView } from "@/components/site/surah-text";
import { SITE_URL } from "@/lib/config";
import { plateVisual } from "@/lib/plates";
import { breadcrumbSchema, faqSchema, safeJsonLd } from "@/lib/seo";
import { contentMetadata } from "@/lib/seo-metadata";
import { LAST_TEN, LAST_TEN_PATH, SURAHS_PATH, SURAHS_UPDATED, ayahsOf, surahPath, wordCount } from "@/lib/surahs";
import { lessonSchema } from "@/lib/surahs/schema";

// The ten surahs from Al-Fil to An-Nas in one place, for people who learn them as a set (30 Dec 2026).
export const revalidate = 86400;
const TITLE = "Last 10 Surahs of the Quran: Transliteration and Meaning";
const DESCRIPTION = "The last 10 surahs of the Quran, Al-Fil to An-Nas, in Arabic with Tajweed colours, transliteration and English meaning, and an order to memorise them in.";
export const metadata = contentMetadata({ title: TITLE, seo_noindex: false }, { path: LAST_TEN_PATH, title: TITLE, description: DESCRIPTION });

const LINK = "font-semibold text-leaf-700 underline underline-offset-4";
const AYAHS = LAST_TEN.reduce((sum, surah) => sum + ayahsOf(surah).length, 0);
const WORDS = LAST_TEN.reduce((sum, surah) => sum + wordCount(surah), 0);
// Short and well known first; Quraysh and Al-Fil have the most rules in one line.
const ORDER = ["al-ikhlas", "al-falaq", "an-nas", "al-kawthar", "an-nasr", "al-masad", "al-kafirun", "al-maun", "quraysh", "al-fil"].map((slug) => LAST_TEN.find((surah) => surah.slug === slug));
const FAQS = [
  ["Which are the last 10 surahs of the Quran?", `${LAST_TEN.map(({ name }) => name).slice(0, -1).join(", ")} and ${LAST_TEN.at(-1).name}. They are surahs 105 to 114, on pages 601 to 604 of the Madinah print.`],
  ["How long does it take to memorise them?", `Together they have ${AYAHS} ayahs. With one ayah a day on five days a week that makes about ten weeks. Keep the other two days for reading what you already know.`],
  ["Which of them is the shortest?", "Al-Kawthar, with three ayahs and ten words. It is the shortest surah of the whole Quran."],
  ["Do I need Tajweed for the short surahs?", "Yes, and they are a good place to learn it. All ten together hold nearly every rule a beginner meets: the hidden noon, the echo, the hum on a doubled noon, and the long vowel at a stop. The page of each surah names the rules ayah by ayah."],
];

export default function LastTenPage() {
  const crumbs = breadcrumbSchema([{ name: "Learning guides", path: "/learn" }, { name: "Surahs", path: SURAHS_PATH }, { name: "The last ten", path: LAST_TEN_PATH }], SITE_URL);
  return (
    <article>
      {[crumbs, lessonSchema({ path: LAST_TEN_PATH, name: TITLE, description: DESCRIPTION, teaches: ["Reciting the last ten surahs", "Tajweed"], updated: SURAHS_UPDATED }), faqSchema(FAQS.map(([question, answer]) => ({ question, answer })))].map((data, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(data) }} />)}
      <PageHero path={LAST_TEN_PATH} title="The last 10 surahs of the Quran with transliteration and meaning" modified={SURAHS_UPDATED} mainEntity={`${SITE_URL}${LAST_TEN_PATH}#lesson`} imageOverride={plateVisual("juz-amma")}
        intro={`From Al-Fil to An-Nas: ten surahs with ${AYAHS} ayahs and ${WORDS} words, on four pages of the Quran. Many people learn these first.`}>
        <nav aria-label="Breadcrumb" className="mt-4 text-ink-soft"><Link href="/learn" className="underline underline-offset-4">Learning guides</Link> / <Link href={SURAHS_PATH} className="underline underline-offset-4">Surahs</Link> / <span aria-current="page">The last ten</span></nav>
        <div data-article-tools className="mt-6 flex flex-wrap items-center gap-3">
          <a className="btn btn-primary" href="#order">An order to learn them in</a>
          <Link className="btn btn-outline" href="/free-trial?course=hifz">Learn them with a teacher</Link>
        </div>
      </PageHero>
      <div className="page-wrap py-10 sm:py-14">
        <div className="mx-auto max-w-4xl">
          <nav aria-label="The ten surahs" data-article-tools><ol className="grid gap-x-8 sm:grid-cols-2">
            {LAST_TEN.map((surah) => <li key={surah.slug} className="flex items-baseline justify-between gap-4 border-t border-gold-300 py-1"><a href={`#${surah.slug}`} className={`inline-flex min-h-11 items-center ${LINK}`}>{surah.key}. {surah.name}</a><span className="text-ink-soft">{ayahsOf(surah).length} ayahs, {wordCount(surah)} words</span></li>)}
          </ol></nav>
          <Keys />
          <SurahView rules={false}>
            {LAST_TEN.map((surah) => (
              <section key={surah.slug} aria-labelledby={surah.slug} className="mt-12">
                <div className="flex items-baseline justify-between gap-4"><h2 id={surah.slug} className="scroll-mt-28 text-3xl text-mushaf-900">{surah.name}</h2><span lang="ar" dir="rtl" className="arabic text-2xl text-leaf-700">{surah.arabic}</span></div>
                <p className="mt-3 max-w-3xl leading-relaxed text-ink-soft">{surah.plain}</p>
                <div className="mt-5"><SurahText ayahs={ayahsOf(surah)} bismillah={surah === LAST_TEN[0] || "arabic"} rules={false} anchor={surah.slug} /></div>
                <p className="mt-3"><Link prefetch={false} href={surahPath(surah)} className={`inline-flex min-h-11 items-center ${LINK}`}>{surah.name} with every rule and what to listen for</Link></p>
              </section>
            ))}
          </SurahView>

          <section aria-labelledby="order" className="mt-14">
            <h2 id="order" className="scroll-mt-28 text-3xl text-mushaf-900">An order to learn them in</h2>
            <p className="mt-4 max-w-3xl leading-relaxed text-ink">Not the order of the page. Begin with the ones you hear most often, and leave the two with the hardest lines for the end:</p>
            <ol className="mt-4 grid list-decimal gap-1.5 pl-6 text-ink">{ORDER.map((surah) => <li key={surah.slug} className="pl-1">{surah.name}, {wordCount(surah)} words</li>)}</ol>
            <p className="mt-4 max-w-3xl leading-relaxed text-ink">Say each new surah in your prayers from the first day you know it. For the way from here to the whole juz, see <Link className={LINK} href="/blog/juz-amma-surahs">all 37 surahs of Juz Amma</Link> and <Link className={LINK} href="/blog/sabaq-sabqi-manzil-explained">how revision is planned</Link>.</p>
          </section>

          <section aria-labelledby="questions" className="mt-14">
            <h2 id="questions" className="scroll-mt-28 text-3xl text-mushaf-900">Questions about the last ten surahs</h2>
            <div className="mt-5"><FaqList faqs={FAQS.map(([question, answer]) => ({ question, answer }))} /></div>
          </section>
          <ArticleTools url={`${SITE_URL}${LAST_TEN_PATH}`} title="The last 10 surahs of the Quran" noun="page" />
          <p className="mt-5 text-[0.98rem] leading-relaxed text-ink-soft">The English is “The Meaning of the Glorious Koran” by Marmaduke Pickthall, 1930. The Arabic is the Hafs reading, compared letter by letter with Quran.com. <Link className={LINK} href="/editorial-standards">How we check our pages</Link>.</p>
        </div>
      </div>
      <div data-article-cta><CtaBand title="Learn them with a teacher" text="One surah at a time: you read, the teacher corrects, and next week you start with what you learned. Three days are free, no card needed. Only the Weekend plan is excluded." primaryHref="/free-trial?course=hifz" ctaPlacement="last_ten_cta" /></div>
    </article>
  );
}
