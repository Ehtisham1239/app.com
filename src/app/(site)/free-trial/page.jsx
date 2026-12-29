import { NavigationLink as Link } from "@/components/site/navigation-link";
import { quoteCurrencies } from "@/lib/booking-preferences";
import { TrialHeading, TrialHeadingView, TrialPromises, TrialPromisesView } from "@/components/site/trial-intro";
import { FaqList, Testimonials } from "@/components/site/sections";
import { contentMetadata } from "@/lib/seo-metadata";
import { Suspense } from "react";
import { QuickTrialForm } from "@/components/site/quick-trial-form";
import { ContentImage } from "@/components/site/content-image";
import { getCourses, getPlans, getSettings, getTeachers, getTestimonials } from "@/lib/site-data";
import { isAcademicCourse } from "@/lib/academic";
import { whatsappLink } from "@/lib/format";
import { faqSchema, safeJsonLd } from "@/lib/seo";
import { SITE_URL } from "@/lib/config";
import { heroArt } from "@/lib/hero-art";
import { fullReviews } from "@/lib/review-topics";
import { CmsPageSchema } from "@/components/site/custom-code";

export const revalidate = 3600;

const COVER = heroArt("/free-trial");

export const metadata = contentMetadata({
  seo_title: "Online Quran Classes Free Trial – 3 Days, One-to-One",
  cover_url: COVER.src,
  cover_alt: COVER.alt,
}, { path: "/free-trial", description: "Request a 3-day online Quran trial for a child or an adult. Choose an hour that suits you and meet a teacher one-to-one. No card needed." });

const BOOKING_QUESTION = "How do I book a free online Quran trial?";
const BOOKING_STEPS = [
  "Send the form. You can add the course, a teacher and the hours that suit you.",
  "A coordinator writes to you on WhatsApp or by email, finds a teacher who is free and agrees the time.",
  "Join your live one-to-one lessons for three days. The trial comes with every plan except the Weekend plan.",
];

// The visible questions and the structured data share the same answers.
const TRIAL_FAQS = [
  { question: "Is the free trial really free?", answer: "Yes. You get 3 days of live one-to-one classes and we do not ask for a card. The one exception is the Weekend plan, which has no trial." },
  { question: "What happens after I send the form?", answer: "A coordinator writes to you on WhatsApp or by email to agree the course, the time and the teacher. Then you get the class link." },
  { question: "Can I ask for a female teacher?", answer: "Yes, you can request a female teacher on the form. Admissions checks who is free for your course, language and hour, and tells you before any lesson is arranged." },
  { question: "What happens after the 3 days?", answer: "If you want to go on, the coordinator agrees the days, the teacher and a monthly plan with you." },
];


// No searchParams on the server: the page is cached; ?plan=, ?course= and booking
// preferences are read in the browser (TrialHeading, TrialPromises, QuickTrialForm).
export default async function FreeTrialPage() {
  const [courses, plans, settings, reviews, teachers] = await Promise.all([getCourses(), getPlans(), getSettings(), getTestimonials(), getTeachers()]);
  const academic = courses.filter(isAcademicCourse).map(({ id, title }) => ({ id, title }));
  const planList = plans.map(({ id, name, trial_days }) => ({ id, name, trial_days }));
  const forms = settings["site.forms"] ?? {};
  const wa = whatsappLink(settings["site.contact"]?.whatsapp, "Assalamu alaikum, I have sent a lesson enquiry on your website.");
  const jsonLd = { "@context": "https://schema.org", "@type": "WebPage", "@id": `${SITE_URL}/free-trial#webpage`, url: `${SITE_URL}/free-trial`, name: "Free 3-day trial of online Quran classes", isPartOf: { "@id": `${SITE_URL}/#website` }, about: { "@id": `${SITE_URL}/#organization` }, inLanguage: "en-GB" };
  return (
    <>
      <CmsPageSchema path="/free-trial" />
    <section aria-labelledby="trial-title" className="inner-hero pb-12 pt-7 sm:pt-10 lg:pb-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }} />
      <div className="page-wrap relative grid items-start gap-7 lg:grid-cols-[1fr_1.1fr] lg:grid-rows-[auto_1fr] lg:gap-x-12">
        <div className="text-mushaf-900">
          <Suspense fallback={<TrialHeadingView />}><TrialHeading plans={planList} academic={academic} /></Suspense>
          <div data-hero-visual className="inner-hero-visual mt-7 hidden overflow-hidden lg:block">
            <ContentImage src={COVER.src} alt={COVER.alt} priority wideOnly sizes="560px" className="aspect-[3/2] w-full object-cover" />
          </div>
        </div>
        <div id="trial-form" tabIndex={-1} className="min-w-0 scroll-mt-28 lg:col-start-2 lg:row-span-2 lg:row-start-1">
          {/* The form is in the cached HTML; only its small address reader waits for the browser (I-036). */}
          <QuickTrialForm academic={academic} currencies={quoteCurrencies(plans)} courses={courses.map(({ id, slug, title }) => ({ id, slug, title }))} plans={planList} teachers={teachers.map(({ slug, display_name }) => ({ slug, name: display_name }))} consentText={forms.consent_text} successText={forms.trial_success} whatsappHref={wa} />
        </div>
        <div className="space-y-4 lg:col-start-1 lg:row-start-2">
          <Link className="inline-flex min-h-11 items-center font-semibold text-leaf-700 underline underline-offset-4" href="/trial-video">Watch the 15-second trial guide</Link>
          <Suspense fallback={<TrialPromisesView className="grid gap-4 sm:grid-cols-2" />}><TrialPromises plans={planList} academic={academic} className="grid gap-4 sm:grid-cols-2" /></Suspense>
        </div>
      </div>
    </section>
    {reviews.length > 0 && <section className="border-y border-gold-300 bg-cream py-12 sm:py-14" aria-labelledby="trial-reviews">
      <div className="page-wrap">
        <h2 id="trial-reviews" className="text-2xl text-mushaf-900 sm:text-3xl">What families say about the lessons</h2>
        <div className="mt-7"><Testimonials items={fullReviews(reviews)} swipe /></div>
        <p className="mt-4 text-ink-soft">Sent through our website and shown with permission, unedited. <Link href="/reviews" className="font-semibold text-leaf-700 underline underline-offset-4">Read all reviews</Link></p>
      </div>
    </section>}
    <section className="page-wrap pt-12 sm:pt-14" aria-labelledby="trial-faq">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(faqSchema([{ question: BOOKING_QUESTION, answer: BOOKING_STEPS.join(" ") }, ...TRIAL_FAQS])) }} />
      <h2 id="trial-faq" className="text-2xl text-mushaf-900 sm:text-3xl">Questions about the free trial</h2>
      <p className="mt-3 max-w-3xl text-ink-soft">First you may want to <Link href="/courses" className="font-semibold text-leaf-700 underline underline-offset-4">compare Quran courses</Link>, <Link href="/pricing" className="font-semibold text-leaf-700 underline underline-offset-4">check class fees and packages</Link> or <Link href="/locations" className="font-semibold text-leaf-700 underline underline-offset-4">plan a lesson in your local time</Link>.</p>
      <h3 className="mt-6 text-lg font-semibold text-mushaf-900">{BOOKING_QUESTION}</h3>
      <ol className="mt-2 list-decimal space-y-2 pl-5 text-ink-soft">
        {BOOKING_STEPS.map((step) => <li key={step}>{step}</li>)}
      </ol>
      <div className="mt-6 max-w-3xl"><FaqList faqs={TRIAL_FAQS.map((f, i) => ({ id: `trial-${i}`, ...f }))} defaultOpen={-1} /></div>
    </section>
    </>
  );
}
