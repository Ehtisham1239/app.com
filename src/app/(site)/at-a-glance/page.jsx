import { NavigationLink as Link } from "@/components/site/navigation-link";
import { PageHero } from "@/components/site/chrome";
import { Benefits, FaqList, Steps } from "@/components/site/sections";
import { TrialVideoLink } from "@/components/site/trial-video-link";
import { contentMetadata } from "@/lib/seo-metadata";
import { organizationFacts } from "@/lib/org-facts";
import { breadcrumbSchema, safeJsonLd, STATIC_PAGES_REVIEWED } from "@/lib/seo";
import { SITE_URL } from "@/lib/config";

export const revalidate = 3600;
export const metadata = contentMetadata({ title: "Online Quran College at a Glance: Courses, Trial and Contact", seo_noindex: false }, { path: "/at-a-glance", description: "Everything about Online Quran College on one page: live one-to-one courses, the 3-day free trial, teachers, countries served online, FAQs and contact details." });

const entry = "border-t border-line-strong pt-4";
const jump = "inline-flex min-h-11 items-center underline underline-offset-4";

export default async function Page() {
  const f = await organizationFacts(), c = f.contact;
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbSchema([{ name: "At a glance", path: "/at-a-glance" }], SITE_URL)) }} />
    <PageHero board path="/at-a-glance" title={`${f.name} at a glance`} modified={STATIC_PAGES_REVIEWED} intro={`${f.name} is an online Quran school for children and adults. This page lists every course, the free trial, the teachers, the countries we plan lessons for and how to contact us.`} />
    <div className="page-wrap py-12">
      <nav aria-label="On this page" className="flex flex-wrap gap-x-7 font-semibold text-leaf-700">
        {[["how", "How it works"], ["courses", "Courses"], ["trial", "Free trial and packages"], ["teachers", "Teachers"], ["countries", "Countries"], ["faq", "Questions"], ["contact", "Contact"]].map(([id, label]) => <a key={id} className={jump} href={`#${id}`}>{label}</a>)}
      </nav>
      <section id="how" aria-labelledby="how-h" className="scroll-mt-28 pt-10 sm:pt-12">
        <h2 id="how-h" className="text-3xl">How it works</h2>
        <div className="mt-7"><Steps steps={f.steps} tone="light" /></div>
        <div className="mt-10"><Benefits items={f.benefits} /></div>
      </section>
      <section id="courses" aria-labelledby="courses-h" className="scroll-mt-28 pt-10 sm:pt-12">
        <h2 id="courses-h" className="text-3xl">Courses</h2>
        <ul className="mt-6 grid gap-x-10 gap-y-8 md:grid-cols-2 lg:grid-cols-3">{f.courses.map(row => <li key={row.path} className={entry}><h3 className="text-xl font-bold"><Link className="text-leaf-700 underline underline-offset-4" href={row.path} prefetch={false}>{row.title}</Link></h3><p className="mt-2 text-ink-soft">{row.summary}</p><p className="mt-3 font-semibold text-gold-700">{[row.level, row.age].filter(Boolean).join(". ")}</p>{row.duration && <p className="mt-1 text-ink-soft">{row.duration}</p>}</li>)}</ul>
      </section>
      <section id="trial" aria-labelledby="trial-h" className="scroll-mt-28 pt-10 sm:pt-12">
        <h2 id="trial-h" className="text-3xl">Free trial and packages</h2>
        <p className="mt-4 max-w-3xl text-ink-soft">Every plan except the Weekend plan starts with a 3-day free trial, and no card is needed. Before you enrol, a coordinator agrees the lesson time and the teacher with you and confirms the fee and the currency.{f.familyDiscount ? ` Each additional child from the same family gets ${f.familyDiscount}% off the monthly fee.` : ""}</p>
        <ul className="mt-6 grid gap-x-10 gap-y-8 md:grid-cols-3">{f.plans.map(p => <li key={p.name} className={entry}><h3 className="text-xl font-bold text-mushaf-900">{p.name}</h3>{p.tagline && <p className="text-ink-soft">{p.tagline}</p>}<ul className="mt-3 list-disc space-y-1 pl-5 text-ink-soft marker:text-gold-500">{p.features.map(x => <li key={x}>{x}</li>)}</ul></li>)}</ul>
        <p className="mt-7 flex flex-wrap gap-3"><Link className="btn btn-primary" href="/free-trial" prefetch={false}>Register for free</Link><Link className="btn btn-outline" href="/pricing" prefetch={false}>See fees</Link></p>
        <TrialVideoLink className="mt-7" />
      </section>
      {f.teachers.length > 0 && <section id="teachers" aria-labelledby="teachers-h" className="scroll-mt-28 pt-10 sm:pt-12">
        <h2 id="teachers-h" className="text-3xl">Teachers</h2>
        <p className="mt-4 max-w-3xl text-ink-soft">You can ask for a female teacher when you book. Admissions confirms availability for your course, language and hour. What families say about their lessons is on the <Link className="font-semibold text-leaf-700 underline underline-offset-4" href="/reviews" prefetch={false}>reviews page</Link>.</p>
        <ul className="mt-6 grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">{f.teachers.map(t => <li key={t.path} className={entry}><Link className="text-lg font-bold text-leaf-700 underline underline-offset-4" href={t.path} prefetch={false}>{t.name}</Link>{t.headline && <p className="mt-1 text-ink-soft">{t.headline}</p>}</li>)}</ul>
      </section>}
      <section id="countries" aria-labelledby="countries-h" className="scroll-mt-28 pt-10 sm:pt-12">
        <h2 id="countries-h" className="text-3xl">Where our lessons reach</h2>
        <p className="mt-4 max-w-3xl text-ink-soft">Lessons are live, online and booked on the learner’s own clock. We have no local offices; the country pages are about lesson times and fees.</p>
        <p className="mt-4 flex flex-wrap gap-x-7 font-semibold text-leaf-700">{f.markets.map(m => <Link key={m.path} className={jump} href={m.path} prefetch={false}>{m.name}</Link>)}<Link className={jump} href="/locations" prefetch={false}>All countries and cities</Link></p>
      </section>
      <section id="faq" aria-labelledby="faq-h" className="scroll-mt-28 pt-10 sm:pt-12">
        <h2 id="faq-h" className="text-3xl">Questions</h2>
        <div className="mt-6 max-w-3xl"><FaqList faqs={f.faqs.slice(0, 12)} defaultOpen={-1} /></div>
        <p className="mt-4"><Link className="font-semibold text-leaf-700 underline underline-offset-4" href="/faq" prefetch={false}>All questions and answers</Link></p>
      </section>
      <section id="contact" aria-labelledby="contact-h" className="board mt-12 scroll-mt-28 rounded-2xl px-6 py-9 sm:px-10 sm:py-12">
        <h2 id="contact-h" className="text-3xl text-white">Contact {f.name}</h2>
        <ul className="mt-5 space-y-2 text-white/90">{c.email && <li>Email: <a className="underline" href={`mailto:${c.email}`}>{c.email}</a></li>}{c.phone && <li>Phone: <a className="underline" href={`tel:${c.phone.replace(/[^+\d]/g, "")}`}>{c.phone}</a></li>}{c.whatsapp && <li>WhatsApp: <a className="underline" href={`https://wa.me/${c.whatsapp}`}>message us</a></li>}{c.hours && <li>Class slots: {c.hours}</li>}</ul>
        <p className="mt-6 text-[0.95rem] text-white/80">Assistants and apps can read the same facts as plain text in <a className="underline" href="/llms-full.txt">llms-full.txt</a>.</p>
      </section>
    </div>
  </>;
}
