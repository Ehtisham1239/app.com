import { notFound } from "next/navigation";
import { PageHero, SectionHeading } from "@/components/site/chrome";
import { NavigationLink as Link } from "@/components/site/navigation-link";
import { CtaBand, FaqList } from "@/components/site/sections";
import { MessageCircle } from "@/components/site/icons";
import { contentMetadata } from "@/lib/seo-metadata";
import { breadcrumbSchema, faqSchema, safeJsonLd } from "@/lib/seo";
import { SITE_URL } from "@/lib/config";
import { admissionsForCountry, trialWhatsAppHref } from "@/lib/admissions-contacts";
import { AUSTRALIA_RULE, FCNA_DECLARATION, MOON_8_MARCH, RAMADAN_CHECKED, RAMADAN_HUB, RAMADAN_MARKETS, iftarTable, ramadanDates } from "@/lib/ramadan";

// Ramadan 2027 pages for the USA and Australia (owner, 26 Dec 2026: live by 8 Jan 2027, an exception to the content
// freeze). Dates are the astronomical forecast; iftar is sunset from src/lib/sunset.js. No Quran or hadith text here.
export const revalidate = 86400;
export const dynamicParams = false;
export function generateStaticParams() { return Object.keys(RAMADAN_MARKETS).map((country) => ({ country })); }

const LINK = "font-semibold text-leaf-700 underline underline-offset-4";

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

function faqsFor(market, dates, table) {
  const first = table.rows[0];
  const us = market.slug === "united-states";
  return [
    { question: `When does Ramadan 2027 start in ${market.place}?`, answer: `The first fast is expected on ${dates.firstFastFull}, with the crescent looked for on the evening of ${dates.crescentEvening}. ${us ? "The Fiqh Council of North America has declared this date." : "The Australian Fatwa Council announces the day about a week before."} Some communities begin a day later.` },
    { question: `When is Eid al-Fitr 2027 in ${market.place}?`, answer: us ? "The Fiqh Council of North America has declared Tuesday, March 9. Mosques that wait until the moon is seen may celebrate on Wednesday, March 10." : "Probably on Wednesday 10 March. On the evening of 8 March the new moon is born after sunset in Sydney, and by the rule of the Australian Fatwa Council the month then has 30 days. The council confirms the day about a week before." },
    { question: `What time is iftar in ${first.name} on the first day?`, answer: `About ${first.times[0]} on ${table.dates[0]}, at sunset. By ${table.dates.at(-1)} it is about ${first.times.at(-1)}. Use your mosque's timetable for the exact minute.` },
    { question: "Can my child keep Quran lessons going in Ramadan?", answer: `Yes. Choose an hour that ends well before iftar, or one after the family has eaten. In ${first.name} a half-hour lesson that starts by ${first.beforeIftar} ends in time for iftar all month. The coordinator confirms a teacher for the hour you choose.` },
    { question: "Is there a free trial before Ramadan?", answer: `Yes: 3 days of live lessons, free and without a card. Only the Weekend plan is excluded. Book it in January and the lessons are settled before ${us ? "February 8" : "8 February"}.` },
  ];
}

export default async function RamadanPage({ params }) {
  const market = await resolve(params);
  const path = `/ramadan-2027/${market.slug}`;
  const dates = ramadanDates(market.slug);
  const table = iftarTable(market.slug);
  const faqs = faqsFor(market, dates, table);
  const whatsapp = trialWhatsAppHref(admissionsForCountry(market.slug), market.slug === "united-states" ? "the United States" : "Australia");
  const hub = `/locations/${market.slug}`;
  const centre = market.slug === "united-states" ? "center" : "centre";
  const crumbs = breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Ramadan 2027", path: RAMADAN_HUB }, { name: market.heading.split(":")[0], path }], SITE_URL);
  // US and Australian English, like the country pages (27 Dec 2026).
  return (
    <div lang={market.locale}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(crumbs) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(faqSchema(faqs)) }} />
      <PageHero
        path={path}
        modified={RAMADAN_CHECKED}
        title={market.heading}
        intro={`Ramadan 2027 is expected to begin on ${dates.firstFast}. Below are iftar times for five cities, lesson hours that leave room to break the fast, and a plan for reading the whole Quran in the month.`}
      >
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Link className="btn btn-gold" href={`/free-trial?country=${encodeURIComponent(market.slug === "united-states" ? "United States" : "Australia")}`}>Register for free</Link>
          <a className="btn btn-primary" data-cta-placement="ramadan_hero_whatsapp" href={whatsapp} target="_blank" rel="noopener noreferrer"><MessageCircle className="size-5" aria-hidden="true" />WhatsApp us now</a>
        </div>
      </PageHero>

      <section className="page-wrap py-12 sm:py-14" aria-labelledby="ramadan-dates">
        <SectionHeading title={<span id="ramadan-dates">When Ramadan 2027 is expected</span>} />
        <div className="mt-5 max-w-3xl space-y-4 text-[1.05rem] leading-relaxed text-ink-soft">
          <p>The first fast is expected on <strong className="text-mushaf-900">{dates.firstFastFull}</strong>, with the crescent looked for on the evening of {dates.crescentEvening}. The month lasts 29 or 30 days, so the last fast falls on {dates.lastFast[0]} or {dates.lastFast[1]}, and Eid al-Fitr on {dates.eid[0]} or {dates.eid[1]}.</p>
          {market.slug === "united-states"
            ? <p>The Fiqh Council of North America has fixed its dates already: the first fast on {dates.firstFast} and Eid al-Fitr on Tuesday, {dates.eid[0]} (<a className={LINK} href={FCNA_DECLARATION.href} target="_blank" rel="noopener noreferrer">{FCNA_DECLARATION.label}</a>). Mosques that wait until the moon is seen can be a day later, so ask yours.</p>
            : <p>In Australia Eid is more likely on Wednesday {dates.eid[1]}. The Fatwa Council goes by the birth of the new moon (<a className={LINK} href={AUSTRALIA_RULE.href} target="_blank" rel="noopener noreferrer">{AUSTRALIA_RULE.label}</a>), and on 8 March the moon is born at {MOON_8_MARCH.bornSydney} Sydney time, after the sun has set. The council announces the day itself about a week before, and some mosques follow another date.</p>}
          <p>The last ten nights, the reasons behind the different dates and a calendar with a juz for each day are on the page <Link className={LINK} href={RAMADAN_HUB}>When is Ramadan 2027?</Link></p>
        </div>
      </section>

      <section className="border-y border-gold-300 bg-cream py-12 sm:py-14" aria-labelledby="ramadan-iftar">
        <div className="page-wrap">
          <SectionHeading title={<span id="ramadan-iftar">Iftar times in Ramadan 2027</span>} intro={`Iftar is at Maghrib, which begins at sunset. These are approximate times, worked out from the sun's position for each city ${centre} and rounded to five minutes. For the exact minute, and for suhoor, use your mosque's timetable.`} />
          <div className="mt-6 overflow-x-auto" role="region" aria-label="Iftar times by city and date" tabIndex={0}>
            <table className="w-full min-w-[34rem] border-collapse text-left text-[0.98rem]">
              <caption className="sr-only">Approximate iftar (sunset) times by city and date, local time</caption>
              <thead>
                <tr className="border-b border-gold-300 text-mushaf-900">
                  <th scope="col" className="py-3 pr-4 font-semibold">City</th>
                  {table.dates.map((date) => <th key={date} scope="col" className="py-3 pr-4 font-semibold">{date}</th>)}
                </tr>
              </thead>
              <tbody>
                {table.rows.map((row) => (
                  <tr key={row.name} className="border-b border-line">
                    <th scope="row" className="py-3 pr-4 font-semibold"><Link className="text-leaf-700 underline underline-offset-4" href={row.path} prefetch={false}>{row.name}</Link></th>
                    {row.times.map((time, i) => <td key={table.dates[i]} className="whitespace-nowrap py-3 pr-4 tabular-nums">{time}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="page-wrap py-12 sm:py-14" aria-labelledby="ramadan-lessons">
        <SectionHeading title={<span id="ramadan-lessons">Quran lessons around the fast</span>} intro="Many families keep lessons going in Ramadan and move them to fit the day. These hours leave time to break the fast; the coordinator confirms a teacher for the hour you choose." />
        <div className="mt-6 overflow-x-auto">
          <table className="w-full border-collapse text-left text-[0.98rem]">
            <caption className="sr-only">Lesson hours that fit around iftar, local time</caption>
            <thead>
              <tr className="border-b border-gold-300 text-mushaf-900">
                <th scope="col" className="py-3 pr-4 font-semibold">City</th>
                <th scope="col" className="py-3 pr-4 font-semibold">Before iftar, start a half-hour lesson by</th>
                <th scope="col" className="py-3 pr-4 font-semibold">After iftar, from</th>
              </tr>
            </thead>
            <tbody>
              {table.rows.map((row) => (
                <tr key={row.name} className="border-b border-line">
                  <th scope="row" className="py-3 pr-4 font-semibold">{row.name}</th>
                  <td className="py-3 pr-4 tabular-nums">about {row.beforeIftar}</td>
                  <td className="py-3 pr-4 tabular-nums">about {row.afterIftar}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 max-w-3xl text-ink-soft">After-iftar hours suit adults and older children best. Younger children usually do better with a short lesson after school. <Link className="font-semibold text-leaf-700 underline underline-offset-4" href={hub}>See fees and lesson times for {market.place}</Link>.</p>
      </section>

      <section className="border-y border-gold-300 bg-cream py-12 sm:py-14" aria-labelledby="ramadan-plan">
        <div className="page-wrap">
          <SectionHeading title={<span id="ramadan-plan">Reading the whole Quran in Ramadan</span>} />
          <div className="mt-5 max-w-3xl space-y-4 text-[1.05rem] leading-relaxed text-ink-soft">
            <p>The Quran has 30 parts (juz), so one part a day finishes it in a 30-day month. In the common 604-page mushaf that is about 20 pages a day, or four pages after each of the five daily prayers.</p>
            <p>Children can aim smaller: a page a day, or one short surah to learn each week and read to their teacher in the lesson. A teacher who hears the reading each day can correct mistakes before they settle.</p>
            <p>A day-by-day version for the whole family is in <Link className="font-semibold text-leaf-700 underline underline-offset-4" href="/blog/ramadan-quran-plan-for-families">the Ramadan 2027 Quran plan for families</Link>.</p>
          </div>
        </div>
      </section>

      <section className="page-wrap py-12 sm:py-14" aria-labelledby="ramadan-faq">
        <SectionHeading title={<span id="ramadan-faq">Questions families ask</span>} />
        <div className="mt-6 max-w-3xl"><FaqList faqs={faqs} /></div>
      </section>

      <CtaBand title="Settle lessons before Ramadan" text="Three days of live lessons, free and without a card. Only the Weekend plan is excluded." whatsappHref={whatsapp} ctaPlacement="ramadan_cta" />
    </div>
  );
}
