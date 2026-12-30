import { notFound } from "next/navigation";
import { PageHero, SectionHeading } from "@/components/site/chrome";
import { NavigationLink as Link } from "@/components/site/navigation-link";
import { ArticleTools } from "@/components/site/article-tools";
import { ContentImage } from "@/components/site/content-image";
import { CtaBand, FaqList } from "@/components/site/sections";
import { Keys, Note, PageLinks, RuleTable, SurahText, SurahView, noteText } from "@/components/site/surah-text";
import { AYAH_RULES, partsOf } from "@/lib/ayah-rules";
import { SITE_URL } from "@/lib/config";
import { breadcrumbSchema, faqSchema, safeJsonLd } from "@/lib/seo";
import { contentMetadata } from "@/lib/seo-metadata";
import { LAST_TEN, LAST_TEN_PATH, SURAHS, SURAHS_PATH, SURAHS_UPDATED, ayahsOf, countRules, inWords, neighbours, surahBySlug, surahPath, wordCount } from "@/lib/surahs";
import { surahCard, surahPicture } from "@/lib/surahs/picture";
import { lessonSchema } from "@/lib/surahs/schema";

// One surah in Arabic, Latin letters and English, with its Tajweed rules in colour (30 Dec 2026). Most people who look for a surah by
// name cannot read the Arabic yet and look for a line they can say. The page gives them that line and shows the way to the Arabic.
// The text and every count come from src/lib/surahs; docs/subsystems/surah-pages.md explains the parts.
export const revalidate = 86400;
export const dynamicParams = false;
export function generateStaticParams() { return SURAHS.map(({ slug }) => ({ surah: slug })); }

async function resolve(params) {
  const surah = surahBySlug((await params).surah);
  if (!surah) notFound();
  return surah;
}

export async function generateMetadata({ params }) {
  const surah = await resolve(params), picture = surahPicture(surah);
  return contentMetadata({ title: surah.title, seo_noindex: false, cover_url: picture.src, cover_alt: picture.alt }, { path: surahPath(surah), title: surah.title, description: surah.description });
}

const LINK = "font-semibold text-leaf-700 underline underline-offset-4";
const BLOCK_LINK = `inline-flex min-h-11 items-center ${LINK}`;
const capital = (text) => text[0].toUpperCase() + text.slice(1);
/** "Al-Fil" stays on one line in a heading. */
const Unbroken = ({ children }) => <span className="whitespace-nowrap">{children}</span>;

export default async function SurahPage({ params }) {
  const surah = await resolve(params), ayahs = ayahsOf(surah), path = surahPath(surah), name = capital(surah.say);
  const passage = surah.key.includes(":"), [number] = surah.key.split(":"), pages = [ayahs[0].page, ayahs.at(-1).page];
  const faqs = surah.faqs.map(([question, answer]) => ({ question, answer: <Note ayahs={ayahs}>{answer}</Note>, text: noteText(answer, ayahs) }));
  const place = passage ? `Surah 2, ${ayahs.length > 1 ? `ayahs ${ayahs[0].number} and ${ayahs.at(-1).number}` : `ayah ${ayahs[0].number}`}` : `Surah ${number}, ${ayahs.length} ayahs`;
  const crumbs = breadcrumbSchema([{ name: "Learning guides", path: "/learn" }, { name: "Surahs", path: SURAHS_PATH }, { name: surah.name, path }], SITE_URL);
  const teaches = [...countRules(ayahs).keys()].map((rule) => AYAH_RULES[rule].name);
  // Under 78 or 110 ayahs the names of the rules make the page endless, so they wait for a tick there.
  const long = ayahs.length > 50;
  const picture = surahPicture(surah), card = surahCard(surah), [first, ...more] = partsOf(ayahs[0].text);
  return (
    <article>
      {[crumbs, lessonSchema({ path, name: `${name} with transliteration, meaning and Tajweed`, description: surah.description, teaches, updated: SURAHS_UPDATED, image: picture.src }), faqSchema(faqs.map(({ question, text }) => ({ question, answer: text })))]
        .map((data, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(data) }} />)}
      <PageHero path={path} title={`${name}: transliteration, meaning and Tajweed`} intro={surah.intro} modified={SURAHS_UPDATED} mainEntity={`${SITE_URL}${path}#lesson`} imageOverride={picture} visualOnMobile={false}
        verse={{ ref: `${number}:${ayahs[0].number}`, part: more.length > 0, ar: first.replace(/[\u06d6-\u06db]/g, "").trim(), en: more.length ? ayahs[0].en.match(/^[^.]+\./)[0] : ayahs[0].en }}>
        <p className="mt-4 text-ink"><span lang="ar" dir="rtl" className="quran-text text-[1.5rem] leading-none text-leaf-700">{passage ? surah.arabic : `سورة ${surah.arabic}`}</span> <span aria-hidden="true" className="mx-1 text-ink-soft">·</span> {surah.meaning}. {place}, {wordCount(surah)} words, {pages[0] === pages[1] ? `page ${pages[0]}` : `pages ${pages[0]} to ${pages[1]}`} of the Madinah print.</p>
        <nav aria-label="Breadcrumb" className="mt-4 text-ink-soft"><Link href="/learn" className="underline underline-offset-4">Learning guides</Link> / <Link href={SURAHS_PATH} className="underline underline-offset-4">Surahs</Link> / <span aria-current="page">{surah.name}</span></nav>
        <div data-article-tools className="mt-6 flex flex-wrap items-center gap-3">
          <a className="btn btn-primary" href="#text">Read the text</a>
          <Link className="btn btn-outline" href="/free-trial?course=quran-nazara">Read it to a teacher, free for 3 days</Link>
        </div>
      </PageHero>

      <div className="page-wrap py-10 sm:py-14">
        <div className="mx-auto max-w-4xl">
          <section aria-labelledby="text">
            <h2 id="text" className="scroll-mt-28 text-3xl text-mushaf-900">{passage ? name : <>Surah <Unbroken>{surah.name}</Unbroken></>} in Arabic, Latin letters and English</h2>
            <p className="mt-4 max-w-3xl leading-relaxed text-ink-soft">Written for somebody who stops at the end of every {passage ? "part" : "ayah and at the pause signs"}. Listen to it on <a className={LINK} href={`https://quran.com/${passage ? `2/${surah.key.split(":")[1]}` : number}`} target="_blank" rel="noopener noreferrer">Quran.com</a> and read along here. The English is Marmaduke Pickthall’s translation of 1930.{long && " Tick “Rules” to see the name of every rule under its ayah."}</p>
            <Keys />
            <PageLinks ayahs={ayahs} />
            <SurahView rulesOn={!long}><div className="mt-5"><SurahText ayahs={ayahs} split={passage} bismillah={!passage && number !== "1"} /></div></SurahView>
          </section>

          <section aria-labelledby="meaning" className="mt-12">
            <h2 id="meaning" className="scroll-mt-28 text-3xl text-mushaf-900">What {passage ? "it" : <Unbroken>{surah.name}</Unbroken>} says</h2>
            <p className="mt-4 max-w-3xl text-[1.1rem] leading-relaxed text-ink">{surah.plain}</p>
          </section>

          <section aria-labelledby="arabic" data-article-cta className="mt-12 rounded-2xl border border-gold-300 bg-gold-50 p-5 sm:p-7">
            <h2 id="arabic" className="text-2xl text-mushaf-900">Reading from the Latin letters?</h2>
            <p className="mt-3 leading-relaxed text-ink">Then the next step is close. Take away the tick at “Latin letters” and try one ayah you already know by ear. If the letters are still strange, <Link className={LINK} href="/courses/noorani-qaida">Noorani Qaida</Link> starts with single letters and leads to whole lines like these. Here is <Link className={LINK} href="/blog/how-long-to-learn-noorani-qaida">how long it takes</Link>, and <Link className={LINK} href="/blog/online-quran-learning-for-adults-who-cannot-read-arabic">how adults begin</Link> who cannot read Arabic yet.</p>
          </section>

          <section aria-labelledby="rules" className="mt-12">
            <h2 id="rules" className="scroll-mt-28 text-3xl text-mushaf-900">The Tajweed rules, counted</h2>
            <RuleTable ayahs={ayahs} />
          </section>

          <section aria-labelledby="listen" className="mt-12">
            <h2 id="listen" className="scroll-mt-28 text-3xl text-mushaf-900">What a teacher listens for</h2>
            <dl className="mt-5 grid gap-5">
              {surah.listen.map(([term, note]) => <div key={term} className="border-l-4 border-gold-400 pl-4"><dt className="font-semibold text-mushaf-900">{term}</dt><dd className="mt-1 leading-[1.9] text-ink"><Note ayahs={ayahs}>{note}</Note></dd></div>)}
            </dl>
          </section>

          <section aria-labelledby="learn" className="mt-12">
            <h2 id="learn" className="scroll-mt-28 text-3xl text-mushaf-900">How to learn {passage ? "it" : <Unbroken>{surah.name}</Unbroken>}</h2>
            <ol className="mt-5 grid list-decimal gap-3 pl-6 leading-[1.9] text-ink">
              {surah.learn.map((step) => <li key={step} className="pl-1"><Note ayahs={ayahs}>{step}</Note></li>)}
            </ol>
          </section>

          {card && (
            <section aria-labelledby="card" className="mt-12" data-article-tools>
              <h2 id="card" className="scroll-mt-28 text-3xl text-mushaf-900">{passage ? "It" : surah.name} as a picture</h2>
              <p className="mt-4 max-w-3xl leading-relaxed text-ink-soft">For your phone or the fridge, or to send to somebody who is learning it. <a className={LINK} href={card.src} download={`${surah.slug}-transliteration-meaning.webp`}>Save the picture</a></p>
              <div className="mt-5 max-w-md overflow-hidden rounded-xl border border-line"><ContentImage src={card.src} alt={card.alt} sizes="(max-width: 480px) 92vw, 448px" className="block h-auto w-full" /></div>
            </section>
          )}

          <section aria-labelledby="questions" className="mt-12">
            <h2 id="questions" className="scroll-mt-28 text-3xl text-mushaf-900">Questions about {passage ? surah.say : <>Surah <Unbroken>{surah.name}</Unbroken></>}</h2>
            <div className="mt-5"><FaqList faqs={faqs} /></div>
          </section>

          <ArticleTools url={`${SITE_URL}${path}`} title={name} noun="page" />
          <p className="mt-5 text-[0.98rem] leading-relaxed text-ink-soft">The Arabic is the Hafs reading as the <a className={LINK} href="https://quranenc.com/en/home" target="_blank" rel="noopener noreferrer">Noble Quran Encyclopedia</a> publishes it, compared letter by letter with Quran.com. The Latin line and the rules are worked out from that text, in the way of ash-Shatibiyyah. The translation is “The Meaning of the Glorious Koran” by Marmaduke Pickthall. <Link className={LINK} href="/editorial-standards">How we check our pages</Link>.</p>
        </div>
      </div>

      <div data-article-cta><CtaBand title={passage ? "Read it to a teacher" : `Read ${surah.name} to a teacher`} text="One teacher listens, stops you at the word that needs work and says it for you again. Three days are free, no card needed. Only the Weekend plan is excluded." primaryHref="/free-trial?course=quran-nazara" ctaPlacement="surah_page_cta" /></div>

      <section data-article-related className="page-wrap pb-12" aria-labelledby="more-surahs">
        <SectionHeading title={<span id="more-surahs">More surahs</span>} />
        <ul className="mt-5 flex flex-wrap gap-x-7 gap-y-1">
          {neighbours(surah).map((other) => <li key={other.slug}><Link prefetch={false} className={BLOCK_LINK} href={surahPath(other)}>{other.name}</Link></li>)}
          {LAST_TEN.includes(surah) && <li><Link prefetch={false} className={BLOCK_LINK} href={LAST_TEN_PATH}>The last ten surahs on one page</Link></li>}
          <li><Link prefetch={false} className={BLOCK_LINK} href={SURAHS_PATH}>All {SURAHS.length} pages</Link></li>
        </ul>
      </section>
    </article>
  );
}
