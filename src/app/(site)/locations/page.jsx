import { NavigationLink as Link } from "@/components/site/navigation-link";
import { locationImage } from "@/lib/location-image";
import { contentMetadata } from "@/lib/seo-metadata";
import { LocationDirectory } from "@/components/site/location-directory";
import { STATIC_PAGES_REVIEWED } from "@/lib/seo";
import { US_STATES, usStatePath } from "@/lib/us-states";
import { PageHero } from "@/components/site/chrome";
import { INDEXED_MARKETS, RESTORED_LOCATION_PATHS, getLocation, locationPath } from "@/lib/locations";

export const metadata = contentMetadata({ title: "Online Quran classes by country", seo_noindex: false }, { path: "/locations", description: "Browse local-time guides for online Quran lessons in the UK, USA, Canada, Australia, UAE and Europe. Check courses, fee guidance and trial options." });
export default function LocationsPage() {
  return <><PageHero immersive path="/locations" modified={STATIC_PAGES_REVIEWED} eyebrow="Learn from anywhere" title="Online Quran lesson guides by country" titleAccent="by country" intro="Choose your country, then check what a lesson time looks like on your local clock. You’ll find course options and the currency to ask for when you contact Admissions." />
    <section className="page-wrap py-16"><p className="mb-8 text-ink-soft">Browse online Quran classes by country using these practical time-zone and currency guides. Lessons are live and online only; a guide does not represent a local branch or guarantee that a specific teacher or payment option is available in every country.</p>
      <section className="mb-8 rounded-2xl border border-leaf-100 bg-leaf-50 p-5 sm:p-7" aria-labelledby="popular-market-guides">
        <h2 id="popular-market-guides" className="text-2xl">Plan lessons in your local time</h2>
        <p className="mt-2 text-ink-soft">Use these country guides to compare lesson times, then check fees and teacher availability with Admissions.</p>
        <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
          {INDEXED_MARKETS.map(getLocation).map(country => <li key={country.slug}><Link className="font-semibold text-leaf-700 underline underline-offset-4" href={locationPath(country)}>{country.name} lesson guide</Link></li>)}
          <li><a className="font-semibold text-leaf-700 underline underline-offset-4" href="#europe-lessons">Europe lesson planning</a></li>
          <li><a className="font-semibold text-leaf-700 underline underline-offset-4" href="#new-zealand-lessons">New Zealand lesson planning</a></li>
        </ul>
        <div id="europe-lessons" className="mt-6 scroll-mt-24 border-t border-leaf-100 pt-5">
          <h3 className="text-lg">Online Quran lessons across Europe</h3>
          <p className="mt-2 max-w-3xl text-ink-soft">Arrange live Quran lessons using the clock in your own city. For a recurring slot after school or work, send your city, your usual weekday and an example date with the local time. Families in Ireland or Finland should use their own local clock when comparing a time with families in Belgium, Germany or the Netherlands. Confirm the recurring time and fee currency with Admissions before enrolling.</p>
          <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
            <li><Link prefetch={false} className="font-semibold text-leaf-700 underline underline-offset-4" href="/blog/online-quran-classes-europe-time-zones">Compare European lesson times</Link></li>
            <li><Link prefetch={false} className="font-semibold text-leaf-700 underline underline-offset-4" href="/free-trial">Request a trial in your local time</Link></li>
          </ul>
        </div>
        <div id="new-zealand-lessons" className="mt-6 border-t border-leaf-100 pt-5">
          <h3 className="text-lg">Online Quran lessons for families in New Zealand</h3>
          <p className="mt-2 max-w-3xl text-ink-soft">For Auckland, Wellington or Christchurch, suggest a date and time in your local clock, such as after school or early evening. New Zealand moves between NZST and NZDT, so include the date when you ask about a recurring slot. The coordinator confirms the teacher, timetable and payment currency before enrolment.</p>
          <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
            <li><Link className="font-semibold text-leaf-700 underline underline-offset-4" href="/free-trial?country=New+Zealand&lesson_timezone=Pacific%2FAuckland">Discuss a New Zealand lesson time</Link></li>
            <li><a className="text-leaf-700 underline underline-offset-4" href="https://www.govt.nz/browse/recreation-and-the-environment/daylight-saving/">New Zealand Government daylight saving dates</a></li>
          </ul>
        </div>
      </section>
      <LocationDirectory countries={INDEXED_MARKETS.map(getLocation).map(country => { const image = locationImage(country); return { name: country.name, slug: country.slug, currency: country.currency, image: { src: image.url, alt: image.alt, variants: image.variants, avif: image.avif, width: image.width, height: image.height }, path: locationPath(country), cities: [] }; })} />
      <section id="united-states-states" className="mt-10 scroll-mt-24" aria-labelledby="united-states-states-heading"><h2 id="united-states-states-heading" className="text-2xl">United States: lessons by state</h2><p className="mt-2 text-ink-soft">Choose your state for local time-zone and trial guidance.</p><ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2">{US_STATES.map((state) => <li key={state.slug}><Link prefetch={false} className="text-leaf-700 underline underline-offset-4" href={usStatePath(state.slug)}>{state.name}, United States</Link></li>)}</ul></section>
      <section className="mt-10" aria-labelledby="more-places"><h2 id="more-places" className="text-2xl">More countries and cities</h2><p className="mt-2 text-ink-soft">Find your city to check lesson times and ask about fees.</p><ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2">{RESTORED_LOCATION_PATHS.map((path) => { const [countrySlug, citySlug] = path.split("/"); const country = getLocation(countrySlug), city = citySlug ? country?.cities.find((c) => c.slug === citySlug) : null; return country ? <li key={path}><Link className="text-leaf-700 underline underline-offset-4" href={locationPath(country, city)}>{city ? `${city.name}, ${country.name}` : country.name}</Link></li> : null; })}</ul></section>
      <details className="mt-8 text-xs text-ink-soft"><summary className="cursor-pointer py-3">About the learning imagery</summary><p>AI-generated editorial scenes illustrate Quran learning at home. They do not depict documented students, teachers or local college branches.</p></details>
    </section></>;
}
