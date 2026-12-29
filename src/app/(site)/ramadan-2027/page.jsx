import { PageHero, SectionHeading } from "@/components/site/chrome";
import { NavigationLink as Link } from "@/components/site/navigation-link";
import { CtaBand, FaqList } from "@/components/site/sections";
import { contentMetadata } from "@/lib/seo-metadata";
import { breadcrumbSchema, faqSchema, safeJsonLd } from "@/lib/seo";
import { SITE_URL } from "@/lib/config";
import { AUSTRALIA_RULE, FCNA_CALENDAR, FCNA_DECLARATION, MOON_8_MARCH, RAMADAN_CHECKED, RAMADAN_HUB, RAMADAN_SOURCE, UK_MOSQUES, iftarWorld, oddNights, ramadanCalendar, ramadanCountdown, ramadanKeyDates } from "@/lib/ramadan";

// The general Ramadan page above the pages for the USA and Australia (28 Dec 2026). Same rules as theirs: dates from the
// councils that publish them, iftar from src/lib/sunset.js, no Quran or hadith text, and the mosque has the last word.
export const revalidate = 3600;

const TITLE = "Ramadan 2027: Dates, Calendar and the Last Ten Nights · OQC";
const DESCRIPTION = "Ramadan 2027 is expected to begin on Monday 8 February, with Eid on 9 or 10 March. The last ten nights, iftar times and a calendar with a juz for each day.";
export function generateMetadata() {
  return contentMetadata({ title: TITLE, seo_noindex: false }, { path: RAMADAN_HUB, title: TITLE, description: DESCRIPTION });
}

const LINK = "font-semibold text-leaf-700 underline underline-offset-4";
const Out = ({ to, children }) => <a className={LINK} href={to.href} target="_blank" rel="noopener noreferrer">{children || to.label}</a>;
const TH = "py-3 pr-3 align-bottom font-semibold sm:pr-4", TD = "py-3 pr-3 align-top sm:pr-4";
function Table({ caption, head, rows, min = "min-w-[34rem]" }) {
  return (
    <div className="mt-6 overflow-x-auto" role="region" aria-label={caption} tabIndex={0}>
      <table className={`w-full border-collapse text-left text-[0.95rem] sm:text-[0.98rem] ${min}`}>
        <caption className="sr-only">{caption}</caption>
        <thead><tr className="border-b border-gold-300 text-mushaf-900">{head.map((cell) => <th key={cell} scope="col" className={TH}>{cell}</th>)}</tr></thead>
        <tbody>{rows.map(([first, ...cells]) => <tr key={first} className="border-b border-line"><th scope="row" className={`${TD} font-semibold`}>{first}</th>{cells.map((cell, i) => <td key={head[i + 1]} className={TD}>{cell}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}

const WHO = [
  ["USA and Canada", <>The Fiqh Council of North America calculates, and its dates are fixed (<Out to={FCNA_DECLARATION} />). Some mosques wait until the moon is seen.</>, "Monday 8 February", "Tuesday 9 March"],
  ["United Kingdom", <>No single body. One mosque follows Saudi Arabia, the next one Morocco, and some look for the moon in Britain (<Out to={UK_MOSQUES} />).</>, "Monday 8 February", "Tuesday 9 or Wednesday 10 March"],
  ["Australia", <>The Australian Fatwa Council goes by the birth of the new moon and the time it sets (<Out to={AUSTRALIA_RULE} />). It announces the day about a week before.</>, "Monday 8 February", "its rule points to Wednesday 10 March"],
  ["United Arab Emirates", <>The moon-sighting committee, on the evening itself. Astronomers expect these dates (<Out to={RAMADAN_SOURCE} />).</>, "Monday 8 February", "Tuesday 9 or Wednesday 10 March"],
];

function questions() {
  const nights = oddNights();
  return [
    { question: "When does Ramadan 2027 start?", answer: "The first fast is expected on Monday 8 February 2027, and the first Taraweeh on the evening before, Sunday 7 February. The Fiqh Council of North America has declared this date. Where people wait until the moon is seen, it can be Tuesday 9 February." },
    { question: "When is Eid al-Fitr in 2027?", answer: "On Tuesday 9 March if the month has 29 days, and on Wednesday 10 March if it has 30. For North America the Fiqh Council has declared 9 March. In Australia the rule of the Fatwa Council points to 10 March." },
    { question: "When is Laylat al-Qadr in 2027?", answer: `Nobody knows which night it is. People look for it in the last ten nights, above all the odd ones. With a first fast on 8 February those are the evenings of ${nights.slice(0, -1).join(", ")} and ${nights.at(-1)}. The 27th night is the evening of Friday 5 March.` },
    { question: "How many days are left until Ramadan 2027?", answer: ramadanCountdown() },
    { question: "Why does Ramadan come earlier every year?", answer: "The Islamic year follows the moon and is ten to twelve days shorter than the solar year. In 2026 the first fast was on 18 or 19 February, in 2027 it is expected on 8 February, and in 2028 on 28 January." },
    { question: "Will there be two Ramadans in 2027?", answer: "No, there is one in 2027 and one in 2028. The next year with two is 2030: one begins in the first week of January, and the other in the last week of December." },
    { question: "Can I keep my online Quran lessons in Ramadan?", answer: "Yes. Most learners move the hour, to before iftar or after Taraweeh. Ask in January, because many families want the same hours. If you are new, the first three days are free on every plan except the Weekend plan, and you don’t need a card." },
  ];
}

export default function RamadanHubPage() {
  const faqs = questions();
  const iftar = iftarWorld();
  const crumbs = breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Ramadan 2027", path: RAMADAN_HUB }], SITE_URL);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(crumbs) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(faqSchema(faqs)) }} />
      <PageHero
        path={RAMADAN_HUB}
        modified={RAMADAN_CHECKED}
        title="When is Ramadan 2027?"
        intro="Ramadan 2027 is expected to begin on Monday 8 February, with the first Taraweeh on the evening before. Eid al-Fitr falls on Tuesday 9 or Wednesday 10 March. Below are all the dates, the last ten nights, and a calendar with the juz for each day."
      >
        <nav aria-label="On this page" className="mt-5">
          <ul className="flex flex-wrap gap-x-7 gap-y-1 font-semibold text-leaf-700">
            {[["#dates", "Dates"], ["#why", "Why they differ"], ["#iftar", "Iftar times"], ["#calendar", "Calendar"], ["#prepare", "Getting ready"]].map(([href, label]) => <li key={href}><a className="inline-flex min-h-11 items-center underline underline-offset-4" href={href}>{label}</a></li>)}
          </ul>
        </nav>
      </PageHero>

      <section id="dates" className="page-wrap scroll-mt-28 py-12 sm:py-14" aria-labelledby="dates-title">
        <SectionHeading title={<span id="dates-title">Ramadan 2027 dates</span>} intro="Two mosques in one town can begin on different days. Find out which day yours has, and read down that column." />
        <Table caption="Ramadan 2027 dates for a first fast on 8 or 9 February" head={["Day", "First fast on Monday 8 February", "First fast on Tuesday 9 February"]} rows={ramadanKeyDates().map(({ name, dates }) => [name, ...dates])} min="" />
        <div className="mt-5 max-w-3xl space-y-4 text-[1.05rem] leading-relaxed text-ink-soft">
          <p>A month has 29 or 30 days, so the last fast and Eid each have two possible dates.</p>
          <p>In the Islamic calendar the night comes before its day. The 27th night is therefore the evening before the 27th fast, and not the evening after it.</p>
        </div>
      </section>

      <section id="why" className="scroll-mt-28 border-y border-gold-300 bg-cream py-12 sm:py-14" aria-labelledby="why-title">
        <div className="page-wrap">
          <SectionHeading title={<span id="why-title">Who decides, and why the dates differ</span>} intro="The month begins with the new crescent. Some councils calculate it, some people go out and look for it, and some take the word of another country." />
          <div className="mt-7 grid gap-x-12 gap-y-7 md:grid-cols-2">
            {WHO.map(([country, who, first, eid]) => (
              <div key={country} className="border-l-2 border-gold-400 pl-5">
                <h3 className="text-xl font-bold text-mushaf-900">{country}</h3>
                <p className="mt-1.5 leading-relaxed text-ink-soft">{who}</p>
                <p className="mt-2 text-mushaf-900"><strong>First fast:</strong> {first}<br /><strong>Eid al-Fitr:</strong> {eid}</p>
              </div>
            ))}
          </div>
          <h3 className="mt-10 text-xl font-bold text-mushaf-900">Why Eid may be a day later in Australia</h3>
          <div className="mt-3 max-w-3xl space-y-4 text-[1.05rem] leading-relaxed text-ink-soft">
            <p>On Monday 8 March the new moon is born at {MOON_8_MARCH.bornSydney} in Sydney. The sun has set by then, and the moon went down {-MOON_8_MARCH.sydney} minutes before it. On the same evening the moon sets {MOON_8_MARCH.dubai} minutes after the sun in Dubai, {MOON_8_MARCH.london} minutes after it in London and {MOON_8_MARCH.losAngeles} minutes after it in Los Angeles.</p>
            <p>The Fatwa Council says that a month can’t begin on an evening when the new moon is born after sunset. Ramadan in Australia would then have 30 days. This is our calculation with their rule, so wait for their announcement before you book the day off.</p>
          </div>
        </div>
      </section>

      <section id="iftar" className="page-wrap scroll-mt-28 py-12 sm:py-14" aria-labelledby="iftar-title">
        <SectionHeading title={<span id="iftar-title">Iftar times in ten cities</span>} intro="Iftar is at sunset. These times are worked out from the position of the sun and rounded to five minutes, so take the exact minute, and the end of suhoor, from your mosque." />
        <Table caption="Approximate iftar times in Ramadan 2027, local time" head={["City", ...iftar.dates]} rows={iftar.rows.map((row) => [row.name, ...row.times.map((time) => <span key={time} className="whitespace-nowrap tabular-nums">{time}</span>)])} min="min-w-[22rem]" />
        <p className="mt-5 max-w-3xl text-[1.05rem] leading-relaxed text-ink-soft">The clocks don’t change in any of these cities during the month. In Europe and North America the fast grows longer from week to week, and in Australia it grows shorter. More cities, with lesson hours that leave time for iftar, are on the pages for <Link className={LINK} href="/ramadan-2027/united-states">Ramadan 2027 in the USA</Link> and <Link className={LINK} href="/ramadan-2027/australia">Ramadan 2027 in Australia</Link>.</p>
      </section>

      <section id="calendar" className="scroll-mt-28 border-y border-gold-300 bg-cream py-12 sm:py-14" aria-labelledby="calendar-title">
        <div className="page-wrap">
          <SectionHeading title={<span id="calendar-title">Ramadan calendar 2027 with a juz for each day</span>} intro="One juz a day finishes the Quran in 30 days. The dates are for a first fast on Monday 8 February. If your mosque begins a day later, move each date by one." />
          <Table caption="Ramadan 2027 day by day with the juz to read" head={["Fast and juz", "Date", "The juz starts at", "Page"]} rows={ramadanCalendar().map((row) => [row.fast, <span key="d" className="whitespace-nowrap">{row.date}</span>, row.start, row.page])} min="min-w-[20rem]" />
          <div className="mt-5 max-w-3xl space-y-4 text-[1.05rem] leading-relaxed text-ink-soft">
            <p>The page numbers belong to the Madinah print with 604 pages. The month may have only 29 days, so read 21 pages a day instead of 20, and you finish either way.</p>
            <p>The <Link className={LINK} href="/blog/how-many-juz-in-the-quran">list of all 30 juz</Link> has the Arabic words each one is known by. To tick off the days on paper, print our <Link className={LINK} href="/free-quran-learning-resources">free 30-day tracker</Link>.</p>
          </div>
        </div>
      </section>

      <section id="prepare" className="page-wrap scroll-mt-28 py-12 sm:py-14" aria-labelledby="prepare-title">
        <SectionHeading title={<span id="prepare-title">What to do before the month begins</span>} />
        <ol className="mt-5 max-w-3xl list-decimal space-y-4 pl-6 text-[1.05rem] leading-relaxed text-ink-soft">
          <li><strong className="text-mushaf-900">Time yourself.</strong> Read two pages aloud at your normal speed. At two minutes a page, a juz takes 40 minutes a day. At four minutes a page it takes 80. One short surah is enough to <Link className={LINK} href="/blog/how-long-does-it-take-to-read-the-quran">work out your reading time</Link>.</li>
          <li><strong className="text-mushaf-900">Decide on a portion you can keep.</strong> If a juz is too much, take half of one now, and not on the tenth day when you are behind.</li>
          <li><strong className="text-mushaf-900">Let somebody hear you read.</strong> A teacher finds the two or three letters that slow you down. That is what happens in our <Link className={LINK} href="/courses/quran-nazara">Quran reading classes</Link>.</li>
          <li><strong className="text-mushaf-900">Move your lessons in January.</strong> The hours before iftar go first.</li>
          <li><strong className="text-mushaf-900">Give each child a small task.</strong> One page a day is plenty. The <Link className={LINK} href="/blog/ramadan-quran-plan-for-families">Ramadan plan for families</Link> has a day for every age.</li>
        </ol>
      </section>

      <section className="border-t border-gold-300 bg-cream py-12 sm:py-14" aria-labelledby="ramadan-questions">
        <div className="page-wrap">
          <SectionHeading title={<span id="ramadan-questions">Questions about Ramadan 2027</span>} />
          <div className="mt-6 max-w-3xl"><FaqList faqs={faqs} /></div>
          <p className="mt-6 max-w-3xl text-[0.95rem] text-ink-soft">Dates for 2028 are from the <Out to={FCNA_CALENDAR} />. Checked on {new Intl.DateTimeFormat("en-GB", { dateStyle: "long", timeZone: "UTC" }).format(new Date(RAMADAN_CHECKED))}.</p>
        </div>
      </section>

      <CtaBand title="Read better before Ramadan" text="Three days of live one-to-one lessons, free and without a card. Only the Weekend plan is excluded." ctaPlacement="ramadan_hub_cta" />
    </>
  );
}
