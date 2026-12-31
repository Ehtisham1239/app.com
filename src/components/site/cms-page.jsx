import { PageVideo } from "@/components/site/page-video";
import { SITE_URL } from "@/lib/config";
import { pageVideo } from "@/lib/page-video";
import { ContentImage } from "@/components/site/content-image";
import { CoverTitle } from "@/components/site/cover-title";
import { NavigationLink as Link } from "@/components/site/navigation-link";
import { PageHero } from "@/components/site/chrome";
import { CtaBand } from "@/components/site/sections";
import { TrialVideoLink } from "@/components/site/trial-video-link";
import { PageSections } from "@/components/site/page-sections";
import { cleanHtml } from "@/lib/sanitize";
import { formatDate, slugify, whatsappLink } from "@/lib/format";
import { getQuranCourses, getFaqs, getLinkTitles, getPlans, getPageVideo, getSettings, getTeachers, getTestimonials } from "@/lib/site-data";
import { analyticsConfig, cookielessAnalyticsConfig } from "@/lib/analytics";
import { CmsPageSchema } from "@/components/site/custom-code";
import { safeJsonLd, shouldIncludeInSitemap, modifiedIso } from "@/lib/seo";
import { publicImageUrl } from "@/lib/seo-metadata";

// Adds ids to <h2> headings so policies get a table of contents.
function withHeadingIds(html) {
  const toc = [];
  const out = html.replace(/<h2>([\s\S]*?)<\/h2>/g, (_, inner) => {
    const text = inner.replace(/<[^>]+>/g, "").trim();
    const id = slugify(text) || `section-${toc.length + 1}`;
    toc.push({ id, text });
    return `<h2 id="${id}">${inner}</h2>`;
  });
  return { html: out, toc };
}

// Landing pages have no PageHero, so they declare their own WebPage identity
// (public-page-quality "WebPage identity"), matching PageHero's node.
function landingWebPage(page) {
  const url = `${SITE_URL}/${page.slug}`;
  const description = page.seo_description || page.excerpt || undefined;
  return {
    "@context": "https://schema.org", "@type": "WebPage", "@id": `${url}#webpage`, url,
    name: page.seo_title || page.title, ...(description ? { description } : {}),
    isPartOf: { "@id": `${SITE_URL}/#website` }, about: { "@id": `${SITE_URL}/#organization` },
    ...(page.cover_url ? { primaryImageOfPage: { "@type": "ImageObject", url: new URL(publicImageUrl(page.cover_url), SITE_URL).href } } : {}),
    inLanguage: "en-GB",
    ...(modifiedIso(page.published_at) ? { datePublished: modifiedIso(page.published_at) } : {}),
    ...(modifiedIso(page.updated_at) ? { dateModified: modifiedIso(page.updated_at) } : {}),
  };
}

export async function CmsPage({ page }) {
  const sections = page.page_sections ?? [];
  const needs = new Set(sections.map((s) => s.type));
  const [settings, courses, plans, faqs, teachers, testimonials, videoRecord] = await Promise.all([
    getSettings(),
    needs.has("courses") ? getQuranCourses() : [],
    needs.has("pricing") ? getPlans() : [],
    needs.has("faq") ? getFaqs() : [],
    needs.has("teachers") ? getTeachers() : [],
    needs.has("testimonials") ? getTestimonials() : [],
    getPageVideo(page.id),
  ]);
  const wa = whatsappLink(settings["site.contact"]?.whatsapp, "Assalamu alaikum, I have a question.");
  const titles = await getLinkTitles();
  const { html, toc } = withHeadingIds(cleanHtml(page.body_html ?? "", { titles }));
  const video = pageVideo(videoRecord?.video);
  const watch = video?.primary && page.template === "standard";
  const isPolicy = page.template === "policy";
  const landing = !watch && page.template === "landing";
  const hasHero = sections.some((s) => s?.type === "hero" && s.is_visible !== false);
  const isAbout = page.slug === "about";
  const aboutParts = isAbout ? html.split(/(?=<h2\b)/) : [];
  const aboutLead = aboutParts[0]?.startsWith("<h2") ? "" : aboutParts.shift();

  return (
    <>
      {landing && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(landingWebPage(page)) }} />}
      {(watch || landing) && <CmsPageSchema path={`/${page.slug}`} />}
      {watch && <div className="page-wrap pt-10"><h1>{page.title}</h1></div>}
      {watch && <PageVideo video={video} path={`/${page.slug}`} structured={shouldIncludeInSitemap(page, `/${page.slug}`, SITE_URL)} />}
      {!watch && page.template !== "landing" && <PageHero path={`/${page.slug}`} modified={page.updated_at} published={page.published_at} eyebrow={isPolicy ? "Policy" : undefined} title={page.title} intro={page.excerpt} board={isAbout} visual={page.cover_url ? <ContentImage src={page.cover_url} alt={page.cover_alt} priority sizes="(max-width: 1024px) 100vw, 600px" className="aspect-[3/2] w-full object-cover" /> : undefined}>{isAbout && <div className="mt-7 flex flex-wrap gap-3"><Link className="btn btn-gold" href="/courses">See our courses</Link><Link className="btn btn-outline-light" href="/teachers">Meet our teachers</Link></div>}</PageHero>}
      {isAbout && (
        <section className="page-wrap pt-12 sm:pt-16" aria-labelledby="about-learning-heading">
          <h2 id="about-learning-heading" className="text-3xl text-mushaf-900">How learning with us works</h2>
          <div className="mt-7 grid gap-x-10 gap-y-7 sm:grid-cols-3">
            {[
              { href: "/courses", title: "Find your level", detail: "Noorani Qaida for the letters, then reading with Tajweed, then Hifz." },
              { href: "/teachers", title: "Look at the teachers", detail: "Read their profiles, and tell us if you would like a female teacher." },
              { href: "/free-trial", title: "Try three days free", detail: "Tell us where you live and which hours suit you. No card is needed." },
            ].map(({ href, title, detail }) => (
              <div key={href} className="border-t-2 border-gold-400 pt-3">
                <h3 className="text-[1.15rem] font-bold"><Link href={href} prefetch={false} className="inline-flex min-h-11 items-center text-mushaf-900 underline decoration-gold-400 decoration-2 underline-offset-4">{title}</Link></h3>
                <p className="mt-1 leading-relaxed text-ink-soft">{detail}</p>
              </div>
            ))}
          </div>
          <TrialVideoLink className="mt-10" />
        </section>
      )}
      {isAbout && html && (
        <section className="page-wrap py-14 sm:py-16">
          {aboutLead && <div className="prose-oqc mb-10 max-w-3xl text-lg" dangerouslySetInnerHTML={{ __html: aboutLead }} />}
          <div className="grid items-start gap-x-14 gap-y-10 md:grid-cols-2">
            {aboutParts.map((part, index) => <article key={index} className="prose-oqc border-t border-gold-300 pt-6 [&_h2]:mt-0 [&_h2]:text-2xl" dangerouslySetInnerHTML={{ __html: part }} />)}
          </div>
        </section>
      )}
      {html && !isAbout && (
        <div className={`page-wrap py-14 sm:py-16 ${isPolicy && toc.length > 2 ? "grid gap-12 lg:grid-cols-[15rem_1fr]" : ""}`}>
          {isPolicy && toc.length > 2 && (
            <nav className="hidden lg:sticky lg:top-24 lg:block lg:self-start" aria-label="On this page">
              <p className="text-lg font-bold text-mushaf-900">On this page</p>
              <ul className="mt-4 space-y-1 border-l border-line">
                {toc.map((t) => (
                  <li key={t.id}>
                    <a href={`#${t.id}`} className="-ml-px block border-l-2 border-transparent py-1.5 pl-4 text-[0.95rem] text-ink-soft hover:border-gold-500 hover:text-mushaf-900">
                      {t.text}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          )}
          <div className={isPolicy ? "" : "mx-auto max-w-3xl"}>
            {page.template === "landing" && !hasHero && page.cover_url && <div className="mb-10 overflow-hidden rounded-2xl">
              <ContentImage src={page.cover_url} alt={page.cover_alt} sizes="(max-width: 768px) 100vw, 768px" className={`block ${page.slug === "about" ? "aspect-[3/2]" : "aspect-[16/7]"} w-full object-cover`} />
              <CoverTitle title={page.title} />
            </div>}
            <div className="prose-oqc text-[1.04rem] [&_h2]:scroll-mt-28" dangerouslySetInnerHTML={{ __html: html }} />
            {page.slug === "privacy-policy" && <section id="optional-analytics" className="prose-oqc mt-10 scroll-mt-28 text-[1.04rem]"><h2>Website analytics</h2><p>{cookielessAnalyticsConfig(analyticsConfig(settings["site.analytics"])).enabled ? "We use Google Analytics to see how our public pages are used. It runs without analytics cookies: the identifier it needs stays in the memory of the open page and is gone when you leave it. Google Tag Manager loads the Google tags once the page has finished loading. Storage for Google Ads, sharing user data for advertising and advertising personalisation are all switched off." : "Google Analytics is currently switched off on this website."}</p><p>When analytics is on, our integration sends public page paths, the page title, the referring page, the type of enquiry saved and a broad market label. It does not send names, email addresses, phone numbers, lesson notes, certificate numbers or other values from page addresses. The only address values kept are advertising campaign labels (utm) and Google ad click identifiers, so visits can be matched to the campaign that brought them. When an enquiry is saved, Google Analytics and Google Ads are told that a form was completed, without a cookie, together with the enquiry’s reference number so that it is counted only once. Contact clicks (phone, email, WhatsApp) are counted separately from enquiries that were actually saved. Google signals and advertising personalisation are switched off. Google processes the data as described in its own privacy terms; IP addresses are not stored in Google Analytics 4.</p><h3>Microsoft Clarity</h3><p>We use Microsoft Clarity to see how visitors use our public pages, for example clicks, scrolling and layout problems, so we can improve the website. Clarity runs with its consent signals set to denied: it does not set Clarity cookies on our website or link your visits across sessions, but it may still collect limited usage data for each page view. When the Clarity script loads, Microsoft’s own servers (clarity.ms and bing.com) may still place their cookies in your browser. These are third-party cookies, which many browsers block, and you can block or delete them in your browser settings. Clarity is not loaded on staff, parent-portal, sign-in or API pages. Microsoft processes this data as described in the <a href="https://privacy.microsoft.com/privacystatement" rel="noopener noreferrer" target="_blank">Microsoft Privacy Statement</a>.</p></section>}
            {isPolicy && page.updated_at && <p className="mt-10 text-sm text-ink-faint">Page updated {formatDate(page.updated_at)}</p>}
          </div>
        </div>
      )}
      {video && !watch && <PageVideo video={{ ...video, primary: false }} />}
      <PageSections sections={sections} data={{ courses, plans, faqs, teachers, testimonials, linkTitles: titles, whatsappHref: wa, heroImage: page.cover_url ? { src: page.cover_url, alt: page.cover_alt } : null }} />
      {!isPolicy && !needs.has("cta") && (
        <CtaBand title="Read a page with a teacher" text="Three days of live lessons, free and without a card. Only the Weekend plan is excluded. Admissions finds a teacher who is free at your hour and agrees the time with you." whatsappHref={wa} />
      )}
    </>
  );
}
