import { CITY_COORDINATES } from "@/lib/city-coordinates";
import { locationTimeZone } from "@/lib/locations";
import { RAMADAN, citySunset, clockLabel, sunsetCurve } from "@/lib/sunset";

// Sunset through the year in one place, so that a family can see which lesson hour stays clear of Maghrib. Drawn on the
// server from the position of the sun: no picture file and no script. The drawing stretches with the page, so the words
// stand beside it as ordinary text and stay readable on a phone.
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const SCHOOL = [960, 1080]; // 4 to 6 pm
const about = (minutes) => clockLabel(Math.round(minutes / 5) * 5);
const joined = (words) => words.replace(/ /g, "\u00a0"); // keeps "31 October" on one line
const dayOf = (year, [month, day]) => (Date.UTC(year, month - 1, day) - Date.UTC(year, 0, 1)) / 86400000;

export function SunsetYear({ name, coordinates, timeZone, locale = "en-GB" }) {
  const curve = sunsetCurve(coordinates, timeZone);
  if (!curve) return null;
  const { year, days, parts, months, earliest, latest } = curve;
  const top = Math.ceil((latest[1] + 20) / 60) * 60, bottom = Math.min(SCHOOL[0], Math.floor((earliest[1] - 20) / 60) * 60);
  const x = (day) => +((day / (days - 1)) * 100).toFixed(2), y = (minutes) => +(((top - minutes) / (top - bottom)) * 100).toFixed(2);
  const hours = Array.from({ length: (top - bottom) / 60 + 1 }, (_, i) => bottom + i * 60).filter((_, i) => (top - bottom) / 60 <= 5 || i % 2 === 0);
  const date = new Intl.DateTimeFormat(locale, { timeZone: "UTC", day: "numeric", month: "long" });
  const changes = parts.slice(1).map((part) => joined(date.format(new Date(Date.UTC(year, 0, 1 + part[0][0])))));
  const monthOf = ([day]) => MONTHS[new Date(Date.UTC(year, 0, 1 + day)).getUTCMonth()];
  const ramadan = RAMADAN[year] && [dayOf(year, RAMADAN[year].first), dayOf(year, RAMADAN[year].last) + 1];
  const steps = changes.length ? ` The line jumps by an hour on ${changes.join(" and ")}, when the clocks change.` : " There are no jumps in the line, because the clocks don’t change.";
  const label = `Sunset in ${name} through ${year}: earliest at about ${about(earliest[1])} in ${monthOf(earliest)}, latest at about ${about(latest[1])} in ${monthOf(latest)}.${steps}`;
  const marks = [[latest, "Latest", "-translate-y-full pb-2.5"], [earliest, "Earliest", "pt-2.5"]].map(([point, word, side]) => ({ key: word, left: x(point[0]), top: y(point[1]), text: `${word}: ${about(point[1])}`, side }));
  return (
    <figure className="sunset-year max-w-3xl pt-3">
      <div role="img" aria-label={label} className="relative ml-12 h-60 sm:h-64">
        {hours.map((hour) => <span key={hour} className="absolute inset-x-0 border-t border-line" style={{ top: `${y(hour)}%` }}><span className="absolute right-full -translate-y-1/2 whitespace-nowrap pr-2 text-[0.85rem] text-ink-soft">{clockLabel(hour).replace(":00", "")}</span></span>)}
        <span className="absolute inset-x-0 bg-leaf-200/45" style={{ top: `${y(SCHOOL[1])}%`, height: `${+(y(SCHOOL[0]) - y(SCHOOL[1])).toFixed(2)}%` }} />
        {ramadan && <span className="absolute inset-y-0 bg-gold-300/40" style={{ left: `${x(ramadan[0])}%`, width: `${+(x(ramadan[1]) - x(ramadan[0])).toFixed(2)}%` }} />}
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full overflow-visible" focusable="false">
          {parts.slice(1).map((part, i) => <path key={i} d={`M${x(parts[i].at(-1)[0])} ${y(parts[i].at(-1)[1])}L${x(part[0][0])} ${y(part[0][1])}`} fill="none" stroke="var(--color-mushaf-900)" strokeWidth="1.5" strokeDasharray="3 4" vectorEffect="non-scaling-stroke" />)}
          {parts.map((part, i) => <path key={i} d={`M${part.map(([day, minutes]) => `${x(day)} ${y(minutes)}`).join("L")}`} fill="none" stroke="var(--color-mushaf-900)" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />)}
        </svg>
        {marks.map(({ key, left, top: at, text, side }) => <span key={key} className="absolute" style={{ left: `${left}%`, top: `${at}%` }}><span className="absolute size-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-mushaf-900" /><span className={`absolute whitespace-nowrap text-[0.9rem] font-semibold text-mushaf-900 ${side} ${left > 80 ? "right-0" : left < 20 ? "left-0" : "-translate-x-1/2"}`}>{text}</span></span>)}
        <span className="absolute inset-0 grid grid-cols-12">{months.map((minutes, i) => <span key={MONTHS[i]} title={`Middle of ${MONTHS[i]}: sunset at about ${about(minutes)}`} className="hover:bg-mushaf-900/5" />)}</span>
      </div>
      <div aria-hidden="true" className="ml-12 mt-2 grid grid-cols-12 text-center text-[0.85rem] text-ink-soft">{MONTHS.map((month) => <span key={month}><span className="sm:hidden">{month[0]}</span><span className="hidden sm:inline">{month.slice(0, 3)}</span></span>)}</div>
      <figcaption className="mt-4 text-[0.97rem] leading-relaxed text-ink-soft">
        Sunset in {name} through {year}, by the clock on your wall.{steps}
        <span className="mt-2 flex flex-wrap gap-x-6 gap-y-1"><span className="inline-flex items-center gap-2"><span aria-hidden="true" className="h-3 w-6 rounded-sm bg-leaf-200/70" />After school, 4 to 6 pm</span>{ramadan && <span className="inline-flex items-center gap-2"><span aria-hidden="true" className="h-3 w-6 rounded-sm bg-gold-300/60" />Ramadan, expected dates</span>}</span>
      </figcaption>
    </figure>
  );
}

const When = ({ time, month }) => <><span className="block whitespace-nowrap">{time}</span><span className="block text-[0.9rem] text-ink-soft"><span className="sr-only">in </span>{month}</span></>;

/** A country: the drawing for its first city, and the earliest and latest sunset of up to six cities in a table. */
export function CountrySunsetFacts({ country, place, locale, otherwise = null }) {
  const rows = country.cities.flatMap((city) => {
    const timeZone = locationTimeZone(country, city);
    const sunset = citySunset(country.slug, city.slug, timeZone, locale);
    return sunset ? [{ city, timeZone, sunset }] : [];
  }).slice(0, 6);
  if (!rows.length) return otherwise;
  const [first] = rows;
  const more = rows.length > 2 ? " and the table has more cities" : rows.length === 2 ? ` and the table also has ${rows[1].city.name}` : "";
  return (
    <>
      <p className="max-w-3xl leading-relaxed text-ink-soft">Maghrib begins at sunset, and the hour moves with the season. The drawing shows {first.city.name}{more}. The last column is for a half-hour lesson at 4:30 pm: in the weeks when the sun sets before 5 pm, it runs into Maghrib.</p>
      <SunsetYear name={first.city.name} coordinates={CITY_COORDINATES[`${country.slug}/${first.city.slug}`]} timeZone={first.timeZone} locale={locale} />
      <div className="article-table-scroll" role="region" aria-label={`Sunset in the cities of ${place}`} tabIndex={0}><table>
        <caption className="mb-2 text-left text-ink-soft">Sunset in {first.sunset.year}, rounded to five minutes</caption>
        <thead><tr className="border-b border-line"><th scope="col" className="py-2 pr-4">City</th><th scope="col" className="py-2 pr-4">Earliest</th><th scope="col" className="py-2 pr-4 max-sm:hidden">Latest</th><th scope="col" className="py-2 pr-4">Sunset before 5 pm</th></tr></thead>
        <tbody>{rows.map(({ city, sunset }) => <tr key={city.slug} className="border-b border-line/60"><th scope="row" className="py-2 pr-4 font-semibold">{city.name}</th><td className="py-2 pr-4"><When {...sunset.earliest} /></td><td className="py-2 pr-4 max-sm:hidden"><When {...sunset.latest} /></td><td className="py-2 pr-4">{sunset.before5 ? sunset.before5.short.map(joined).join(" to ") : "Never"}</td></tr>)}</tbody>
      </table></div>
      <p className="max-w-3xl text-[0.93rem] text-ink-soft">Worked out from the position of the sun for the middle of each city. For the prayer itself, follow your local mosque’s timetable.</p>
    </>
  );
}

/** The same with a heading of its own, for the five country hubs. */
export function CountrySunset({ country, place, locale }) {
  return (
    <section aria-labelledby="hub-sunset" className="space-y-5">
      <h2 id="hub-sunset" className="text-2xl sm:text-3xl">Maghrib and lesson hours in {place}</h2>
      <CountrySunsetFacts country={country} place={place} locale={locale} />
    </section>
  );
}
