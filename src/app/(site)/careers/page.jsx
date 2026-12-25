import { contentMetadata } from "@/lib/seo-metadata";
import { NavigationLink as Link } from "@/components/site/navigation-link";
import { PageHero } from "@/components/site/chrome";
import { getSettings } from "@/lib/site-data";
import { ContactForm } from "@/components/site/contact-form";

export const metadata = contentMetadata(
  { title: "Careers & Opportunities | Online Quran College" },
  { path: "/careers", description: "Register your interest in online Quran teaching, e-learning support or partnership roles at Online Quran College. Share your experience and preferred hours." },
);

const roles = [
  {
    title: "Online Quran Teacher",
    qualification: "Relevant Quran or Tajweed training and experience teaching the subject you apply for.",
    skills: "Clear recitation, patient correction, lesson planning and confidence teaching on video.",
    responsibilities: "Assess the learner’s starting level, deliver one-to-one lessons and record progress.",
    success: "Consistent attendance, timely feedback and documented progress against agreed learning goals.",
  },
  {
    title: "Admissions and Learner Support Coordinator",
    qualification: "Experience in admissions, customer support or education operations.",
    skills: "Clear written English, scheduling across time zones and accurate CRM recordkeeping.",
    responsibilities: "Follow up on enquiries, match learners with suitable courses and teachers, and coordinate trial bookings.",
    success: "Timely first replies, accurate booking records and clear handovers after trials.",
  },
  {
    title: "E-learning Operations Lead",
    qualification: "Experience coordinating an online teaching team or education service.",
    skills: "Team coaching, workflow design, reporting and handling escalations.",
    responsibilities: "Support teachers and coordinators, review service quality and resolve recurring scheduling or handover issues.",
    success: "Fewer unresolved handovers, reliable lesson coverage and regular quality reviews.",
  },
];

export default async function CareersPage() {
  const forms = (await getSettings())["site.forms"] ?? {};
  const consent = forms.careers_consent?.trim() || "I agree that Online Quran College Limited may contact me about my careers enquiry.";
  return (
    <>
      <PageHero board path="/careers" title="Careers & Opportunities" intro="Register your interest in teaching or supporting live online Quran education." />
      <section aria-labelledby="role-profiles" className="page-wrap pt-12 sm:pt-16">
        <h2 id="role-profiles" className="text-2xl sm:text-3xl">Role profiles</h2>
        <p className="mt-3 max-w-2xl text-ink-soft">Use these profiles to decide where your experience fits. The hiring team confirms current openings and next steps.</p>
        <div className="mt-8">
          {roles.map((role) => (
            <article key={role.title} className="grid gap-x-12 gap-y-5 border-t border-gold-300 py-8 lg:grid-cols-[17rem_1fr]">
              <h3 className="text-xl font-bold text-mushaf-900">{role.title}</h3>
              <dl className="grid gap-x-12 gap-y-6 leading-relaxed text-ink-soft sm:grid-cols-2">
                <div><dt className="font-bold text-ink">Qualifications and experience</dt><dd>{role.qualification}</dd></div>
                <div><dt className="font-bold text-ink">Required skills</dt><dd>{role.skills}</dd></div>
                <div><dt className="font-bold text-ink">Key responsibilities</dt><dd>{role.responsibilities}</dd></div>
                <div><dt className="font-bold text-ink">How we measure success</dt><dd>{role.success}</dd></div>
              </dl>
            </article>
          ))}
        </div>
      </section>
      <section className="page-wrap grid items-start gap-10 pt-8 sm:pt-10 lg:grid-cols-2">
        <div className="space-y-5">
          <h2 className="text-2xl sm:text-3xl">Work with an e-learning provider</h2>
          <p>Online Quran College Limited provides live online Quran education. We welcome enquiries from Quran and Arabic teachers, e-learning support professionals and education partners.</p>
          <p>Tell us which role interests you, your relevant experience, the languages you work in and your availability, including your time zone. We’ll contact you if there is a suitable opening. Please keep identity documents and certificates for a later stage.</p>
          <Link href="https://www.linkedin.com/company/online-quran-college-ltd/" className="btn btn-outline">Find us on LinkedIn</Link>
        </div>
        {forms.careers_form_hidden === true ? (
          <div id="careers-form" className="surface scroll-mt-28 p-6">
            <h2 className="text-2xl">Careers registration</h2>
            <p className="mt-2 text-ink-soft">Online registration is currently closed. Check back for updates.</p>
          </div>
        ) : (
          <ContactForm id="careers-form" careerSubject="Careers & Opportunities" consentText={consent} />
        )}
      </section>
    </>
  );
}
