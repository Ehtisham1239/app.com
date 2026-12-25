import { NavigationLink as Link } from "@/components/site/navigation-link";
import imageManifest from "@/lib/image-manifest.json";
import { placeVisual } from "@/lib/covers";
import { contentMetadata } from "@/lib/seo-metadata";
import { LocationDirectory } from "@/components/site/location-directory";
import { STATIC_PAGES_REVIEWED } from "@/lib/seo";
import { US_STATES, usStatePath } from "@/lib/us-states";
import { PageHero } from "@/components/site/chrome";
import { INDEXED_MARKETS, LOCATIONS, getLocation, isCityState, isLiveLocation, locationPath } from "@/lib/locations";

export const metadata = contentMetadata({ title: "Online Quran classes by country", seo_noindex: false }, { path: "/locations", description: "Browse local-time guides for online Quran lessons in the UK, USA, Canada, Australia, UAE and Europe. Check courses, fee guidance and trial options." });

const LINK = "inline-flex min-h-11 items-center text-leaf-700 underline underline-offset-4";
const STRONG_LINK = `${LINK} font-semibold`;

const markets = INDEXED_MARKETS.map(getLocation).map((country) => {
  const plate = placeVisual(country);
  const asset = imageManifest.find((image) => image.url === plate.src);
  return { name: country.name, path: locationPath(country), detail: `Lessons in your local time, fees in ${country.currency}`, image: { ...plate, variants: asset?.variants, avif: asset?.avif } };
});

// Every country with the cities that have a page of their own, in alphabetical order.
const index = LOCATIONS.filter((country) => isLiveLocation(country, null))
  .map((country) => ({ country, cities: country.cities.filter((city) => isLiveLocation(country, city)) }))
  .sort((a, b) => a.country.name.localeCompare(b.country.name, "en"));

const places = [
  ...index.map(({ country }) => ({ name: country.name, path: locationPath(country) })),
  ...index.flatMap(({ country, cities }) => cities.filter((city) => !isCityState(country, city)).map((city) => ({ name: city.name, country: country.name, path: locationPath(country, city) }))),
  ...US_STATES.map((state) => ({ name: state.name, country: "United States", path: usStatePath(state.slug) })),
];

export default function LocationsPage() {
  return (
    <>
      <PageHero board path="/locations" modified={STATIC_PAGES_REVIEWED} title="Online Quran lesson guides by country" intro="Choose your country, then check what a lesson time looks like on your local clock. You’ll find course options and the currency to ask for when you contact Admissions." />
      <section className="page-wrap pt-10 sm:pt-14">
        <p className="mb-7 max-w-3xl text-ink-soft">Browse online Quran classes by country using these practical time-zone and currency guides. Lessons are live and online only; a guide does not represent a local branch or guarantee that a specific teacher or payment option is available in every country.</p>
        <LocationDirectory markets={markets} places={places} />
      </section>
      <section className="mt-14 border-y border-gold-300 bg-cream py-12 sm:py-14" aria-labelledby="popular-market-guides">
        <div className="page-wrap">
          <h2 id="popular-market-guides" className="text-2xl sm:text-3xl">Plan lessons in your local time</h2>
          <p className="mt-2 max-w-3xl text-ink-soft">Use these country guides to compare lesson times, then check fees and teacher availability with Admissions.</p>
          <ul className="mt-3 flex flex-wrap gap-x-6">
            {INDEXED_MARKETS.map(getLocation).map((country) => <li key={country.slug}><Link className={STRONG_LINK} href={locationPath(country)}>{country.name} lesson guide</Link></li>)}
            <li><a className={STRONG_LINK} href="#europe-lessons">Europe lesson planning</a></li>
            <li><a className={STRONG_LINK} href="#new-zealand-lessons">New Zealand lesson planning</a></li>
          </ul>
          <div className="mt-8 grid gap-x-12 gap-y-9 lg:grid-cols-2">
            <div id="europe-lessons" className="scroll-mt-28 border-t-2 border-gold-400 pt-4">
              <h3 className="text-xl font-bold text-mushaf-900">Online Quran lessons across Europe</h3>
              <p className="mt-2 text-ink-soft">Arrange live Quran lessons using the clock in your own city. For a recurring slot after school or work, send your city, your usual weekday and an example date with the local time. Families in Ireland or Finland should use their own local clock when comparing a time with families in Belgium, Germany or the Netherlands. Confirm the recurring time and fee currency with Admissions before enrolling.</p>
              <ul className="mt-2 flex flex-wrap gap-x-6">
                <li><Link prefetch={false} className={STRONG_LINK} href="/blog/online-quran-classes-europe-time-zones">Compare European lesson times</Link></li>
                <li><Link prefetch={false} className={STRONG_LINK} href="/free-trial">Request a trial in your local time</Link></li>
              </ul>
            </div>
            <div id="new-zealand-lessons" className="scroll-mt-28 border-t-2 border-gold-400 pt-4">
              <h3 className="text-xl font-bold text-mushaf-900">Online Quran lessons for families in New Zealand</h3>
              <p className="mt-2 text-ink-soft">For Auckland, Wellington or Christchurch, suggest a date and time in your local clock, such as after school or early evening. New Zealand moves between NZST and NZDT, so include the date when you ask about a recurring slot. The coordinator confirms the teacher, timetable and payment currency before enrolment.</p>
              <ul className="mt-2 flex flex-wrap gap-x-6">
                <li><Link className={STRONG_LINK} href="/free-trial?country=New+Zealand&lesson_timezone=Pacific%2FAuckland">Discuss a New Zealand lesson time</Link></li>
                <li><a className={LINK} href="https://www.govt.nz/browse/recreation-and-the-environment/daylight-saving/">New Zealand Government daylight saving dates</a></li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      <section id="united-states-states" className="page-wrap scroll-mt-24 pt-12 sm:pt-14" aria-labelledby="united-states-states-heading">
        <h2 id="united-states-states-heading" className="text-2xl sm:text-3xl">United States: lessons by state</h2>
        <p className="mt-2 text-ink-soft">Choose your state for local time-zone and trial guidance.</p>
        <ul className="mt-3 grid grid-cols-2 gap-x-8 sm:grid-cols-3 lg:grid-cols-5">{US_STATES.map((state) => <li key={state.slug}><Link prefetch={false} className={LINK} href={usStatePath(state.slug)}>{state.name}</Link></li>)}</ul>
      </section>
      <section className="page-wrap pt-12 sm:pt-14" aria-labelledby="more-places">
        <h2 id="more-places" className="text-2xl sm:text-3xl">More countries and cities</h2>
        <p className="mt-2 text-ink-soft">Find your city to check lesson times and ask about fees.</p>
        <dl className="mt-5 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
          {index.map(({ country, cities }) => (
            <div key={country.slug} className="border-t border-line-strong py-2">
              <dt><Link prefetch={false} className="inline-flex min-h-11 items-center font-bold text-mushaf-900 underline decoration-gold-400 underline-offset-4" href={locationPath(country)}>{country.name}</Link></dt>
              {cities.length > 0 && <dd className="flex flex-wrap gap-x-5">{cities.map((city) => <Link key={city.slug} prefetch={false} className={LINK} href={locationPath(country, city)}>{isCityState(country, city) ? "City guide" : city.name}</Link>)}</dd>}
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}
