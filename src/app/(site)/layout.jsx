import { HatchiumChat } from "@/components/site/hatchium-chat";
import { collegeKnowsAbout } from "@/lib/topic-entities";
import { MobileActionBar } from "@/components/site/mobile-action-bar";
import { WhatsAppFloat } from "@/components/site/whatsapp-float";
import { ReviewsButton } from "@/components/site/reviews-button";
import { reviewsButtonConfig } from "@/lib/reviews-button";
import { safeJsonLd, organizationPostalAddress, organizationIdentityProfiles } from "@/lib/seo";
import { SITE_URL } from "@/lib/config";
import { CampaignAttribution } from "@/components/site/campaign-attribution";
import { SiteHeader } from "@/components/site/header";
import { SiteFooter } from "@/components/site/footer";
import { ExploreLinks } from "@/components/site/explore-links";
import { AyahBand } from "@/components/site/ayah-band";
import { TopBar } from "@/components/site/chrome";
import { getMenus, getQuranCourses, getSettings } from "@/lib/site-data";
import { WebsiteAnalytics } from "@/components/site/analytics";
import { analyticsConfig, cookielessAnalyticsConfig } from "@/lib/analytics";
import { MetaPixel } from "@/components/site/meta-pixel";
import { metaPixelId } from "@/lib/meta-pixel";
import { verificationCode } from "@/lib/search-settings";
import { INDEXED_MARKETS, getLocation } from "@/lib/locations";
import { customCodeFromSettings, mergeSiteGraph, validateSiteSchema } from "@/lib/custom-code";
import { CustomHeadCode } from "@/components/site/custom-code";
import { PARENT_PORTAL_OPEN } from "@/lib/parent-portal-open";

// Where lessons are offered online (the five indexed markets) and what is taught; both are
// stated on the public pages. Online coverage, not physical offices.
const AREA_SERVED = INDEXED_MARKETS.map(getLocation).filter(Boolean).map((c) => ({ "@type": "Country", name: c.name }));
// Subjects as entities with checked encyclopedia links (src/lib/topic-entities.js, 27 Dec 2026).
const KNOWS_ABOUT = collegeKnowsAbout();

export const revalidate = 3600;

export async function generateMetadata() {
  const settings = await getSettings();
  const seo = settings["site.seo"] || {};
  return { verification: { google: verificationCode(seo.google_verification), other: verificationCode(seo.bing_verification) ? { "msvalidate.01": verificationCode(seo.bing_verification) } : undefined } };
}

export default async function SiteLayout({ children }) {
  const [settings, menus, courses] = await Promise.all([getSettings(), getMenus(), getQuranCourses()]);
  const chat = settings["site.chat"] ?? {};
  const chatEnabled = Boolean(chat.enabled && /^[A-Za-z0-9_-]{10,200}$/.test(chat.widget_key || ""));
  const analytics = cookielessAnalyticsConfig(analyticsConfig(settings["site.analytics"]));
  const marketingPixelId = metaPixelId(process.env.META_PIXEL_ID);
  const identity = settings["site.identity"] || {};
  const contact = settings["site.contact"] || {};
  const brandName = settings["site.identity"]?.name ?? "Online Quran College";
  // The header always carries the "Register for free" button, so a menu entry for the trial page would show the same
  // link twice and push the last entry onto a second line (31 Dec 2026).
  const header = (menus.header ?? []).filter(({ href }) => !/^\/free-trial\/?(?:[?#]|$)/.test(href || "")).map(({ label, href, opens_new_tab }) => ({ label, href, opens_new_tab }));
  if (!header.some((item) => item.href === "/locations")) header.splice(3, 0, { label: "Areas", href: "/locations" });
  const courseLinks = courses.map(({ slug, title, age_group }) => ({ slug, title, age_group }));
  const footerMenus = {
    ...menus,
    footer_company: [...(menus.footer_company || []), ...[{ label: "College at a glance", href: "/at-a-glance" }, { label: "Learning guides", href: "/learn" }, { label: "Surahs with transliteration", href: "/surahs" }, { label: "Glossary of Quran lesson words", href: "/glossary" }, { label: "Quran practice tools", href: "/quran-study" }, { label: "Ramadan 2027: dates and calendar", href: "/ramadan-2027" }, { label: "Ramadan 2027 in the USA", href: "/ramadan-2027/united-states" }, { label: "Ramadan 2027 in Australia", href: "/ramadan-2027/australia" }, { label: "Careers", href: "/careers" }, ...(PARENT_PORTAL_OPEN ? [{ label: "Parent portal (results)", href: "/parents" }] : [])].filter(link => !(menus.footer_company || []).some(item => item.href === link.href))],
    footer_courses: menus.footer_courses?.length ? menus.footer_courses : courseLinks.map((c) => ({ label: c.title, href: `/courses/${c.slug}` })),
  };

  // One site-wide graph. CMS "Site-wide schema" nodes for the Organization or WebSite merge into
  // these nodes (same @id) instead of publishing a second copy; other CMS nodes are appended.
  const customCode = customCodeFromSettings(settings);
  const siteGraph = mergeSiteGraph([{ "@type": "WebSite", "@id": `${SITE_URL}/#website`, name: brandName, alternateName: "OQC", url: SITE_URL, inLanguage: "en-GB", publisher: { "@id": `${SITE_URL}/#organization` } }, { "@type": ["EducationalOrganization", "Organization"], "@id": `${SITE_URL}/#organization`, name: brandName, alternateName: "OQC", url: SITE_URL, logo: `${SITE_URL}/brand/oqc-logo-v3-320.webp`, image: [`${SITE_URL}/brand/logo.webp`, `${SITE_URL}/brand/oqc-home-hero-v3-640.webp`], ...(organizationPostalAddress(contact) ? { address: organizationPostalAddress(contact) } : {}), description: identity.description, email: contact.email, telephone: contact.phone, ...((contact.email || contact.phone) ? { contactPoint: { "@type": "ContactPoint", contactType: "Admissions enquiries", email: contact.email, telephone: contact.phone, url: `${SITE_URL}/contact` } } : {}), areaServed: AREA_SERVED, knowsAbout: KNOWS_ABOUT, publishingPrinciples: `${SITE_URL}/editorial-standards`, sameAs: organizationIdentityProfiles(settings["site.social"]) }], validateSiteSchema(customCode?.schema, SITE_URL).nodes, SITE_URL);

  return (
    <>
      <CustomHeadCode value={customCode} seo={settings["site.seo"]} />
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:shadow-lg">
        Skip to content
      </a>
      <TopBar announcement={settings["site.announcement"]} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd({ "@context": "https://schema.org", "@graph": siteGraph }) }} />
      <CampaignAttribution />
      <SiteHeader menu={header} courses={courseLinks} brandName={brandName} />
      <main id="main" data-site-motion>{children}<ExploreLinks /></main>
      <AyahBand />
      <SiteFooter settings={settings} menus={footerMenus} marketingCookiesEnabled={Boolean(marketingPixelId)} />
      <MobileActionBar chatEnabled={chatEnabled} />
      <WhatsAppFloat />
      <ReviewsButton config={reviewsButtonConfig(settings["site.reviews_button"], settings["site.social"])} consentText={settings["site.forms"]?.consent_text} />
      <HatchiumChat enabled={chatEnabled} widgetKey={chat.widget_key} />
      {analytics.enabled && <WebsiteAnalytics config={analytics} />}
      {/* Meta Pixel: off until META_PIXEL_ID is set; loads only after the visitor accepts (owner, 19 Nov 2026). */}
      {marketingPixelId && <MetaPixel pixelId={marketingPixelId} />}
    </>
  );
}
