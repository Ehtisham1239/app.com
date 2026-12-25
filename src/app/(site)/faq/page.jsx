import { NavigationLink as Link } from "@/components/site/navigation-link";
import { contentMetadata } from "@/lib/seo-metadata";
import { PageHero } from "@/components/site/chrome";
import { CtaBand, FaqList } from "@/components/site/sections";
import { getFaqs, getSettings } from "@/lib/site-data";
import { whatsappLink } from "@/lib/format";
import { safeJsonLd, STATIC_PAGES_REVIEWED } from "@/lib/seo";
import { LOCATIONS } from "@/lib/locations";

export const revalidate = 3600;

export const metadata = contentMetadata({ title: "Questions About Online Quran Classes", seo_noindex: false }, { path: "/faq", description: "Answers about free trials, female teachers, class timings, fees, rescheduling and certificates at Online Quran College, plus what you need for online classes." });

const START_HERE = [
  { question: "Where should a beginner start?", answer: "Start with Noorani Qaida if you are still learning Arabic letters and short vowels. If you can already read simple words, ask about Quran reading with Tajweed.", href: "/courses", label: "Compare courses by starting level" },
  { question: "How does the free trial work?", answer: "Eligible plans include a 3-day free trial with no card required. The Weekend plan is excluded. After you send a request, Admissions confirms a teacher and lesson time.", href: "/free-trial", label: "Check trial details and request a lesson" },
  { question: "How much are online Quran classes?", answer: "Fees depend on the package and weekly lesson frequency. Check the published monthly options and ask Admissions to confirm your final fee and payment currency.", href: "/pricing", label: "Compare monthly fees and plans" },
  { question: "Can I book in my local time zone?", answer: "Yes. Choose a city and date in the lesson planner so it can account for seasonal clock changes. Admissions confirms the time before the lesson.", href: "/locations", label: "Find your country and lesson planner" },
];

export default async function FaqPage() {
  const [faqs, settings] = await Promise.all([getFaqs(), getSettings()]);
  const groups = faqs.reduce((acc, f) => {
    const key = f.category?.startsWith("Market:") ? (LOCATIONS.find(country => country.slug === f.category.slice(7))?.name || "International classes") : f.category || "General";
    (acc[key] ||= []).push(f);
    return acc;
  }, {});
  const wa = whatsappLink(settings["site.contact"]?.whatsapp, "Assalamu alaikum, I have a question that is not in your FAQ.");
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
  };
  const entries = Object.entries(groups);

  return (
    <>
      {faqs.length > 0 && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }} />}
      <PageHero board path="/faq" modified={STATIC_PAGES_REVIEWED} title="Questions about online Quran classes" intro="Find out what happens after you request a trial, how to ask for a teacher, and what to check before paying. Choose a topic to jump straight to its questions.">
        <div className="mt-6 flex flex-wrap gap-3">
          <a href="#faq-topics" className="btn btn-gold">Browse questions</a>
          <Link href="/contact" prefetch={false} className="btn btn-outline-light">Ask admissions</Link>
        </div>
      </PageHero>
      <section aria-labelledby="faq-start-here" className="page-wrap pt-10 sm:pt-14">
        <h2 id="faq-start-here" className="text-2xl text-mushaf-900">Course, trial, fee and scheduling answers</h2>
        <div className="mt-6 grid gap-x-12 gap-y-8 sm:grid-cols-2">
          {START_HERE.map(({ question, answer, href, label }) => (
            <article key={question} className="border-t-2 border-gold-400 pt-4">
              <h3 className="text-[1.15rem] font-bold text-mushaf-900">{question}</h3>
              <p className="mt-2 leading-relaxed text-ink-soft">{answer}</p>
              <Link href={href} prefetch={false} className="mt-2 inline-flex min-h-11 items-center font-semibold text-leaf-700 underline underline-offset-4">{label}</Link>
            </article>
          ))}
        </div>
      </section>
      <section id="faq-topics" aria-label="Frequently asked questions by topic" className="page-wrap grid scroll-mt-28 gap-10 py-16 sm:py-20 lg:grid-cols-[14rem_1fr]">
        {entries.length > 1 && (
          <nav className="lg:sticky lg:top-24 lg:self-start" aria-label="FAQ topics">
            <p className="mb-2 text-lg font-bold text-mushaf-900">Browse a topic</p><ul className="grid grid-cols-2 gap-x-6 lg:grid-cols-1">
              {entries.map(([cat, items]) => (
                <li key={cat}>
                  <a href={`#${cat.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`} className="flex min-h-11 items-center justify-between gap-3 border-t border-line-strong py-2 font-semibold text-leaf-700">
                    {cat} <span className="font-normal text-ink-soft">{items.length}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
        <div className="space-y-12">
          {entries.length === 0 && <p className="surface p-10 text-center text-ink-soft">Questions are being updated. Please contact us on WhatsApp.</p>}
          {entries.map(([cat, items]) => (
            <section key={cat} id={cat.toLowerCase().replace(/[^a-z0-9]+/g, "-")} className="scroll-mt-28">
              <h2 className="text-[1.6rem] text-mushaf-900">{cat}</h2>
              <div className="mt-5">
                <FaqList faqs={items} defaultOpen={-1} />
              </div>
            </section>
          ))}
        </div>
      </section>
      <CtaBand title="Still have a question?" text="Tell our admissions team what you would like to know about lessons, teachers or enrolment." whatsappHref={wa} />
    </>
  );
}
