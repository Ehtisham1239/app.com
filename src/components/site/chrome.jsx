import { HeroAyah } from "@/components/site/hero-ayah";
import { NavigationLink as Link } from "@/components/site/navigation-link";
import { ContentImage } from "./content-image";
import { CoverTitle } from "./cover-title";
import { Breadcrumbs } from "./breadcrumbs";
import { heroArt } from "@/lib/hero-art";
import { safeJsonLd, modifiedIso } from "@/lib/seo";
import { CmsPageSchema } from "./custom-code";
import { SITE_URL } from "@/lib/config";
import { whatsappLink } from "@/lib/format";

import { AU_ADMISSIONS, UK_ADMISSIONS, US_ADMISSIONS, TRIAL_WHATSAPP_MESSAGE } from "@/lib/admissions-contacts";

// Top bar shows only clickable contact numbers (owner request, 20 Nov 2026); the old
// free-trial announcement text is gone. The CMS "enabled" switch can still hide the bar.
// The prefilled WhatsApp message (owner request, 21 Nov 2026) lives in src/lib/admissions-contacts.js.
const TOP_BAR_WHATSAPP_MESSAGE = TRIAL_WHATSAPP_MESSAGE;

export { UK_ADMISSIONS, US_ADMISSIONS };

export const AU_WHATSAPP = {
  display: AU_ADMISSIONS.display,
  href: whatsappLink(AU_ADMISSIONS.phone, "Assalamu alaikum, I would like to ask about online Quran lessons in Australia."),
};

const TOP_BAR_NUMBERS = [
  { key: "au", label: "Australia WhatsApp", ...AU_WHATSAPP, external: true },
  { key: "uk", label: "UK WhatsApp", display: UK_ADMISSIONS.display, href: whatsappLink(UK_ADMISSIONS.phone, TOP_BAR_WHATSAPP_MESSAGE), external: true },
  { key: "usa", label: "USA WhatsApp", display: "+1 786 964 5678", href: whatsappLink(US_ADMISSIONS.phone, TOP_BAR_WHATSAPP_MESSAGE), external: true },
];

export function TopBar({ announcement }) {
  if (announcement?.enabled === false) return null;
  return (
    <div className="site-announcement relative z-50 text-[0.85rem]">
      <nav aria-label="Contact numbers" className="page-wrap flex min-h-9 flex-wrap items-center justify-center gap-x-5 gap-y-1 py-1.5 text-center">
        {TOP_BAR_NUMBERS.map((n) => (
          <a
            key={n.key}
            href={n.href}
            {...(n.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="inline-flex items-center gap-2 font-semibold hover:underline focus-visible:underline"
          >
            <span className="size-1.5 rotate-45 bg-gold-300" aria-hidden="true" />
            <span>{n.label}: {n.display}</span>
          </a>
        ))}
      </nav>
    </div>
  );
}

// Shared headings keep the page hierarchy consistent across the public site.
export function SectionHeading({ eyebrow, title, intro, align = "start", tone = "light", className = "" }) {
  const dark = tone === "dark";
  return (
    <div className={`${align === "center" ? "mx-auto text-center" : ""} max-w-2xl ${className}`}>
      {eyebrow && <p className={`eyebrow mb-2 ${dark ? "text-gold-300" : ""}`}>{eyebrow}</p>}
      <h2 className={`text-balance text-[clamp(1.75rem,3.3vw,2.45rem)] ${dark ? "text-white" : "text-mushaf-900"}`}>{title}</h2>
      {intro && <p className={`mt-3 text-[1.05rem] leading-relaxed ${dark ? "text-white/85" : "text-ink-soft"}`}>{intro}</p>}
    </div>
  );
}

// Section pages (teachers, questions, countries, contact) open on the writing board: the words on one side and the
// page's verse written large on the other.
function BoardHero({ eyebrow, title, intro, children, jsonLd, path, breadcrumbs }) {
  return (
    <section className="inner-hero hero-board board">
      {jsonLd}
      <div className="page-wrap grid items-center gap-9 py-10 sm:py-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14 lg:py-16">
        <div className="min-w-0">
          <Breadcrumbs items={breadcrumbs} />
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <h1 className="mt-2 text-[clamp(2.1rem,4.7vw,3.35rem)] text-white">{title}</h1>
          {intro && <p className="mt-5 max-w-xl text-[1.08rem] leading-relaxed text-white/85">{intro}</p>}
          {children}
        </div>
        <HeroAyah path={path || title} />
      </div>
    </section>
  );
}

// The page node every hero publishes. pageType (for example ProfilePage) and mainEntity (the @id of the
// Person, Course or Service the page is about) tie the page to the thing it describes (26 Dec 2026).
// language: the English the page is written for (src/lib/market-language.js); en-GB unless a market page says otherwise.
function heroPageSchema({ path, title, intro, datePublished, dateModified, pageType = "WebPage", mainEntity, language = "en-GB" }) {
  return { "@context": "https://schema.org", "@type": pageType, "@id": `${SITE_URL}${path}#webpage`, url: `${SITE_URL}${path}`, name: title, description: intro, isPartOf: { "@id": `${SITE_URL}/#website` }, about: { "@id": `${SITE_URL}/#organization` }, inLanguage: language, ...(mainEntity ? { mainEntity: { "@id": mainEntity } } : {}), ...(datePublished ? { datePublished } : {}), ...(dateModified ? { dateModified } : {}) };
}

export function PageHero({ eyebrow, title, intro, children, arabic, visual, path, art, imageOverride, board = false, modified, published, visualOnMobile = true, pageType, mainEntity, verse, breadcrumbs, language }) {
  const dateModified = modifiedIso(modified);
  const datePublished = modifiedIso(published);
  if (board) {
    const jsonLd = path && <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(heroPageSchema({ path, title, intro, datePublished, dateModified, pageType, mainEntity, language })) }} /><CmsPageSchema path={path} /></>;
    return <BoardHero {...{ eyebrow, title, intro, children, jsonLd, path, breadcrumbs }} />;
  }
  const image = imageOverride || heroArt(art || path || title, title);
  return (
    <section className="inner-hero text-mushaf-900">
      {path && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(heroPageSchema({ path, title, intro, datePublished, dateModified, pageType, mainEntity, language })) }} />}
      {path && <CmsPageSchema path={path} />}
      <div className="page-wrap inner-hero-layout grid items-center gap-7 py-9 sm:py-14 lg:grid-cols-2 lg:gap-14">
        <div className="min-w-0">
          <Breadcrumbs items={breadcrumbs} />
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <div className="mt-2 flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
            <h1 className="max-w-3xl text-[clamp(2rem,4.6vw,3.15rem)] text-mushaf-900">{title}</h1>
            {arabic && <p lang="ar" dir="rtl" className="arabic text-[1.9rem] leading-[1.6] text-leaf-700 sm:text-[2.2rem]">{arabic}</p>}
          </div>
          {intro && <p className="mt-5 max-w-2xl text-[1.08rem] leading-relaxed text-ink-soft">{intro}</p>}
          {children}
          <HeroAyah path={path || title} verse={verse} />
        </div>
        <div data-hero-visual className={`inner-hero-visual min-w-0 overflow-hidden${visualOnMobile ? "" : " max-lg:hidden"}`}>
          {visual || <ContentImage src={image.src} alt={image.alt} priority wideOnly={!visualOnMobile} sizes="(max-width: 1024px) 100vw, 600px" className="aspect-[3/2] w-full object-cover" />}
          {pageType !== "ProfilePage" && <CoverTitle title={title} />}
        </div>
      </div>
    </section>
  );
}
