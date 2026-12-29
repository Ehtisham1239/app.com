import { NavigationLink as Link } from "@/components/site/navigation-link";
import { Testimonials } from "@/components/site/sections";
import { getSettings, getTestimonials } from "@/lib/site-data";
import { ReviewForm } from "@/components/site/review-form";
import { ArrowUpRight, MessageCircle } from "@/components/site/icons";
import { REVIEWS_BUTTON_DEFAULTS, googleReviewUrl, trustpilotUrl } from "@/lib/reviews-button";
import { CmsPageSchema } from "@/components/site/custom-code";
import { SITE_URL } from "@/lib/config";
import { safeJsonLd } from "@/lib/seo";

export const revalidate = 3600;

// People look for this page to read reviews as well as to write one, so it does both (26 Dec 2026).
const TITLE = "Online Quran College Reviews: Read or Share Yours";
export const metadata = {
  title: { absolute: TITLE },
  description: "Read what families say about Online Quran College lessons, in their own words, or tell us how your classes are going. Private feedback or a public review.",
  alternates: { canonical: "/reviews" },
};
// A shared link names its www address, as on every other page (29 Dec 2026: this one was missing).
metadata.openGraph = {
  type: "website", siteName: "Online Quran College", locale: "en_GB", title: TITLE, description: metadata.description, url: "/reviews",
  images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Online Quran College: learn the Quran online, one-to-one, beside a page of Surah Al-Falaq with Tajweed colours" }],
};

const PROMISES = [
  { title: "Read by our team", text: "Admissions read every review and contact you when something needs our help." },
  { title: "Every rating is welcome", text: "Praise or criticism, both help your teacher and our whole team improve." },
  { title: "Private unless you agree", text: "Photos and videos stay private. Nothing is published without your permission." },
];

export default async function ReviewsPage() {
  const [settings, reviews] = await Promise.all([getSettings(), getTestimonials()]);
  const reviewSettings = settings["site.reviews_button"] || {};
  const config = {
    href: trustpilotUrl(reviewSettings.url) || REVIEWS_BUTTON_DEFAULTS.url,
    googleHref: googleReviewUrl(reviewSettings.google_url),
  };
  const profileUrl = trustpilotUrl(settings["site.social"]?.trustpilot) || "https://www.trustpilot.com/review/onlinequrancollege.com";
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd({ "@context": "https://schema.org", "@type": "WebPage", "@id": `${SITE_URL}/reviews#webpage`, url: `${SITE_URL}/reviews`, name: "Online Quran College reviews", description: metadata.description, isPartOf: { "@id": `${SITE_URL}/#website` }, about: { "@id": `${SITE_URL}/#organization` }, inLanguage: "en-GB" }) }} />
      <CmsPageSchema path="/reviews" />
      <section className="board pb-28 pt-10 sm:pb-32 sm:pt-14">
        <div className="page-wrap relative max-w-5xl text-center lg:text-left">
          <div className="flex flex-col items-center gap-5 lg:flex-row lg:items-center">
            <div data-hero-visual className="shrink-0"><img src="/brand/mark-v2-128.png" alt="Online Quran College" width={88} height={88} className="size-[4.5rem] shrink-0 rounded-[1.4rem] bg-white p-2 shadow-[0_10px_30px_rgb(13_74_28/0.2)] sm:size-[5.5rem]" /></div>
            <div>
              <h1 className="text-3xl leading-tight text-white sm:text-[2.6rem]">Online Quran College reviews</h1>
              <p className="mx-auto mt-3 max-w-xl text-[1.05rem] leading-relaxed text-white/85 lg:mx-0">
                {reviews.length > 0 ? <>Read <a href="#families" className="font-semibold text-gold-300 underline underline-offset-4">what families say about their lessons</a>, or share your experience here. </> : "Share your experience of our lessons here. "}Two minutes of honest feedback help your child’s teacher and our whole team. Write to us privately below, or post a public review on Trustpilot.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="page-wrap relative -mt-20 max-w-5xl pb-14 sm:-mt-24">
        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
          <div className="overflow-hidden rounded-2xl border border-gold-300 bg-white">
            <div className="flex items-center gap-2 border-b border-leaf-100 bg-paper px-5 py-3 text-[0.82rem] font-semibold text-mushaf-900">
              <MessageCircle className="size-4 text-leaf-700" aria-hidden="true" /> Private feedback to Online Quran College
            </div>
            <ReviewForm open inline config={config} consentText={settings["site.forms"]?.consent_text} />
          </div>

          <aside className="space-y-4" aria-label="Public reviews and how we use feedback">
            <div className="rounded-2xl border border-gold-300 bg-gold-50 p-5">
              <h2 className="text-lg leading-snug text-mushaf-900">Prefer a public review?</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">Trustpilot reviews help other families choose with confidence. It is optional and separate from the form.</p>
              <a href={config.href} target="_blank" rel="noopener noreferrer" data-review-channel="trustpilot" className="btn btn-primary mt-4 min-h-11 w-full justify-center">
                Review us on Trustpilot <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
              {config.googleHref && (
                <a href={config.googleHref} target="_blank" rel="noopener noreferrer" data-review-channel="google" className="btn btn-outline mt-2 min-h-11 w-full justify-center">
                  Review us on Google <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
              )}
              <a href={profileUrl} target="_blank" rel="noopener noreferrer" className="mt-3 flex items-center justify-center gap-1 text-sm font-semibold text-leaf-700 underline-offset-2 hover:underline">
                Or read our public Trustpilot profile <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
            </div>
            <ul className="space-y-5 px-1 pt-2">
              {PROMISES.map(({ title, text }) => (
                <li key={title} className="border-t border-gold-300 pt-3">
                  <span className="block font-bold text-mushaf-900">{title}</span>
                  <span className="mt-0.5 block text-[0.95rem] leading-relaxed text-ink-soft">{text}</span>
                </li>
              ))}
            </ul>
            <p className="px-2 text-center text-xs leading-relaxed text-ink-faint">We never offer rewards for reviews or ask anyone to change a rating.</p>
          </aside>
        </div>
      </section>

      {reviews.length > 0 && (
        <section id="families" className="scroll-mt-24 border-t border-gold-300 bg-cream py-14 sm:py-16" aria-labelledby="families-heading">
          <div className="page-wrap">
            <h2 id="families-heading" className="text-3xl text-mushaf-900">What families say about their lessons</h2>
            <p className="mt-3 max-w-3xl text-ink-soft">These reviews were sent through the form on this page. Each one is unedited and shown with the reviewer’s permission, by first name only. Our <Link href="/editorial-standards" className="font-semibold text-leaf-700 underline underline-offset-4">editorial standards</Link> say how we handle them.</p>
            <div className="mt-9"><Testimonials items={reviews} /></div>
            <p className="mt-8 max-w-3xl text-ink-soft">Would you like to see for yourself? <Link href="/teachers" className="font-semibold text-leaf-700 underline underline-offset-4">Meet the teachers</Link>, look at the <Link href="/courses" className="font-semibold text-leaf-700 underline underline-offset-4">Quran courses</Link> or <Link href="/free-trial" className="font-semibold text-leaf-700 underline underline-offset-4">try three days free</Link>.</p>
          </div>
        </section>
      )}
    </>
  );
}
