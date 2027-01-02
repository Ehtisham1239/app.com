import { NavigationLink as Link } from "@/components/site/navigation-link";
import { contentMetadata } from "@/lib/seo-metadata";
import { CurrencyPricing } from "@/components/site/currency-pricing";
import { FeeCompare } from "@/components/site/fee-compare";
import { PageHero, SectionHeading } from "@/components/site/chrome";
import { CtaBand, FaqList } from "@/components/site/sections";
import { getFaqs, getPlans, getSettings } from "@/lib/site-data";
import { whatsappLink } from "@/lib/format";
import { faqSchema, safeJsonLd, STATIC_PAGES_REVIEWED } from "@/lib/seo";
import { getUsdRates } from "@/lib/fx";
import { worldFeeAnswer } from "@/lib/fee-answer";
import { INDEXED_MARKETS, getLocation, locationPath } from "@/lib/locations";

export const revalidate = 3600;

export const metadata = contentMetadata({ title: "Online Quran Class Fees, Plans & Sibling Pricing", seo_noindex: false }, { path: "/pricing", description: "Compare monthly online Quran class fees for the UK, USA, Canada, Australia and UAE. Check lesson lengths, sibling totals and 3-day trial eligibility." });

// No searchParams here: the page stays statically cached; ?currency= is read in the browser.
export default async function PricingPage() {
  const [plans, faqs, settings, fx] = await Promise.all([getPlans(), getFaqs(), getSettings(), getUsdRates()]);
  const packages = plans.filter((p) => /^package/i.test(p.name));
  const other = plans.filter((p) => !/^package/i.test(p.name));
  // General fee, payment and missed-class questions; country-specific answers stay on their country pages.
  const feeFaqs = faqs.filter((f) => !/^Market:/i.test(f.category || "") && /fee|pay|cancel|discount|reschedul|miss/i.test(`${f.category} ${f.question}`));
  const wa = whatsappLink(settings["site.contact"]?.whatsapp, "Assalamu alaikum, I have a question about your fees.");
  // Direct answer for the most-searched fee question, for every market; built from the same published plans as the cards.
  const quickAnswer = worldFeeAnswer(plans, fx, settings["site.family_discount"]);
  const familyDiscount = settings["site.family_discount"];
  const familyDiscountCopy = familyDiscount?.enabled && Number(familyDiscount?.percent) > 0
    ? `Each additional child from the same family gets ${Number(familyDiscount.percent)}% off the monthly fee.`
    : "Ask the coordinator whether a sibling discount is available for your selected plan.";

  const schemaFaqs = quickAnswer ? [{ question: quickAnswer.question, answer: quickAnswer.answer }, ...feeFaqs] : feeFaqs;

  return (
    <>
      <PageHero path="/pricing" modified={STATIC_PAGES_REVIEWED}
        title="Online Quran class fees and sibling pricing"
        intro="Start with the number of lessons that really fits your week. Every lesson is 30 minutes, one-to-one. All plans except the Weekend plan begin with a 3-day free trial."
      >
        <div className="mt-6 flex flex-wrap gap-3">
          <a className="btn btn-gold" href="#monthly-packages">See monthly fees</a>
          {plans.length > 0 && <a className="btn btn-outline-light" href="#compare-plans">Compare plans</a>}
        </div>
      </PageHero>
      {quickAnswer && (
        <section className="page-wrap pt-12 sm:pt-16" aria-labelledby="fee-quick-answer">
          <div className="max-w-3xl border-l-4 border-gold-400 pl-6">
            <h2 id="fee-quick-answer" className="text-2xl text-mushaf-900">{quickAnswer.question}</h2>
            <p className="mt-2 text-[1.05rem] leading-relaxed text-ink-soft">{quickAnswer.answer}</p>
            <div className="mt-3 flex flex-wrap gap-x-5">
              <Link href="#compare-plans" className="inline-flex min-h-11 items-center font-semibold text-leaf-700 underline underline-offset-4">Compare lesson plans</Link>
              <Link href="/free-trial" className="inline-flex min-h-11 items-center font-semibold text-leaf-700 underline underline-offset-4">Register for a free trial</Link>
            </div>
          </div>
        </section>
      )}
      <section id="monthly-packages" className="page-wrap py-11 sm:py-16" aria-labelledby="monthly-packages-title">
        <h2 id="monthly-packages-title" className="mb-5 text-2xl text-mushaf-900 sm:text-3xl">Monthly class packages</h2>
        {packages.length > 0
          ? <CurrencyPricing plans={packages} fx={fx} />
          : <p className="surface p-5 text-ink-soft">Ask Admissions about available monthly packages. <Link href="/contact" className="font-semibold text-leaf-700 underline">Contact the college</Link>.</p>}
        <div className="mt-10 grid gap-x-12 gap-y-7 sm:grid-cols-2">
          {[
            { title: "Try it first", text: "Three days of lessons, with no card, on every plan except the Weekend plan." },
            { title: "How to pay", text: "Monthly, by card, PayPal or bank transfer. The coordinator tells you the currency before you pay." },
          ].map(({ title, text }) => (
            <div key={title} className="border-t-2 border-gold-400 pt-4">
              <h3 className="text-[1.12rem] font-bold text-mushaf-900">{title}</h3>
              <p className="mt-1 leading-relaxed text-ink-soft">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {plans.length > 0 && <section id="compare-plans" className="border-t border-gold-300 bg-cream py-14 sm:py-16" aria-labelledby="compare-plans-title">
        <div className="page-wrap">
          <SectionHeading title={<span id="compare-plans-title">Compare plans and estimate your family’s fees</span>} intro="See every plan side by side, then work out a monthly total for more than one learner." />
          <div className="mt-10"><FeeCompare plans={plans} fx={fx} familyDiscount={settings["site.family_discount"]} /></div>
          <p className="mt-5 max-w-3xl text-ink-soft">{familyDiscountCopy}</p>
          <p className="max-w-3xl text-ink-soft">
            Booking for more than one child? Read our <Link href="/blog/family-quran-learning-multiple-children" prefetch={false} className="font-semibold text-leaf-700 underline underline-offset-4">guide to arranging Quran classes for siblings</Link>.
          </p>
        </div>
      </section>}

      {other.length > 0 && (
        <section className="border-t border-gold-300 py-14 sm:py-16">
          <div className="page-wrap">
            <SectionHeading title="Weekend and flexible plans" intro="For full weekdays, or for adults who want to take it slowly." />
            <div className="mt-9">
              <CurrencyPricing plans={other} fx={fx} />
            </div>
          </div>
        </section>
      )}

      <section className="bg-leaf-50 py-12 sm:py-14" aria-labelledby="fees-by-country">
        <div className="page-wrap">
          <h2 id="fees-by-country" className="text-2xl text-mushaf-900">Quran lesson fees and schedules by country</h2>
          <p className="mt-2 text-ink-soft">Each guide shows the fees in your currency and what a lesson hour looks like on your clock.</p>
          <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
            {INDEXED_MARKETS.map(getLocation).map(country => <li key={country.slug}><Link href={locationPath(country)} className="inline-flex min-h-11 items-center font-semibold text-leaf-700 underline underline-offset-4">{country.name} fees and scheduling</Link></li>)}
            <li><Link href="/locations#europe-lessons" prefetch={false} className="inline-flex min-h-11 items-center font-semibold text-leaf-700 underline underline-offset-4">Europe lesson planning</Link></li>
            <li><Link href="/locations#new-zealand-lessons" className="inline-flex min-h-11 items-center font-semibold text-leaf-700 underline underline-offset-4">New Zealand lesson planning</Link></li>
          </ul>
        </div>
      </section>
      <section className="page-wrap pt-12 sm:pt-14" aria-labelledby="international-course-options">
        <div className="max-w-3xl space-y-3">
          <h2 id="international-course-options" className="text-2xl text-mushaf-900">Choosing a Quran course from abroad?</h2>
          <p className="text-ink-soft">The course comes first and the package second. Look through our <Link href="/courses" className="text-leaf-700 underline">online Quran courses</Link>, then tell us your city and the hour that suits you. Families in the UK, Europe, the USA, Canada and Australia can all book, and we look for a teacher who is free at your hour.</p>
          <p><Link href="/free-trial" className="font-semibold text-leaf-700 underline">Register for a free trial</Link> and meet the teacher before you pay anything.</p>
        </div>
      </section>
      {feeFaqs.length === 0 && quickAnswer && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(faqSchema(schemaFaqs)) }} />}
      {feeFaqs.length > 0 && (
        <section className="page-wrap pt-12 sm:pt-14">
          <SectionHeading title="Questions about fees and payments" />
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(faqSchema(schemaFaqs)) }} />
          <div className="mt-6 max-w-3xl">
            <FaqList faqs={feeFaqs} defaultOpen={-1} />
          </div>
        </section>
      )}

      <CtaBand title="Three days of lessons before you pay" text="No card is needed. The trial comes with every plan except the Weekend plan." whatsappHref={wa} />
    </>
  );
}
