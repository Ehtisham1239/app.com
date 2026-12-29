import { NavigationLink as Link } from "@/components/site/navigation-link";
import { SectionHeading } from "@/components/site/chrome";
import { IftarTable, Source, WORDS, LINK } from "@/components/site/ramadan-tables";
import { AUSTRALIA_RULE, MOON_7_FEBRUARY, MOON_8_MARCH, RAMADAN_HUB } from "@/lib/ramadan";

// What is true for families in Australia alone (29 Dec 2026), see ramadan-usa.jsx. Term dates are those of the city and region pages, read on
// the calendars of the states; the public holidays follow their laws (first or second Monday in March).
export const AU_TERM_ONE = {
  sydney: ["New South Wales", "3 February to 9 April", "None"],
  melbourne: ["Victoria", "28 January to 25 March", "Monday 8 March, Labour Day"],
  brisbane: ["Queensland", "27 January to 25 March", "None"],
  perth: ["Western Australia", "1 February to 9 April", "Monday 1 March, Labour Day"],
  adelaide: ["South Australia", "27 January to 9 April", "Monday 8 March, Adelaide Cup"],
  "states/tasmania": ["Tasmania", "4 February to 9 April", "Monday 8 March, Eight Hours Day"],
  "states/australian-capital-territory": ["Australian Capital Territory", "2 February to 9 April", "Monday 8 March, Canberra Day"],
  "states/northern-territory": ["Northern Territory", "27 January to 2 April", "None"],
};

export function RamadanAustralia({ table }) {
  return (
    <>
      <section className="page-wrap py-12 sm:py-14" aria-labelledby="ramadan-dates">
        <SectionHeading title={<span id="ramadan-dates">When does Ramadan 2027 start in Australia?</span>} />
        <div className={WORDS}>
          <p>Most likely on <strong className="text-mushaf-900">Monday 8 February 2027</strong>. The Australian Fatwa Council goes by the birth of the new moon (<Source {...AUSTRALIA_RULE} />) and announces the day about a week before. The moon is born at {MOON_7_FEBRUARY.bornSydney} Sydney time on Sunday 7 February, and that evening it sets after the sun in every capital. By this rule the month begins with that night.</p>
          <p>Nobody is likely to see it, though. In Sydney the thin crescent sets {MOON_7_FEBRUARY.sydney} minutes after the sun, in Perth {MOON_7_FEBRUARY.perth}, and the sky is still bright. Communities that wait for a sighting in Australia may therefore begin on Tuesday 9 February.</p>
          <p>For Eid al-Fitr, Wednesday 10 March is more likely than Tuesday. On 8 March the moon is born at {MOON_8_MARCH.bornSydney} Sydney time, when the sun has set already, so by the same rule the month has 30 days. The odd nights and a calendar with a juz for each day are on the page <Link className={LINK} href={RAMADAN_HUB}>When is Ramadan 2027?</Link></p>
        </div>
      </section>

      <section className="border-y border-gold-300 bg-cream py-12 sm:py-14" aria-labelledby="ramadan-iftar">
        <div className="page-wrap">
          <SectionHeading title={<span id="ramadan-iftar">Iftar times in the eight capitals</span>} intro="It is late summer, and the days grow shorter. Iftar, at sunset, is latest on the first evening and comes earlier by a minute or so every day. The times are worked out for the middle of each city and rounded to five minutes. Your mosque's timetable has the exact minute, and the time for suhoor." />
          <IftarTable table={table} />
          <p className="mt-4 max-w-3xl text-ink-soft">Why is iftar in Brisbane more than an hour before Sydney’s? Queensland, Western Australia and the Northern Territory don’t put their clocks forward in summer. The sun itself is only a quarter of an hour apart. Daylight saving ends on 4 April, after the month.</p>
        </div>
      </section>

      <section className="page-wrap py-12 sm:py-14" aria-labelledby="ramadan-school">
        <SectionHeading title={<span id="ramadan-school">Term 1 runs right through it</span>} intro="No state has school holidays in the month. In four of them the 29th fast, Monday 8 March, is a public holiday." />
        <div className="article-table-scroll mt-6" role="region" aria-label="Term 1 and public holidays by state" tabIndex={0}>
          <table>
            <caption className="sr-only">Term 1 in government schools in 2027, public holidays in Ramadan and the hour after iftar</caption>
            <thead><tr><th scope="col">State or territory</th><th scope="col">Term 1 in 2027</th><th scope="col">Public holiday in the month</th><th scope="col">After iftar, from</th></tr></thead>
            <tbody>{table.rows.map((row) => { const [state, term, holiday] = AU_TERM_ONE[row.slug]; return <tr key={row.slug}><th scope="row">{state}</th><td>{term}</td><td>{holiday}</td><td className="whitespace-nowrap tabular-nums">{row.afterIftar}</td></tr>; })}</tbody>
          </table>
        </div>
        <p className="mt-4 max-w-3xl text-ink-soft">The dates are for government schools. The last column leaves time to eat and pray in the capital of that state, even on the longest day.</p>
      </section>

      <section className="border-y border-gold-300 bg-cream py-12 sm:py-14" aria-labelledby="ramadan-lessons">
        <div className="page-wrap">
          <SectionHeading title={<span id="ramadan-lessons">When a child who fasts can read</span>} />
          <div className={WORDS}>
            <p>Not at five in the afternoon. A child in Melbourne who fasts has been up since before dawn, has sat through a hot day at school and eats at almost half past eight. New verses don’t stay in a head like that. These hours work better:</p>
            <ul className="list-disc space-y-2 pl-6 marker:text-gold-500">
              <li><strong className="text-mushaf-900">Before school.</strong> Half an hour at seven, when suhoor is not long ago.</li>
              <li><strong className="text-mushaf-900">Saturday or Sunday morning.</strong> Two lessons at the weekend instead of two on school days.</li>
              <li><strong className="text-mushaf-900">After iftar in Brisbane, Perth and Darwin.</strong> The evening begins earlier there. In Sydney, Melbourne, Adelaide, Canberra and Hobart that hour is for adults.</li>
              <li><strong className="text-mushaf-900">Revision only.</strong> Keep your usual hour and ask the teacher to leave new pages for March.</li>
            </ul>
            <p>Tell the coordinator in January which one you want, because the early hours depend on which teacher is free then. <Link className={LINK} href="/locations/australia">Fees and lesson times for Australia</Link></p>
          </div>
        </div>
      </section>

      <section className="page-wrap py-12 sm:py-14" aria-labelledby="ramadan-plan">
        <SectionHeading title={<span id="ramadan-plan">The whole Quran in 30 days</span>} />
        <div className={WORDS}>
          <p>If the month has 30 days, its thirty parts fit exactly, one for each day. That is 20 pages a day in the common print of 604 pages, and four more on one of them. In the heat it goes best early: ten pages after Fajr while the house is cool, and ten when you wait for iftar.</p>
          <p>If your community began on Tuesday, or the moon is seen after all, you may have 29 days. Then it is 21 pages a day.</p>
          <p>For a child who has just learned to read, one page is plenty, and it should be a page they know. There are ideas for every age in <Link className={LINK} href="/blog/ramadan-quran-plan-for-families">the family plan for Ramadan 2027</Link>.</p>
        </div>
      </section>
    </>
  );
}
