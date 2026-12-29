import { Fragment } from "react";
import { NavigationLink as Link } from "@/components/site/navigation-link";
import { PageHero } from "@/components/site/chrome";
import { ContentImage } from "@/components/site/content-image";
import { PlaceClock } from "@/components/site/place-clock";
import { SunsetYear } from "@/components/site/sunset-year";
import { FaqList } from "@/components/site/sections";
import { SITE_URL } from "@/lib/config";
import { ownPlacePicture } from "@/lib/covers";
import { getLocation, locationBreadcrumbs, locationPath } from "@/lib/locations";
import { cleanHtml } from "@/lib/sanitize";
import { breadcrumbSchema, faqSchema, locationServiceSchema, safeJsonLd } from "@/lib/seo";
import { getPage } from "@/lib/site-data";
import { US_STATES, splitStateBody, usStatePath, usStatePlace } from "@/lib/us-states";

// Indiana and Tennessee each keep two clocks; every other state here is shown under its own name.
const SPLIT_STATES = {
  indiana: [{ name: "Indianapolis", timezone: "America/Indiana/Indianapolis" }, { name: "Gary", timezone: "America/Chicago" }],
  tennessee: [{ name: "Knoxville", timezone: "America/New_York" }, { name: "Nashville", timezone: "America/Chicago" }],
};

// The largest city of the two states that are open to search (GeoNames coordinates, as in city-coordinates.js).
const STATE_SUNSET = { maryland: { name: "Baltimore", coordinates: [39.29, -76.61] }, massachusetts: { name: "Boston", coordinates: [42.36, -71.06] } };

export async function UsStatePage({ state }) {
  const country = getLocation("united-states");
  const place = usStatePlace(state);
  const path = usStatePath(state.slug);
  const cms = await getPage(`locations-united-states-${state.slug}`);
  const { sections, faq } = splitStateBody(cleanHtml(cms?.body_html || state.body));
  const breadcrumbs = locationBreadcrumbs(country, place);
  const picture = ownPlacePicture(cms, country);
  const trialHref = `/free-trial?${new URLSearchParams({ country: country.name, currency: country.currency })}`;
  // The drawing belongs under the section that plans lessons around Maghrib.
  const sunset = STATE_SUNSET[state.slug], sunsetAfter = sections.findIndex((html) => /Maghrib/.test(html));
  return <div lang="en-US">
    {faq && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(faqSchema(faq.faqs)) }} />}
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbSchema(breadcrumbs, SITE_URL)) }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(locationServiceSchema({ country, city: place, placeName: `${state.name}, ${country.name}`, url: `${SITE_URL}${path}`, siteUrl: SITE_URL, description: cms?.excerpt || state.intro })) }} />
    <PageHero path={path} mainEntity={`${SITE_URL}${path}#service`} title={cms?.title || state.title} intro={cms?.excerpt || state.intro} visual={picture ? <ContentImage src={picture.src} alt={picture.alt || state.title} priority sizes="(max-width: 1023px) 90vw, 600px" className="aspect-[3/2] w-full object-cover" /> : <PlaceClock places={SPLIT_STATES[state.slug] ?? [state]} />}>
      <div className="mt-6 flex flex-wrap items-center gap-3"><Link className="btn btn-gold" href={trialHref}>Register for free</Link><a className="btn btn-outline-light" href="tel:+17869645678">Call our US team: +1 (786) 964-5678</a></div>
      <p className="mt-3 max-w-xl text-[0.97rem] leading-relaxed text-ink-soft">Three days free, and no card needed. Only the Weekend plan has no free trial.</p>
    </PageHero>
    <section className="page-wrap space-y-10 py-8 sm:py-12">
      <nav aria-label="Breadcrumb" className="flex flex-wrap gap-2 text-[0.95rem] text-leaf-700">{breadcrumbs.map((item, index) => <span key={item.path} className="inline-flex gap-2">{index > 0 && <span aria-hidden="true">/</span>}{index === breadcrumbs.length - 1 ? <span aria-current="page">{item.name}</span> : <Link href={item.path} prefetch={false}>{item.name}</Link>}</span>)}</nav>
      {sections.map((html, index) => <Fragment key={index}><article className="prose-oqc" dangerouslySetInnerHTML={{ __html: html }} />{sunset && index === sunsetAfter && <SunsetYear name={sunset.name} coordinates={sunset.coordinates} timeZone={state.timezone} locale="en-US" />}</Fragment>)}
      {faq && <section aria-labelledby="state-questions" className="space-y-5"><h2 id="state-questions" className="text-2xl sm:text-3xl">{faq.title}</h2>{faq.lead && <div className="prose-oqc" dangerouslySetInnerHTML={{ __html: faq.lead }} />}<FaqList faqs={faq.faqs} defaultOpen={-1} /></section>}
      <div className="board rounded-2xl px-6 py-9 sm:px-10 sm:py-12"><h2 className="text-3xl text-white">Start learning from home in {state.name}</h2><p className="mt-3 max-w-2xl text-white/85">Tell us the learner’s age, your city and the hours that suit you. Admissions looks for a teacher who is free then and writes back to you.</p><div className="mt-5 flex flex-wrap items-center gap-3"><Link className="btn btn-gold" href={trialHref}>Register for free</Link><Link className="btn btn-outline" href="/courses">See the courses</Link></div><p className="mt-5 text-white/85">You can <Link className="font-semibold underline underline-offset-4" href="/teachers" prefetch={false}>meet the teachers</Link> and read <Link className="font-semibold underline underline-offset-4" href="/reviews" prefetch={false}>reviews by families</Link> first.</p></div>
      <nav aria-labelledby="other-states" className="border-t border-gold-300 pt-8"><h2 id="other-states" className="text-2xl">Other US state pages</h2><ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2">{[{ name: "United States", path: locationPath(country) }, ...US_STATES.filter((other) => other.slug !== state.slug).map((other) => ({ name: other.name, path: usStatePath(other.slug) })), { name: "All featured states", path: "/usa-quran-classes/states" }].map((item) => <li key={item.path}><Link prefetch={false} className="inline-flex min-h-11 items-center text-leaf-700 underline underline-offset-4" href={item.path}>{item.name}</Link></li>)}</ul></nav>
    </section>
  </div>;
}
