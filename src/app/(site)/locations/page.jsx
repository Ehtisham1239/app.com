import { NavigationLink as Link } from "@/components/site/navigation-link";
import imageManifest from "@/lib/image-manifest.json";
import { placeVisual } from "@/lib/covers";
import { contentMetadata } from "@/lib/seo-metadata";
import { indexableMarketLanguages } from "@/lib/market-alternates";
import { LocationDirectory } from "@/components/site/location-directory";
import { STATIC_PAGES_REVIEWED } from "@/lib/seo";
import { AUSTRALIA_REGION_PLACES } from "@/lib/australia-regions";
import { US_STATES, usStatePath } from "@/lib/us-states";
import { PageHero } from "@/components/site/chrome";
import { INDEXED_MARKETS, LOCATIONS, getLocation, isLiveLocation, locationPath } from "@/lib/locations";

export const revalidate = 3600;

// /locations is the x-default of the hubs' hreflang set, so it carries the same set: Google ignores tags that do not point back.
export async function generateMetadata() {
  return contentMetadata({ title: "Online Quran classes by country", seo_noindex: false }, { path: "/locations", description: "Browse local-time guides for online Quran lessons in the UK, USA, Canada, Australia, UAE and Europe. Check courses, fee guidance and trial options.", languages: await indexableMarketLanguages() });
}

const LINK = "inline-flex min-h-11 items-center text-leaf-700 underline underline-offset-4";
const STRONG_LINK = `${LINK} font-semibold`;

const markets = INDEXED_MARKETS.map(getLocation).map((country) => {
  const plate = placeVisual(country);
  const asset = imageManifest.find((image) => image.url === plate.src);
  return { name: country.name, path: locationPath(country), detail: `Lessons in your local time, fees in ${country.currency}`, image: { ...plate, variants: asset?.variants, avif: asset?.avif } };
});

// Every country with the cities and Australian regions that have a page of their own, in alphabetical order.
const index = LOCATIONS.filter((country) => isLiveLocation(country, null))
  .map((country) => ({ country, cities: [...country.cities.filter((city) => isLiveLocation(country, city)), ...(country.slug === "australia" ? AUSTRALIA_REGION_PLACES : [])] }))
  .sort((a, b) => a.country.name.localeCompare(b.country.name, "en"));

const places = [
  // A city without a page of its own is found through its country: "Berlin" answers with Germany.
  ...index.map(({ country }) => ({ name: country.name, path: locationPath(country), also: country.cities.filter((city) => !isLiveLocation(country, city)).map((city) => city.name).join(" ") })),
  ...index.flatMap(({ country, cities }) => cities.map((city) => ({ name: city.name, country: country.name, path: locationPath(country, city) }))),
  ...US_STATES.map((state) => ({ name: state.name, country: "United States", path: usStatePath(state.slug) })),
];

export default function LocationsPage() {
  return (
    <>
      <PageHero board path="/locations" modified={STATIC_PAGES_REVIEWED} title="Online Quran lesson guides by country" intro="We teach online, so it doesn’t matter where you live. Choose your country to see lesson hours on your own clock, the courses and the fees." />
      <section className="page-wrap pt-10 sm:pt-14">
        <p className="mb-7 max-w-3xl text-ink-soft">Find online Quran classes by country, or type the name of your city. All lessons are live and online, and we have no local branches: these pages are here to help you pick an hour and see what it costs.</p>
        <LocationDirectory markets={markets} places={places} />
      </section>
      <section className="mt-14 border-y border-gold-300 bg-cream py-12 sm:py-14" aria-labelledby="popular-market-guides">
        <div className="page-wrap">
          <h2 id="popular-market-guides" className="text-2xl sm:text-3xl">Plan lessons in your local time</h2>
          <p className="mt-2 max-w-3xl text-ink-soft">These are the countries we have written the most about.</p>
          <ul className="mt-3 flex flex-wrap gap-x-6">
            {INDEXED_MARKETS.map(getLocation).map((country) => <li key={country.slug}><Link className={STRONG_LINK} href={locationPath(country)}>{country.name}</Link></li>)}
            <li><a className={STRONG_LINK} href="#europe-lessons">Europe</a></li>
            <li><a className={STRONG_LINK} href="#new-zealand-lessons">New Zealand</a></li>
          </ul>
          <div className="mt-8 grid gap-x-12 gap-y-9 lg:grid-cols-2">
            <div id="europe-lessons" className="scroll-mt-28 border-t-2 border-gold-400 pt-4">
              <h3 className="text-xl font-bold text-mushaf-900">Online Quran lessons across Europe</h3>
              <p className="mt-2 text-ink-soft">Tell us your city, the weekday and the hour on your own clock, and we book the lesson that way. Ireland is an hour behind Belgium, Germany and the Netherlands, and Finland is an hour ahead, so always go by where you live. Outside the UK, fees in Europe are quoted in US dollars, and Admissions confirms yours before you enrol.</p>
              <ul className="mt-2 flex flex-wrap gap-x-6">
                <li><Link prefetch={false} className={STRONG_LINK} href="/blog/online-quran-classes-europe-time-zones">Compare European lesson times</Link></li>
                <li><Link prefetch={false} className={STRONG_LINK} href="/free-trial">Register for a free trial</Link></li>
              </ul>
            </div>
            <div id="new-zealand-lessons" className="scroll-mt-28 border-t-2 border-gold-400 pt-4">
              <h3 className="text-xl font-bold text-mushaf-900">Online Quran lessons for families in New Zealand</h3>
              <p className="mt-2 text-ink-soft">Auckland, Wellington and Christchurch are among the first places to reach each new day, so give us the date as well as the hour. New Zealand moves between NZST and NZDT, and we agree the lesson on your clock so that it stays put. The coordinator confirms the teacher, the days and the fee before you enrol.</p>
              <ul className="mt-2 flex flex-wrap gap-x-6">
                <li><Link className={STRONG_LINK} href="/free-trial?country=New+Zealand&lesson_timezone=Pacific%2FAuckland">Register from New Zealand</Link></li>
                <li><a className={LINK} href="https://www.govt.nz/browse/recreation-and-the-environment/daylight-saving/">New Zealand Government daylight saving dates</a></li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      <section id="united-states-states" className="page-wrap scroll-mt-24 pt-12 sm:pt-14" aria-labelledby="united-states-states-heading">
        <h2 id="united-states-states-heading" className="text-2xl sm:text-3xl">United States: lessons by state</h2>
        <p className="mt-2 text-ink-soft">Each state page shows which clock the state keeps and the hours that suit a lesson there.</p>
        <ul className="mt-3 grid grid-cols-2 gap-x-8 sm:grid-cols-3 lg:grid-cols-5">{US_STATES.map((state) => <li key={state.slug}><Link prefetch={false} className={LINK} href={usStatePath(state.slug)}>{state.name}</Link></li>)}</ul>
      </section>
      <section className="page-wrap pt-12 sm:pt-14" aria-labelledby="more-places">
        <h2 id="more-places" className="text-2xl sm:text-3xl">More countries and cities</h2>
        <p className="mt-2 text-ink-soft">Every country and city we have a page for.</p>
        <dl className="mt-5 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
          {index.map(({ country, cities }) => (
            <div key={country.slug} className="border-t border-line-strong py-2">
              <dt><Link prefetch={false} className="inline-flex min-h-11 items-center font-bold text-mushaf-900 underline decoration-gold-400 underline-offset-4" href={locationPath(country)}>{country.name}</Link></dt>
              {cities.length > 0 && <dd className="flex flex-wrap gap-x-5">{cities.map((city) => <Link key={city.slug} prefetch={false} className={LINK} href={locationPath(country, city)}>{city.name}</Link>)}</dd>}
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}
