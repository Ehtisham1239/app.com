import { NavigationLink as Link } from "@/components/site/navigation-link";
import { PageHero } from "@/components/site/chrome";
import { contentMetadata } from "@/lib/seo-metadata";
import { breadcrumbSchema, safeJsonLd } from "@/lib/seo";
import { SITE_URL } from "@/lib/config";
import { GLOSSARY, GLOSSARY_PATH, glossarySchema } from "@/lib/glossary";

// Owner, 27 Dec 2026: publish the 26 Jan drafts now, including the glossary of words families meet in lessons.
export const revalidate = 86400;
export const metadata = contentMetadata(
  { title: "Quran Learning Glossary: Tajweed, Hifz and Qaida Terms", seo_noindex: false },
  { path: GLOSSARY_PATH, description: "Plain meanings of the words you meet in Quran lessons: Tajweed, makharij, qalqalah, ghunnah, madd, Noorani Qaida, Hifz, sabaq, sabqi, manzil, juz and Tafseer." },
);

const REVIEWED = "2026-12-28";

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbSchema([{ name: "Learning guides", path: "/learn" }, { name: "Glossary", path: GLOSSARY_PATH }], SITE_URL)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(glossarySchema(SITE_URL)) }} />
      <PageHero path={GLOSSARY_PATH} title="Glossary: words you will meet in Quran lessons" modified={REVIEWED} mainEntity={`${SITE_URL}${GLOSSARY_PATH}#terms`} intro={`${GLOSSARY.length} terms you hear while learning the Noorani Qaida, Tajweed and Hifz. Each one is explained in a sentence or two, with a link to the article or course that goes further.`}>
        <nav aria-label="Breadcrumb" className="mt-5 text-sm text-ink-soft"><Link href="/learn" className="underline">Learning guides</Link> / <span aria-current="page">Glossary</span></nav>
      </PageHero>
      <div className="page-wrap py-12">
        <nav aria-label="Terms on this page" className="flex flex-wrap gap-x-5 gap-y-2 font-semibold text-leaf-700">
          {GLOSSARY.map((entry) => <a key={entry.id} href={`#${entry.id}`} className="inline-flex min-h-11 items-center underline underline-offset-4">{entry.term}</a>)}
        </nav>
        <dl className="mt-10 grid gap-x-12 gap-y-8 md:grid-cols-2">
          {GLOSSARY.map((entry) => (
            <div key={entry.id} id={entry.id} className="scroll-mt-28 border-t border-gold-300 pt-4">
              <dt className="font-display text-xl font-bold text-mushaf-900">
                <dfn className="not-italic">{entry.term}</dfn>{entry.alias && <span className="ml-2 text-base font-medium text-ink-soft">(also {entry.alias})</span>}
              </dt>
              <dd className="mt-2 leading-relaxed text-ink">{entry.text}</dd>
              <dd className="mt-1"><Link href={entry.href} prefetch={false} className="inline-flex min-h-11 items-center font-semibold text-leaf-700 underline underline-offset-4">{entry.source}</Link></dd>
            </div>
          ))}
        </dl>
        <p className="mt-12 max-w-3xl text-ink-soft">Not sure where to begin? <Link href="/learn" className="font-semibold text-leaf-700 underline underline-offset-4">See which course to start with</Link>, or <Link href="/free-trial" className="font-semibold text-leaf-700 underline underline-offset-4">book a free 3-day trial</Link> and a teacher will hear you read.</p>
      </div>
    </>
  );
}
