import { NavigationLink as Link } from "@/components/site/navigation-link";
import { SectionHeading } from "@/components/site/chrome";
import { IftarTable, LessonTable, Source, WORDS, LINK } from "@/components/site/ramadan-tables";
import { FCNA_DECLARATION, RAMADAN_HUB } from "@/lib/ramadan";

// What is true for families in the USA alone (29 Dec 2026). Until then this page and the one for Australia shared more than half of their
// sentences. School dates are those of the city and state pages, read on the districts' own calendars; the moon is MOON_7_FEBRUARY and
// MOON_8_MARCH in src/lib/ramadan.js. No Quran or hadith text here (owner, 26 Dec 2026).
export const US_DAYS_OFF = [
  ["New York City", "/locations/united-states/new-york", "February 15 to 19, Midwinter Recess", "The second week of Ramadan"],
  ["Houston ISD", "/locations/united-states/houston", "March 8 to 12, spring break", "The last fast, Eid and the days after it"],
  ["Frisco and McKinney ISD", "/locations/united-states/dallas", "March 8 to 12, spring break", "The same week"],
  ["Minneapolis", "/locations/united-states/minnesota", "Wednesday, March 10, for Eid", "The first or the second day of Eid"],
  ["New Haven", "/locations/united-states/connecticut", "Wednesday, March 10, for Eid", "The first or the second day of Eid"],
  ["Dallas ISD", "/locations/united-states/dallas", "March 15 to 19, spring break", "The week after Eid"],
  ["Indianapolis", "/locations/united-states/indiana", "March 15 to 19", "The week after Eid"],
  ["Chicago", "/locations/united-states/chicago", "March 22 to 26, spring break", "Two weeks after Eid"],
  ["Los Angeles", "/locations/united-states/los-angeles", "March 22 to 26, spring break", "Two weeks after Eid"],
];

export function RamadanUsa({ table }) {
  return (
    <>
      <section className="page-wrap py-12 sm:py-14" aria-labelledby="ramadan-dates">
        <SectionHeading title={<span id="ramadan-dates">When does Ramadan 2027 start in the USA?</span>} />
        <div className={WORDS}>
          <p>On <strong className="text-mushaf-900">Monday, February 8, 2027</strong>. The Fiqh Council of North America works with calculations and has already declared that date (<Source {...FCNA_DECLARATION} />). Mosques that wait until the moon is seen should agree with it this time. On the evening of Sunday, February 7, the crescent sets more than an hour after the sun, in New York as in Los Angeles, so it should be easy to find wherever the sky is clear.</p>
          <p>The end of the month is another matter. The council has declared Tuesday, March 9, for Eid al-Fitr, after 29 fasts. But on the evening before, the new moon is only 13 to 16 hours old and sets a good half hour after the sun. It will be hard to see, above all in the East. Mosques that need a sighting may fast a 30th day and celebrate on Wednesday, March 10. Ask yours which of the two it follows before you take a day off work.</p>
          <p>The last ten nights and a calendar with a juz for each day are on the page <Link className={LINK} href={RAMADAN_HUB}>When is Ramadan 2027?</Link></p>
        </div>
      </section>

      <section className="border-y border-gold-300 bg-cream py-12 sm:py-14" aria-labelledby="ramadan-iftar">
        <div className="page-wrap">
          <SectionHeading title={<span id="ramadan-iftar">Iftar times in 15 US cities</span>} intro="Iftar is at Maghrib, which begins at sunset. In February the evenings grow longer, so it moves later all month: by 35 minutes in Chicago and by 20 in Houston. The times are worked out from the position of the sun for each city center and rounded to five minutes. For the exact minute, and for suhoor, use your mosque's timetable." />
          <IftarTable table={table} />
          <p className="mt-4 max-w-3xl text-ink-soft">Every name leads to the page of that city or state, with its school dates and the sunset of the whole year.</p>
        </div>
      </section>

      <section className="page-wrap py-12 sm:py-14" aria-labelledby="ramadan-school">
        <SectionHeading title={<span id="ramadan-school">School days off around Ramadan and Eid</span>} intro="Eid al-Fitr is not a federal holiday, and every district has its own calendar. These are the ones we have looked up." />
        <div className="article-table-scroll mt-6" role="region" aria-label="Days without school by district" tabIndex={0}>
          <table>
            <caption className="sr-only">Days without school around Ramadan 2027</caption>
            <thead><tr><th scope="col">Public schools</th><th scope="col">No school on</th><th scope="col">Where that falls</th></tr></thead>
            <tbody>{US_DAYS_OFF.map(([name, path, days, falls]) => <tr key={name}><th scope="row"><Link className="text-leaf-700 underline underline-offset-4" href={path}>{name}</Link></th><td>{days}</td><td>{falls}</td></tr>)}</tbody>
          </table>
        </div>
        <div className={WORDS}>
          <p>Presidents’ Day, a federal holiday, is Monday, February 15: the eighth fast. If your district has no day off for Eid, ask the school in February how to have your child excused, for both possible dates.</p>
          <p>The clocks go forward on Sunday, March 14, when Eid is over. So the hour you agree on for Ramadan holds until the last fast.</p>
        </div>
      </section>

      <section className="border-y border-gold-300 bg-cream py-12 sm:py-14" aria-labelledby="ramadan-lessons">
        <div className="page-wrap">
          <SectionHeading title={<span id="ramadan-lessons">A Quran lesson on a school night</span>} intro="The days are short in February, and that helps. In New York iftar in the first week is at about 5:20 pm, so a child who fasts has eaten by the time others sit down to dinner. There is room for a half-hour lesson on both sides of it." />
          <LessonTable rows={table.rows.filter((row) => row.lesson)} before="Before iftar, start by" />
          <p className="mt-4 max-w-3xl text-ink-soft">A child who fasts reads better after eating, so take the later hour. If yours is too young to fast, the earlier one is over before the kitchen gets busy. On the nights you go to Taraweeh it is the only one that fits, because Isha comes soon in winter. The coordinator checks which teacher is free then. <Link className={LINK} href="/locations/united-states">Fees and lesson times for the USA</Link></p>
        </div>
      </section>

      <section className="page-wrap py-12 sm:py-14" aria-labelledby="ramadan-plan">
        <SectionHeading title={<span id="ramadan-plan">The whole Quran in 29 days</span>} />
        <div className={WORDS}>
          <p>By the council’s dates this Ramadan has 29 days, and the Quran has 30 parts. One part a day would leave the last one for the morning of Eid. In the common print of 604 pages, 21 pages a day finish it in time, with 16 on the last day. Or keep to one part a day and read two on a Saturday.</p>
          <p>If your mosque fasts a 30th day, you have a day in hand. Use it for the page you stumbled over most.</p>
          <p>Children can aim smaller: a page a day, or one short surah a week that they read to their teacher. A version for everybody at the table is in <Link className={LINK} href="/blog/ramadan-quran-plan-for-families">the Ramadan 2027 Quran plan for families</Link>.</p>
        </div>
      </section>
    </>
  );
}
