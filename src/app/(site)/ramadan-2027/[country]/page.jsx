import { notFound } from "next/navigation";
import { PageHero, SectionHeading } from "@/components/site/chrome";
import { NavigationLink as Link } from "@/components/site/navigation-link";
import { CtaBand, FaqList } from "@/components/site/sections";
import { MessageCircle } from "@/components/site/icons";
import { RamadanAustralia } from "@/components/site/ramadan-australia";
import { RamadanUsa } from "@/components/site/ramadan-usa";
import { contentMetadata } from "@/lib/seo-metadata";
import { breadcrumbSchema, faqSchema, safeJsonLd } from "@/lib/seo";
import { SITE_URL } from "@/lib/config";
import { admissionsForCountry, trialWhatsAppHref } from "@/lib/admissions-contacts";
import { RAMADAN_COUNTRIES_UPDATED, RAMADAN_HUB, RAMADAN_MARKETS, iftarTable } from "@/lib/ramadan";
import { ramadanQuestions } from "@/lib/ramadan-questions";

// Ramadan 2027 pages for the USA and Australia (owner, 26 Dec 2026: live by 8 Jan 2027, an exception to the content
// freeze). Dates are the astronomical forecast; iftar is sunset from src/lib/sunset.js. No Quran or hadith text here.
// Since 29 Dec 2026 each country has sections of its own: the winter evening of the USA and the summer day of Australia
// ask for different hours, and a page that only swaps the names of the cities is not worth a place in a search.
export const revalidate = 86400;
export const dynamicParams = false;
export function generateStaticParams() { return Object.keys(RAMADAN_MARKETS).map((country) => ({ country })); }

const COUNTRY = {
  "united-states": { name: "United States", whatsapp: "the United States", Sections: RamadanUsa, questions: "Questions from families in the USA", cta: ["Agree on the lesson hour before February 8", "Three days of live lessons, free and without a card. Only the Weekend plan is excluded. Take them in January, and the hour is settled when the month begins."] },
  australia: { name: "Australia", whatsapp: "Australia", Sections: RamadanAustralia, questions: "Questions from families in Australia", cta: ["Find a morning hour in January", "Try it for three days, free and without a card. Only the Weekend plan is excluded. If seven o’clock turns out too early, there is time to change it before the 8th of February."] },
};

async function resolve(params) {
  const { country } = await params;
  const market = RAMADAN_MARKETS[country];
  if (!market) notFound();
  return market;
}

export async function generateMetadata({ params }) {
  const market = await resolve(params);
  return contentMetadata({ title: market.title, seo_noindex: false }, { path: `/ramadan-2027/${market.slug}`, title: market.title, description: market.description, locale: market.ogLocale });
}

export default async function RamadanPage({ params }) {
  const market = await resolve(params);
  const { name, whatsapp: place, Sections, questions, cta } = COUNTRY[market.slug];
  const path = `/ramadan-2027/${market.slug}`;
  const table = iftarTable(market.slug);
  const faqs = ramadanQuestions(market.slug, table);
  const whatsapp = trialWhatsAppHref(admissionsForCountry(market.slug), place);
  const crumbs = breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Ramadan 2027", path: RAMADAN_HUB }, { name: market.heading.split(":")[0], path }], SITE_URL);
  // US and Australian English, like the country pages (27 Dec 2026).
  return (
    <div lang={market.locale}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(crumbs) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(faqSchema(faqs)) }} />
      <PageHero path={path} modified={RAMADAN_COUNTRIES_UPDATED} title={market.heading} intro={market.intro}>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Link className="btn btn-gold" href={`/free-trial?country=${encodeURIComponent(name)}`}>Register for free</Link>
          <a className="btn btn-primary" data-cta-placement="ramadan_hero_whatsapp" href={whatsapp} target="_blank" rel="noopener noreferrer"><MessageCircle className="size-5" aria-hidden="true" />WhatsApp us now</a>
        </div>
      </PageHero>

      <Sections table={table} />

      <section className="border-t border-gold-300 bg-cream py-12 sm:py-14" aria-labelledby="ramadan-faq">
        <div className="page-wrap">
          <SectionHeading title={<span id="ramadan-faq">{questions}</span>} />
          <div className="mt-6 max-w-3xl"><FaqList faqs={faqs} /></div>
        </div>
      </section>

      <CtaBand title={cta[0]} text={cta[1]} whatsappHref={whatsapp} ctaPlacement="ramadan_cta" />
    </div>
  );
}
