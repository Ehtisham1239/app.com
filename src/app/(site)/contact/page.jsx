import { contentMetadata } from "@/lib/seo-metadata";
import { Mail, MessageCircle, Phone, Send } from "@/components/site/icons";
import { NavigationLink as Link } from "@/components/site/navigation-link";
import { OfficialProfileLinks } from "@/components/site/social-links";
import { PageHero, US_ADMISSIONS } from "@/components/site/chrome";
import { ContactForm } from "@/components/site/contact-form";
import { getSettings } from "@/lib/site-data";
import { whatsappLink } from "@/lib/format";
import { SITE_URL } from "@/lib/config";
import { safeJsonLd } from "@/lib/seo";
import { heroArt } from "@/lib/hero-art";
import { CmsPageSchema } from "@/components/site/custom-code";

export const revalidate = 3600;

export const metadata = contentMetadata({
  seo_title: "Contact Online Quran College | Admissions & Support",
  cover_url: heroArt("/contact").src,
  cover_alt: heroArt("/contact").alt,
}, { path: "/contact", description: "Contact Online Quran College about courses, fees, teacher preferences and class times. Reach our coordinator by WhatsApp, phone, email or the enquiry form." });

export default async function ContactPage() {
  const settings = await getSettings();
  const contact = settings["site.contact"] ?? {};
  const forms = settings["site.forms"] ?? {};
  const wa = whatsappLink(contact.whatsapp, "Assalamu alaikum, I have a question about Online Quran College.");
  const cards = [
    wa && { icon: MessageCircle, label: "WhatsApp", value: "Chat with an advisor", href: wa, external: true, detail: "Ask about availability, teacher preferences or class times" },
    contact.phone && { icon: Phone, label: "Call our UK team", value: contact.phone, href: `tel:${contact.phone.replace(/[^+\d]/g, "")}`, detail: "Discuss enrolment or an existing class with our team" },
    { icon: Phone, label: "Call our US team", value: US_ADMISSIONS.display, href: `tel:${US_ADMISSIONS.phone}`, detail: "Ask about courses, USD fees and a lesson time in your US time zone" },
    contact.email && { icon: Mail, label: "Email", value: contact.email, href: `mailto:${contact.email}`, detail: "Send a detailed enquiry about lessons or fees" },
  ].filter(Boolean);

  return (
    <>
      <CmsPageSchema path="/contact" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd({
        "@context": "https://schema.org", "@type": "ContactPage",
        "@id": `${SITE_URL}/contact#webpage`, url: `${SITE_URL}/contact`, name: "Contact Online Quran College",
        isPartOf: { "@id": `${SITE_URL}/#website` }, mainEntity: { "@id": `${SITE_URL}/#organization` },
      }) }} />
      <PageHero board title="Contact Online Quran College" intro="Tell us what you’d like to learn, when you’re free, or what you need help with in an existing class. We’ll help you work out the next step.">
        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          {wa && <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-gold btn-lg"><MessageCircle className="size-5" />Chat on WhatsApp</a>}
          <a href="#send-message" className="btn btn-outline-light btn-lg"><Send className="size-4" />Send an enquiry</a>
        </div>
      </PageHero>

      <section aria-label="Contact options and enquiry form" className="page-wrap grid items-start gap-8 py-12 sm:gap-12 sm:py-16 lg:grid-cols-[0.88fr_1.12fr]">
        <div className="min-w-0">
          <div id="contact-options" className="mb-6 scroll-mt-24">
            <h2 className="text-[1.8rem] text-mushaf-900">WhatsApp, phone and email</h2>
            <p className="mt-3 leading-relaxed text-ink-soft">Send a quick question on WhatsApp, call the UK or US team, or use the form if you’d like to explain your plans in more detail.</p>
          </div>
          <ul className="border-b border-gold-300">
            {cards.map(({ icon: Icon, label, value, href, external, detail }) => (
              <li key={label} className="border-t border-gold-300">
                <a href={href} target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined} className="flex gap-4 py-4">
                  <Icon className="mt-1 size-6 shrink-0 text-leaf-700" aria-hidden="true" />
                  <span className="min-w-0 flex-1 break-words">
                    <span className="block text-ink-soft">{label}</span>
                    <span className="block text-[1.15rem] font-bold text-leaf-700">{value}</span>
                    <span className="mt-0.5 block text-[0.97rem] leading-relaxed text-ink-soft">{detail}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-6 space-y-3">
            <h3 className="font-semibold text-mushaf-900">Find us online</h3>
            <OfficialProfileLinks social={settings["site.social"]} />
          </div>
          <div className="mt-8 rounded-lg bg-leaf-50 p-6">
            <h3 className="font-semibold text-mushaf-900">Enquiring about your first class?</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">A free trial is a simple way to discuss the learner’s level, course goals and teacher preference before deciding on a suitable learning plan.</p>
            <Link href="/free-trial" className="btn btn-primary mt-4">Register for free</Link>
          </div>
          <div className="mt-8">
            <h3 className="text-xl font-bold text-mushaf-900">What happens next?</h3>
            <ol className="mt-4 space-y-4">
              <li className="flex gap-3"><span className="step-mark shrink-0" aria-hidden="true">1</span><span><strong className="block text-mushaf-900">Tell us what you need</strong><span className="mt-0.5 block leading-relaxed text-ink-soft">Share your question, learner’s needs and preferred contact method.</span></span></li>
              <li className="flex gap-3"><span className="step-mark shrink-0" aria-hidden="true">2</span><span><strong className="block text-mushaf-900">We review your enquiry</strong><span className="mt-0.5 block leading-relaxed text-ink-soft">Our coordinator considers the course, teacher and scheduling details you provide.</span></span></li>
              <li className="flex gap-3"><span className="step-mark shrink-0" aria-hidden="true">3</span><span><strong className="block text-mushaf-900">Agree on the next step</strong><span className="mt-0.5 block leading-relaxed text-ink-soft">We’ll discuss the available options with you before any class plan is confirmed.</span></span></li>
            </ol>
          </div>
        </div>

        <div className="min-w-0">
          <ContactForm id="send-message" consentText={forms.consent_text} alternateContact={wa ? { href: wa, label: "Chat on WhatsApp" } : contact.email ? { href: `mailto:${contact.email}`, label: "Email the college" } : undefined} />
          <p className="mt-4 px-1 text-xs leading-relaxed text-ink-faint">For existing student support, choose “Existing student support” and include the learner’s name and registered email. Please do not send passwords or full payment-card details.</p>
        </div>
      </section>

      <section aria-labelledby="contact-help-heading" className="border-t border-gold-300 bg-cream py-12 sm:py-14">
        <div className="page-wrap">
          <div className="max-w-2xl">
            <h2 id="contact-help-heading" className="text-[1.7rem] text-mushaf-900">Explore before you decide</h2>
            <p className="mt-2 leading-relaxed text-ink-soft">Read the <Link href="/at-a-glance" className="text-leaf-700 underline">college overview</Link> for course options, teacher preferences and trial details.</p>
          </div>
          <ul className="mt-7 grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
            {[{ href: "/courses", title: "Explore Quran courses", text: "Compare Quran reading, Noorani Qaida, Tajweed, Hifz and other learning paths." }, { href: "/pricing", title: "Compare fees and packages", text: "See lesson frequency, prices and which plans include a free trial." }, { href: "/faq", title: "Read common questions", text: "Learn how online lessons, teacher preferences and class scheduling work." }].map(({ href, title, text }) => <li key={href} className="border-t-2 border-gold-400 pt-3"><Link href={href} className="inline-flex min-h-11 items-center text-[1.1rem] font-bold text-mushaf-900 underline decoration-gold-400 decoration-2 underline-offset-4">{title}</Link><p className="mt-1 leading-relaxed text-ink-soft">{text}</p></li>)}
          </ul>
          <div className="board mt-10 flex flex-col items-start justify-between gap-5 rounded-2xl p-6 sm:flex-row sm:items-center sm:p-9">
            <div><h3 className="text-2xl font-bold text-white">Ready to explore a first lesson?</h3><p className="mt-1 max-w-xl leading-relaxed text-white/85">Tell us about the learner and request a free trial to discuss a suitable starting point.</p></div>
            <Link href="/free-trial" className="btn btn-gold shrink-0">Register for free</Link>
          </div>
        </div>
      </section>
    </>
  );
}
