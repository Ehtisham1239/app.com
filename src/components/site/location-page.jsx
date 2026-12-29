import { AustraliaWhatsApp } from "./australia-contact";
import { OfficialProfileLinks } from "./social-links";
import { AUSTRALIA_REGIONS, australiaRegionPath } from "@/lib/australia-regions";
import { MARKET_ARTICLES, MARKET_GUIDES, UK_CITY_BOOKING_TIPS, UK_CITY_GUIDES, familySources } from "@/lib/market-guides";
import { UK_HUB, ukHubFaqs } from "@/lib/uk-hub";
import { COUNTRY_HUBS } from "@/lib/country-hubs";
import { feeAnswer, feeTable } from "@/lib/fee-answer";
import { trustpilotUrl } from "@/lib/reviews-button";
import { CountryLanding } from "./country-landing";
import { SEARCH_INTENTS } from "@/lib/search-intent";
import { ContentImage } from "@/components/site/content-image";
import { NavigationLink as Link } from "@/components/site/navigation-link";
import { LocationSchedule } from "./location-schedule";
import { LocationTimeFacts } from "./location-time-facts";
import { LocationRelated } from "./location-related";
import { schedulingLocations } from "@/lib/location-schedule";
import { breadcrumbSchema, safeJsonLd, faqSchema, locationServiceSchema } from "@/lib/seo";
import { SITE_URL } from "@/lib/config";
import { PageHero, UK_ADMISSIONS } from "@/components/site/chrome";
import { admissionsForCountry, trialWhatsAppHref } from "@/lib/admissions-contacts";
import { MessageCircle } from "@/components/site/icons";
import { FaqList } from "@/components/site/sections";
import { ALL_POSTS_LIMIT, getPosts, getQuranCourses, getPage, getPlans, getSettings, getTeachers, getTestimonials } from "@/lib/site-data";
import { countryArticles } from "@/lib/article-resources";
import { TopicArticles } from "@/components/site/topic-articles";
import { locationPath, locationCmsSlug, locationBreadcrumbs, locationLocale, locationSearchIntro, locationHeading, countryInName } from "@/lib/locations";
import { ownPlacePicture } from "@/lib/covers";
import { PlaceClock } from "@/components/site/place-clock";
import { CountrySunset } from "@/components/site/sunset-year";
import { cityQuestions } from "@/lib/city-questions";
import { citySunset } from "@/lib/sunset";
import { cleanHtml } from "@/lib/sanitize";
import { formatMoney } from "@/lib/format";
import { convertMinor, getUsdRates } from "@/lib/fx";
import { lessonFact, TRIAL_FACT } from "@/lib/key-facts";

const US_CITY_STATES = {
  "new-york": "New York", "los-angeles": "California", chicago: "Illinois", houston: "Texas", dallas: "Texas",
};

// US pages with a guide of their own that are open to search. The other states stay in the directory (AGENTS.md, 25 Dec 2026).
const US_LOCAL_PAGES = [
  ...["new-york", "chicago", "houston", "dallas", "los-angeles"].map((slug) => [slug.replace(/(^|-)([a-z])/g, (_, gap, letter) => (gap ? " " : "") + letter.toUpperCase()), `/locations/united-states/${slug}`]),
  ["Maryland", "/locations/united-states/maryland"],
  ["Massachusetts", "/locations/united-states/massachusetts"],
];

export async function LocationPage({ country, city }) {
  const isAustralia = country.slug === "australia";
  const region = isAustralia && city ? AUSTRALIA_REGIONS.find((item) => item.citySlug === city.slug) : null;
  const guide = !city ? MARKET_GUIDES[country.slug] : null;
  const article = !city ? MARKET_ARTICLES[country.slug] : null;
  // Country landing sections on the five indexed hubs; city pages keep the standard layout.
  const hub = !city ? COUNTRY_HUBS[country.slug] || null : null;
  const [courses, plans, cms, fx, teachers, settings, testimonials, posts] = await Promise.all([getQuranCourses(), getPlans(), getPage(locationCmsSlug(country, city)), getUsdRates(), hub ? getTeachers() : [], hub || isAustralia ? getSettings() : {}, hub ? getTestimonials() : [], hub ? getPosts(ALL_POSTS_LIMIT) : []]);
  const query = new URLSearchParams({ country: country.name, currency: country.currency, ...(city ? { city: city.name } : {}) });
  const breadcrumbs = locationBreadcrumbs(country, city);
  const places = schedulingLocations(country, city);
  const picture = ownPlacePicture(cms, country);
  const zones = [...new Set(places.map(p => p.timezone))];
  const amounts = plans.filter(p => p.billing_period === "monthly").flatMap(p => (p.prices || []).filter(p => p.currency === country.currency).map(p => p.amount_minor));
  const lowest = amounts.length ? Math.min(...amounts) : null;
  // Without an approved local price, show the lowest USD package converted at the latest available reference rate, marked as approximate.
  const usd = plans.filter(p => p.billing_period === "monthly").flatMap(p => (p.prices || []).filter(x => x.currency === "USD").map(x => x.amount_minor));
  const lowestUsd = usd.length ? Math.min(...usd) : null;
  const approx = lowest === null && lowestUsd !== null && country.currency !== "USD" ? convertMinor(lowestUsd, "USD", country.currency, fx) : null;
  // One live fee answer in the local currency, shown in the fee box and the FAQ.
  const localFee = hub ? feeAnswer(plans, fx, hub.currency, hub.place) : null;
  const hubFee = localFee && { question: hub.feeQuestion, answer: localFee.answer, table: feeTable(plans, fx, hub.currency) };
  const cityGuide = country.slug === "united-kingdom" && city ? UK_CITY_GUIDES[city.slug] || null : null;
  // A city page answers with its own sunsets. Fees, the trial and joining are the same everywhere; they are in the facts above and the fee box.
  const faqs = city ? [
    ...cityQuestions(city.name, citySunset(country.slug, city.slug, city.timezone || country.timezone, locationLocale(country).replace("_", "-"))),
    { question: `How do I start lessons from ${city.name}?`, answer: `Send the trial form with what the learner can read and the hours that suit you, as the clock shows them in ${city.name}. The coordinator finds a teacher who is free then and sends you the link to the video class. A laptop, tablet or phone with a camera and a microphone is enough.` },
    ...(cityGuide?.faqs || []),
  ] : [
    { question: `How do I arrange Quran lessons in ${countryInName(country)}?`, answer: `Send the trial form with what the learner can read and the hours that suit you. ${zones.length > 1 ? `Choose your city in the planner on this page, because ${countryInName(country)} has more than one time zone.` : `Give the times on your own clock; the planner on this page allows for any clock change on the date you choose.`} The coordinator looks for a teacher who is free then and agrees the lesson with you.` },
    { question: country.slug === "united-kingdom" ? UK_HUB.feeQuestion : hub?.feeQuestion || `What are the fees in ${country.currency}?`, answer: hubFee ? hubFee.answer : lowest !== null ? `Monthly plans start at ${formatMoney(lowest, country.currency)}. The price depends on the plan and on how many lessons you take a week. Every lesson is 30 minutes and one-to-one.` : approx !== null ? `Monthly plans start at ${formatMoney(lowestUsd, "USD")}, about ${formatMoney(approx, country.currency)} at the latest available exchange rate. That second figure is a guide; the coordinator confirms your fee and the currency you pay in before you enrol.` : `Ask the coordinator for a quote in ${country.currency}.` },
    { question: `How do I join a lesson from ${countryInName(country)}?`, answer: `From home, on a laptop, tablet or phone with a camera and microphone. Before the first lesson the coordinator agrees the time in ${countryInName(country)} with you and sends the link to the video class.` },
    { question: country.slug === "united-states" ? "Which USA packages include a 3-day free trial?" : "Is the 3-day free trial available on every plan?", answer: country.slug === "united-states" ? "A 3-day free trial is available with Package 1, Package 2, Package 3, Package 4 and Leisure. The Weekend plan does not include a free trial. No card is needed." : "On every plan except the Weekend plan. You get 3 days of live lessons with a teacher, and no card is needed." },
    // Country hubs: answer the "near me" and Tajweed/Hifz searches Search Console shows, without claiming a local branch.
      { question: `Can I find Quran classes near me in ${countryInName(country)}?`, answer: `You don’t need to travel. We teach online only, so a learner anywhere in ${countryInName(country)} has live lessons at home with their own teacher. Choose your city in the planner and the lesson is booked in your local time.` },
      { question: `Are Tajweed and Hifz lessons available in ${countryInName(country)}?`, answer: `Yes, online. Tajweed is taught inside the Quran reading and Hifz lessons: the teacher stops you at the word, says it correctly and you read it again. In Hifz you learn new verses and keep revising the old ones. Tell us what the learner can read now and we will suggest where to begin.` },
    ...(country.slug === "united-kingdom" ? ukHubFaqs() : []),
    ...(hub?.faqs ? hub.faqs() : []),
  ];
  const trustpilotProfile = trustpilotUrl(settings?.["site.social"]?.trustpilot) || "https://www.trustpilot.com/review/onlinequrancollege.com";
  const title = locationHeading(country, city, cms?.title);
  const intro = (!city && SEARCH_INTENTS[locationPath(country)]?.intro) || locationSearchIntro(country, city);
  const isUK = country.slug === "united-kingdom";
  const bookingTip = isUK && city ? UK_CITY_BOOKING_TIPS[city.slug] : null;
  // City text approved for search (CMS: seo_noindex false) is the page's own content, so it is shown in full near the top.
  const localGuide = city && cms?.seo_noindex === false ? cms.body_html : null;
  return <div lang={locationLocale(country).replace("_", "-")}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(faqSchema(faqs)) }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbSchema(breadcrumbs, SITE_URL)) }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(locationServiceSchema({ country, city, placeName: city ? `${city.name}, ${country.name}` : countryInName(country), url: `${SITE_URL}${locationPath(country, city)}`, siteUrl: SITE_URL, description: intro })) }} />
    <PageHero path={locationPath(country, city)} mainEntity={`${SITE_URL}${locationPath(country, city)}#service`} title={title} intro={intro} visual={picture ? <ContentImage src={picture.src} alt={picture.alt} priority sizes="(max-width: 1023px) 90vw, 600px" className="aspect-[3/2] w-full object-cover" /> : <PlaceClock places={places} />}><div className="mt-6 flex flex-wrap items-center gap-3"><Link className="btn btn-gold" href={`/free-trial?${query}`}>Register for free</Link>{!isAustralia && <a className="btn btn-primary" data-cta-placement="location_hero_whatsapp" href={trialWhatsAppHref(admissionsForCountry(country.slug), city ? `${city.name}, ${country.name}` : country.name)} target="_blank" rel="noopener noreferrer"><MessageCircle className="size-5" aria-hidden="true" />WhatsApp us now</a>}</div><p className="mt-3 max-w-xl text-[0.97rem] leading-relaxed text-ink-soft">{country.slug === "united-states" ? "3-day free trial with Packages 1 to 4 and Leisure, and no card is needed. Only the Weekend plan is excluded." : "3-day free trial, and no card is needed. Only the Weekend plan is excluded."}</p>{country.slug === "united-states" && <div className="mt-4 flex flex-wrap items-center gap-3"><a className="btn btn-outline-light" href="tel:+17869645678">Call our US team · +1 (786) 964-5678</a><Link className="font-semibold text-leaf-700 underline underline-offset-4" href="/contact">Can’t call? Write to us</Link></div>}{isUK && <a className="btn btn-outline-light mt-4" href={`tel:${UK_ADMISSIONS.phone}`}>Call our UK team: {UK_ADMISSIONS.display}</a>}{isAustralia && <div className="mt-4"><AustraliaWhatsApp /></div>}</PageHero>
    <section className="page-wrap space-y-12 py-8 sm:space-y-14 sm:py-12">
      <nav aria-label="Breadcrumb" className="flex flex-wrap gap-2 text-[0.95rem] text-leaf-700">{breadcrumbs.map((item, index) => <span key={item.path} className="inline-flex gap-2">{index > 0 && <span aria-hidden="true">/</span>}{index === breadcrumbs.length - 1 ? <span aria-current="page">{item.name}</span> : <Link href={item.path} prefetch={item.path === "/" ? false : undefined}>{item.name}</Link>}</span>)}</nav>
      <dl className="grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">{[
        ["Your local clock", zones.length === 1 ? `${places[0].name} time` : `${zones.length} time zones, all in the planner below`],
        ["Monthly fees", lowest !== null ? `From ${formatMoney(lowest, country.currency)}` : approx !== null ? `From ≈ ${formatMoney(approx, country.currency)} (approx.)` : `Ask for a quote in ${country.currency}`],
        ["Lessons", `${lessonFact(plans)}, online`],
        ["Free trial", TRIAL_FACT],
      ].map(([label, value]) => <div key={label} className="border-t-2 border-gold-400 pt-3"><dt className="text-ink-soft">{label}</dt><dd className="mt-1 text-[1.12rem] font-bold text-mushaf-900">{value}</dd></div>)}</dl>
      {(hub || city) && (
        <nav aria-label="Plan your Quran lessons" className="flex flex-wrap gap-x-7 gap-y-3 font-semibold text-leaf-700">
          <a href="#schedule-title" className="underline underline-offset-4">Check lesson times</a>
          <a href={hubFee ? "#hub-fee" : "#local-fees"} className="underline underline-offset-4">{country.currency === "AUD" ? "Monthly fee estimates in AUD" : `Monthly fees in ${country.currency}`}</a>
          <a href="#local-courses" className="underline underline-offset-4">Compare Quran courses</a>
          {isAustralia && <a href="#australia-local-guide" className="underline underline-offset-4">{city ? "State and fee guide" : "States, territories and cities"}</a>}
          {country.slug === "united-states" ? <a href={city ? "/locations/united-states#us-states" : "#us-states"} className="underline underline-offset-4">Find online Quran classes by US city and state</a> : article && <Link href={article.path} prefetch={false} className="underline underline-offset-4">{article.label}</Link>}
        </nav>
      )}
      {country.slug === "united-states" && !city && (
        <section id="us-states" aria-labelledby="us-states-heading" className="scroll-mt-24">
          <h2 id="us-states-heading" className="text-2xl sm:text-3xl">Quran classes by US city and state</h2>
          <p className="mt-3 max-w-3xl text-ink-soft">Each of these pages has lesson hours, sunset times and 2027 school dates for that place.</p>
          <ul className="mt-5 grid grid-cols-2 gap-x-8 sm:grid-cols-3 lg:grid-cols-4">
            {US_LOCAL_PAGES.map(([name, path]) => <li key={path}><Link href={path} prefetch={false} className="inline-flex min-h-11 items-center font-semibold text-leaf-700 underline underline-offset-4">{name}</Link></li>)}
          </ul>
          <p className="mt-3 text-ink-soft">Living somewhere else? See <Link href="/usa-quran-classes/states" prefetch={false} className="font-semibold text-leaf-700 underline underline-offset-4">all the states we have a page for</Link>, or start with <Link href="/usa-quran-classes" prefetch={false} className="font-semibold text-leaf-700 underline underline-offset-4">Quran classes for US families</Link>.</p>
        </section>
      )}
      <LocationSchedule countryName={country.name} currency={country.currency} places={places} />
      {isAustralia && (
        <section aria-labelledby="australia-local-guide" className="space-y-4">
          <h2 id="australia-local-guide" className="scroll-mt-24 text-2xl sm:text-3xl">{region ? `Planning lessons in ${region.name}` : "Choose a state or territory"}</h2>
          {region ? (
            <>
              <p className="max-w-3xl leading-relaxed text-ink-soft">{region.tip}</p>
              <Link href={australiaRegionPath(region.slug)} prefetch={false} className="font-semibold text-leaf-700 underline underline-offset-4">Read the {region.name} lesson guide</Link>
              <Link href="/locations/australia#australia-local-guide" prefetch={false} className="block font-semibold text-leaf-700 underline underline-offset-4">Browse all Australian locations</Link>
            </>
          ) : (
            <ul className="grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-4">
              {AUSTRALIA_REGIONS.map((item) => (
                <li key={item.slug} className="border-t border-gold-300 pt-1">
                  <Link href={australiaRegionPath(item.slug)} prefetch={false} className="inline-flex min-h-11 items-center font-semibold text-leaf-700 underline underline-offset-4">{item.name}</Link>
                  {item.citySlug && <Link href={`/locations/australia/${item.citySlug}`} prefetch={false} className="flex min-h-11 items-center text-leaf-700 underline underline-offset-4">{item.city} lesson guide</Link>}
                </li>
              ))}
            </ul>
          )}
          <Link href="/pricing?currency=AUD" prefetch={false} className="inline-flex min-h-11 items-center font-semibold text-leaf-700 underline underline-offset-4">Compare estimated fees in AUD</Link>
          <OfficialProfileLinks social={settings["site.social"]} />
        </section>
      )}
      {bookingTip && (
        <section aria-labelledby="uk-city-booking-title" className="space-y-3">
          <h2 id="uk-city-booking-title" className="text-2xl sm:text-3xl">Before your first lesson in {city.name}</h2>
          <p className="max-w-3xl leading-relaxed text-ink-soft">{bookingTip}</p>
          <Link href="/pricing?currency=GBP" prefetch={false} className="inline-flex min-h-11 items-center font-semibold text-leaf-700 underline underline-offset-4">Compare monthly fees in GBP</Link>
        </section>
      )}
      {cityGuide && (
        <section aria-labelledby="city-guide-title" className="space-y-5">
          <h2 id="city-guide-title" className="text-2xl sm:text-3xl">{cityGuide.title}</h2>
          <p className="max-w-3xl leading-relaxed text-ink-soft">{cityGuide.intro}</p>
          <div className="grid gap-x-10 gap-y-8 md:grid-cols-3">{cityGuide.sections.map((section) => <article key={section.title} className="border-t-2 border-gold-400 pt-4"><h3 className="text-lg font-bold text-mushaf-900">{section.title}</h3><p className="mt-2 leading-relaxed text-ink-soft">{section.text}</p><Link href={section.href} prefetch={false} className="mt-1 inline-flex min-h-11 items-center font-semibold text-leaf-700 underline underline-offset-4">{section.label}</Link></article>)}</div>
        </section>
      )}
      {!hub && <LocationTimeFacts country={country} city={city} />}
      {localGuide && <section aria-label={`Local guide for ${city.name}`}><div className="prose-oqc" dangerouslySetInnerHTML={{ __html: cleanHtml(localGuide) }} /></section>}
      {hub && <CountryLanding hub={hub} fee={hubFee} teachers={teachers} trialHref={`/free-trial?${query}`} trustpilotProfile={trustpilotProfile} testimonials={testimonials} />}
      {hub && <TopicArticles id="hub-country-articles" heading={`Every article for families in ${hub.place}`} links={countryArticles(country.slug, posts, hub.reading.map(({ href }) => href))} />}
      {guide && <section aria-labelledby="local-guide-title" className="space-y-5">
        <h2 id="local-guide-title" className="text-2xl sm:text-3xl">{guide.title}</h2>
        <div className="grid gap-x-12 gap-y-8 md:grid-cols-2">{guide.sections.map(section => <article key={section.title} className="border-t-2 border-gold-400 pt-4"><h3 className="text-lg font-bold text-mushaf-900">{section.title}</h3><p className="mt-2 leading-relaxed text-ink-soft">{section.text}</p><Link className="mt-1 inline-flex min-h-11 items-center font-semibold text-leaf-700 underline underline-offset-4" href={section.path}>{section.link}</Link></article>)}</div>
        {article && <p className="text-ink-soft">There is a longer article too: <Link className="font-semibold text-leaf-700 underline underline-offset-4" href={article.path}>{article.label}</Link></p>}
        <details className="text-xs text-ink-soft"><summary className="cursor-pointer py-3">Official sources</summary><ul className="space-y-2">{familySources(guide).map(source => <li key={source.url}><a className="inline-block py-2 underline" href={source.url} target="_blank" rel="noopener noreferrer">{source.name}</a></li>)}</ul></details>
      </section>}

      {!city && country.slug === "united-kingdom" && <section aria-labelledby="uk-learning-paths" className="rounded-lg bg-leaf-50 p-6 sm:p-9">
        <h2 id="uk-learning-paths" className="text-2xl sm:text-3xl">{UK_HUB.pathsHeading}</h2>
        <p className="mt-4 max-w-3xl text-ink-soft">Work out where to begin before you choose the days. If the Arabic letters are new to you, start with Noorani Qaida. If you can already read, go on to Quran reading with Tajweed. Children and adults are taught the same way, one teacher to one learner.</p>
        <div className="mt-7 grid gap-x-12 gap-y-7 md:grid-cols-2">
          <article className="border-t border-gold-400 pt-4"><h3 className="text-xl font-bold text-mushaf-900">For parents choosing lessons for a child</h3><p className="mt-2 text-ink-soft">Tell us what your child can read and which language they follow best. Sit in on the trial, and ask the teacher what to practise before the next lesson and how you will hear about progress.</p><Link prefetch={false} className="mt-4 inline-block font-semibold text-leaf-700 underline underline-offset-4" href="/learn/quran-for-kids">Quran classes for kids: a guide for parents</Link></article>
          <article className="border-t border-gold-400 pt-4"><h3 className="text-xl font-bold text-mushaf-900">{UK_HUB.adultHeading}</h3><p className="mt-2 text-ink-soft">Say what you can read now and what you find hard. The teacher hears you read and starts you at the right page. A short practice on most days is easier to keep up around work and family than one long evening.</p><Link prefetch={false} className="mt-4 inline-block font-semibold text-leaf-700 underline underline-offset-4" href="/learn/quran-for-adults">Quran classes for adults: where you begin</Link></article>
        </div>
        <p className="mt-6 max-w-3xl text-ink-soft">The planner above allows for the change between GMT and British Summer Time on the date you choose. Every plan except the Weekend plan starts with three days of free lessons.</p>
        <Link prefetch={false} className="mt-4 inline-block font-semibold text-leaf-700 underline underline-offset-4" href="/learn#course-comparison">Compare Noorani Qaida, Quran reading and Hifz</Link>
      </section>}

      <section aria-labelledby="local-courses"><div className="flex flex-wrap items-center justify-between gap-4"><h2 id="local-courses" className="scroll-mt-24 text-2xl sm:text-3xl">{city ? `Online Quran courses in ${city.name}` : `Online Quran courses in ${countryInName(country)}`}</h2><Link href="/courses" className="font-semibold text-leaf-700 underline underline-offset-4">All courses</Link></div><p className="mt-3 max-w-3xl leading-relaxed text-ink-soft">{city ? <>Not sure which one fits? <Link href="/learn#course-comparison" prefetch={false} className="font-semibold text-leaf-700 underline underline-offset-4">Compare the reading courses</Link>.</> : "Every course is live and one-to-one, for children and adults. Noorani Qaida is for anyone who can’t read Arabic yet. Quran reading with Tajweed comes next, and Hifz is for people who already read well. You can take Arabic or Quran translation at any reading level."}</p><ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{courses.map(course => <li key={course.slug}><Link href={`/courses/${course.slug}`} prefetch={false} className="editorial-card flex h-full items-center gap-4"><div className="w-32 shrink-0"><ContentImage src={course.cover_url} alt="" sizes="128px" className="block aspect-[4/3] w-full object-cover" /></div><div className="min-w-0 py-2 pr-4"><h3 className="font-bold leading-snug text-mushaf-900">{course.title}</h3><p className="mt-1 text-[0.95rem] text-ink-soft">{course.age_group || "Children and adults"}</p></div></Link></li>)}</ul></section>
      <div className="flex flex-wrap items-center justify-between gap-5 rounded-lg bg-gold-50 p-6 sm:p-8"><div><h2 id="local-fees" className="scroll-mt-24 text-2xl">What lessons cost</h2><p className="mt-2 max-w-2xl text-ink-soft">{lowest !== null ? `Monthly plans start at ${formatMoney(lowest, country.currency)}.` : approx !== null ? `Plans start at ${formatMoney(lowestUsd, "USD")} a month, about ${formatMoney(approx, country.currency)} at the latest available exchange rate. The coordinator confirms the fee in ${country.currency}.` : `Ask us for the fee in ${country.currency}.`} You choose how many lessons a week. Each one is 30 minutes long.</p></div><Link className="btn btn-outline" href={`/pricing?currency=${country.currency}`}>See all plans</Link></div>
      {hub && <CountrySunset country={country} place={hub.place} locale={locationLocale(country).replace("_", "-")} />}
      {!localGuide && cms?.body_html && (hub
        ? <section aria-label={`Local planning guide for ${countryInName(country)}`} className="surface p-6 sm:p-8"><div className="prose-oqc" dangerouslySetInnerHTML={{ __html: cleanHtml(cms.body_html) }} /></section>
        : <details className="surface p-6" open={Boolean(city)}><summary className="cursor-pointer font-semibold text-leaf-700">More about lessons in {city?.name || countryInName(country)}</summary><article className="prose-oqc mt-5" dangerouslySetInnerHTML={{ __html: cleanHtml(cms.body_html) }} /></details>)}

      <section><h2 className="mb-5 text-2xl sm:text-3xl">Questions about lessons in {city?.name || countryInName(country)}</h2><FaqList faqs={faqs} defaultOpen={-1} /></section>
      <div className="board rounded-2xl px-6 py-9 sm:px-10 sm:py-12"><h2 className="text-3xl text-white">Start from {city?.name || countryInName(country)}</h2><p className="mt-3 text-white/85">{city ? "" : "Every plan except the Weekend plan starts with three free days. "}If the learner is a child, a parent or guardian fills in the form.</p><div className="mt-5 flex flex-wrap items-center gap-3"><Link className="btn btn-gold" href={`/free-trial?${query}`}>Register for free in {city?.name || countryInName(country)}</Link>{country.slug === "united-states" && <a className="btn btn-outline" href="tel:+17869645678">Call +1 (786) 964-5678</a>}{isUK && <a className="btn btn-outline" href={`tel:${UK_ADMISSIONS.phone}`}>Call {UK_ADMISSIONS.display}</a>}</div></div>
      <LocationRelated country={country} city={city} approved={cms?.seo_noindex === false} />
    </section>
  </div>;
}
