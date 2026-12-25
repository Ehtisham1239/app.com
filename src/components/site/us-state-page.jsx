import { NavigationLink as Link } from "@/components/site/navigation-link";
import { PageHero } from "@/components/site/chrome";
import { ContentImage } from "@/components/site/content-image";
import { FaqList } from "@/components/site/sections";
import { SITE_URL } from "@/lib/config";
import { getLocation, locationBreadcrumbs, locationPath } from "@/lib/locations";
import { cleanHtml } from "@/lib/sanitize";
import { breadcrumbSchema, faqSchema, locationServiceSchema, safeJsonLd } from "@/lib/seo";
import { getPage } from "@/lib/site-data";
import { US_STATES, splitStateBody, usStatePath, usStatePlace } from "@/lib/us-states";

export const US_STATE_IMAGE = { url: "/images/learning/usa-online-quran-learning-r2-1200.webp", alt: "Child and parent reviewing a beginner Arabic workbook beside a laptop at home" };

export async function UsStatePage({ state }) {
  const country = getLocation("united-states");
  const place = usStatePlace(state);
  const path = usStatePath(state.slug);
  const cms = await getPage(`locations-united-states-${state.slug}`);
  const { sections, faq } = splitStateBody(cleanHtml(cms?.body_html || state.body));
  const breadcrumbs = locationBreadcrumbs(country, place);
  const trialHref = `/free-trial?${new URLSearchParams({ country: country.name, currency: country.currency })}`;
  return <div lang="en-US">
    {faq && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(faqSchema(faq.faqs)) }} />}
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbSchema(breadcrumbs, SITE_URL)) }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(locationServiceSchema({ country, city: place, placeName: `${state.name}, ${country.name}`, url: `${SITE_URL}${path}`, siteUrl: SITE_URL })) }} />
    <PageHero path={path} eyebrow={`Live online Quran learning · ${state.name}`} title={cms?.title || state.title} intro={cms?.excerpt || state.intro} visual={<ContentImage src={cms?.cover_url || US_STATE_IMAGE.url} alt={cms?.cover_url ? cms.cover_alt || state.title : US_STATE_IMAGE.alt} priority sizes="(max-width: 1023px) 90vw, 600px" className="aspect-[3/2] w-full object-cover" />}>
      <div className="mt-6 flex flex-wrap items-center gap-3"><Link className="btn btn-gold" href={trialHref}>Request your 3-day free trial</Link><a className="btn btn-outline-light" href="tel:+17869645678">Call our US team · +1 (786) 964-5678</a></div>
      <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-soft">No card needed. The Weekend plan does not include a free trial.</p>
    </PageHero>
    <section className="page-wrap space-y-8 py-10 sm:py-14">
      <nav aria-label="Breadcrumb" className="flex flex-wrap gap-2 text-sm text-leaf-700">{breadcrumbs.map((item, index) => <span key={item.path} className="inline-flex gap-2">{index > 0 && <span aria-hidden="true">/</span>}{index === breadcrumbs.length - 1 ? <span aria-current="page">{item.name}</span> : <Link href={item.path} prefetch={false}>{item.name}</Link>}</span>)}</nav>
      {sections.map((html, index) => <article key={index} className="surface prose-oqc max-w-none p-6 sm:p-8" dangerouslySetInnerHTML={{ __html: html }} />)}
      {faq && <section aria-labelledby="state-questions" className="space-y-5"><h2 id="state-questions" className="text-2xl">{faq.title}</h2>{faq.lead && <div className="prose-oqc" dangerouslySetInnerHTML={{ __html: faq.lead }} />}<FaqList faqs={faq.faqs} defaultOpen={-1} /></section>}
      <div className="rounded-3xl border border-leaf-100 border-t-4 border-t-gold-400 bg-gradient-to-br from-leaf-50 to-gold-50 p-7 text-mushaf-900"><h2 className="text-2xl text-mushaf-900">Start learning from home in {state.name}</h2><p className="mt-3 text-mushaf-900/80">{state.closing}</p><div className="mt-5 flex flex-wrap items-center gap-3"><Link className="btn btn-gold" href={trialHref}>Request a 3-day free trial</Link><Link className="btn btn-outline" href="/courses">View all courses</Link></div></div>
      <nav aria-labelledby="other-states" className="surface p-6"><h2 id="other-states" className="text-xl">Other US state pages</h2><ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2">{[{ name: "United States", path: locationPath(country) }, ...US_STATES.filter((other) => other.slug !== state.slug).map((other) => ({ name: other.name, path: usStatePath(other.slug) })), { name: "All featured states", path: "/usa-quran-classes/states" }].map((item) => <li key={item.path}><Link prefetch={false} className="inline-flex min-h-11 items-center text-leaf-700 underline underline-offset-4" href={item.path}>{item.name}</Link></li>)}</ul></nav>
    </section>
  </div>;
}
