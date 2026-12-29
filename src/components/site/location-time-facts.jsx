import { timeFacts, TIME_FACTS_YEAR } from "@/lib/location-time-facts";
import { citySunset } from "@/lib/sunset";
import { CITY_COORDINATES } from "@/lib/city-coordinates";
import { CountrySunsetFacts, SunsetYear } from "@/components/site/sunset-year";
import { countryInName, locationLocale } from "@/lib/locations";

const CELL = "py-2 pr-4";
// Keeps "5" and "pm" on one line in narrow table columns.
const joined = (text) => text.replace(/ (?=[ap]m\b)/g, "\u00a0");

function SunsetTable({ name, sunset, children }) {
  return <>
    <p className="max-w-3xl text-ink-soft">Maghrib begins at sunset. In {name} that is at about {sunset.earliest.time} at its earliest, in {sunset.earliest.month}, and about {sunset.latest.time} at its latest, in {sunset.latest.month}. {sunset.yearRound}{sunset.before5 ? ` The sun sets before 5 pm from ${sunset.before5.from} to ${sunset.before5.to}, and in those weeks a half-hour lesson at 4:30 pm runs into Maghrib.` : ""}</p>
    {children}
    <div className="article-table-scroll" role="region" aria-label={`Sunset through the year in ${name}`} tabIndex={0}><table>
      <caption className="mb-2 text-left text-ink-soft">When Maghrib begins in {name}, and what it means for a lesson</caption>
      <thead><tr className="border-b border-line"><th scope="col" className={CELL}>Date in {sunset.year}</th><th scope="col" className={CELL}>Sunset (about)</th><th scope="col" className={CELL}>Planning a lesson</th></tr></thead>
      <tbody>{sunset.rows.map((row) => <tr key={row.date} className="border-b border-line/60"><th scope="row" className={`${CELL} font-semibold`}>{row.date}{row.note && <span className="block text-[0.9rem] font-normal text-ink-soft">{row.note}</span>}</th><td className={CELL}>{joined(row.sunset)}</td><td className={CELL}>{joined(row.hint)}</td></tr>)}</tbody>
    </table></div>
    <p className="max-w-3xl text-[0.93rem] text-ink-soft">Worked out for the middle of {name} and rounded to five minutes. For the prayer itself, follow your local mosque’s timetable. The coordinator confirms the exact lesson slot.</p>
  </>;
}

function ComparisonTable({ name, conversions }) {
  return <>
    <div className="article-table-scroll" role="region" aria-label={`Time comparisons for ${name}`} tabIndex={0}><table>
      <caption className="mb-2 text-left text-ink-soft">What a lesson time in {name} is on UK and US East Coast clocks</caption>
      <thead><tr className="border-b border-line"><th scope="col" className={CELL}>Lesson time in {name}</th>{conversions[0].zones.flatMap((z) => [<th key={`${z.name}j`} scope="col" className={CELL}>{z.name}, January</th>, <th key={`${z.name}u`} scope="col" className={CELL}>{z.name}, July</th>])}</tr></thead>
      <tbody>{conversions.map((row) => <tr key={row.local} className="border-b border-line/60"><th scope="row" className={`${CELL} font-semibold`}>{row.local}</th>{row.zones.flatMap((z) => [<td key={`${z.name}j`} className={CELL}>{z.jan}</td>, <td key={`${z.name}u`} className={CELL}>{z.jul}</td>])}</tr>)}</tbody>
    </table></div>
    <p className="max-w-3xl text-[0.93rem] text-ink-soft">Based on the {TIME_FACTS_YEAR} tz database rules. Classes are live and online; the coordinator confirms the exact slot for your learner.</p>
  </>;
}

// Computed from the IANA time-zone database and the position of the sun; says nothing about local offices or teachers.
export function LocationTimeFacts({ country, city }) {
  const timeZone = city?.timezone || country.timezone;
  const locale = locationLocale(country).replace("_", "-");
  const f = timeFacts(timeZone, locale);
  const sunset = city ? citySunset(country.slug, city.slug, timeZone, locale) : null;
  const clock = city?.clock || city?.name; // a region is shown on the clock of its capital
  const placeName = city ? `${clock}, ${country.name}` : country.name;
  const heading = city ? (sunset ? `Lesson times and Maghrib in ${clock}` : `Lesson times for ${placeName}`) : `Lesson times and Maghrib in ${countryInName(country)}`;
  const comparison = <ComparisonTable name={placeName} conversions={f.conversions} />;
  return <section aria-labelledby="time-facts-title" className="space-y-4">
    <h2 id="time-facts-title" className="text-2xl sm:text-3xl">{heading}</h2>
    <p className="max-w-3xl text-ink-soft">{placeName} uses the {timeZone.replaceAll("_", " ")} time zone: {f.jan} in January and {f.jul} in July.{" "}
      {f.observesDst
        ? `In ${TIME_FACTS_YEAR} the clocks change on ${f.changes.map((c) => c.date).join(" and ")}. Other countries change on other dates, so check a converted lesson time again in those weeks.`
        : "The clocks do not change during the year, so your lesson hour stays the same. Family in a country that does change its clocks will see the hour move."}
    </p>
    {sunset ? <SunsetTable name={clock} sunset={sunset}><SunsetYear name={clock} coordinates={CITY_COORDINATES[`${country.slug}/${city.slug}`]} timeZone={timeZone} locale={locale} /></SunsetTable>
      : city ? comparison : <CountrySunsetFacts country={country} place={countryInName(country)} locale={locale} otherwise={comparison} />}
  </section>;
}
