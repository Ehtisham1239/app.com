import { NavigationLink as Link } from "@/components/site/navigation-link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/site/chrome";
import { contentMetadata } from "@/lib/seo-metadata";
import { breadcrumbSchema, safeJsonLd } from "@/lib/seo";
import { SITE_URL } from "@/lib/config";
import { whatsappLink } from "@/lib/format";
import { ACADEMIC_HERO } from "@/lib/academic";
import { getAcademicCourses, getSettings } from "@/lib/site-data";

export const revalidate = 300;
export const metadata = contentMetadata({ title: "Online Academic Tuition: Maths, English & Science | OQC", seo_noindex: false, cover_url: ACADEMIC_HERO.src, cover_alt: ACADEMIC_HERO.alt }, {
  path: "/academic-subjects",
  description: "Live one-to-one online tuition in school and college subjects such as Maths, English and Science. Choose a subject and send a request to admissions.",
});

// Academic tuition lives next to the Quran courses, not inside them. Subjects come from the CMS
// (category "academic", status published); nothing is listed until the owner publishes it.
export default async function AcademicSubjectsPage() {
  const [subjects, settings] = await Promise.all([getAcademicCourses(), getSettings()]);
  if (!subjects.length) notFound();
  const wa = whatsappLink(settings["site.contact"]?.whatsapp, "Assalamu alaikum, I would like help choosing an academic subject.");
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbSchema([{ name: "Academic subjects", path: "/academic-subjects" }], SITE_URL)) }} />
      <PageHero path="/academic-subjects" imageOverride={ACADEMIC_HERO} title="Online tuition for school and college subjects"
        intro={`Live one-to-one online lessons with a tutor in ${subjects.length} subjects, alongside our Quran and Islamic courses. Choose a subject and send a request. Before lessons begin, Admissions tells you which tutor is free, what it costs and whether there is a trial class.`} />
      <section className="page-wrap py-11 sm:py-16" aria-labelledby="subjects-title">
        <h2 id="subjects-title" className="text-2xl sm:text-3xl">Choose a subject</h2>
        <p className="mt-2 max-w-2xl text-ink-soft">Every subject is taught live, one tutor to one student, at the learner’s school level.</p>
        <ul className="mt-7 grid gap-x-12 sm:grid-cols-2">
          {subjects.map((course) => (
            <li key={course.id} id={course.slug} className="flex scroll-mt-24 items-center justify-between gap-4 border-t border-line-strong py-2">
              <h3 className="font-sans text-[1.1rem] tracking-normal">{course.title}</h3>
              <Link href={`/free-trial?course=${course.id}`} className="btn btn-outline btn-sm shrink-0" aria-label={`Book Now: ${course.title}`}>Book Now</Link>
            </li>
          ))}
        </ul>
      </section>
      <section className="page-wrap pb-12" aria-labelledby="how-academic-booking-works">
        <div className="max-w-3xl space-y-4">
          <h2 id="how-academic-booking-works" className="text-2xl sm:text-3xl">How booking works</h2>
          <ol className="list-decimal space-y-2 pl-5 text-ink-soft">
            <li>Press Book Now on the subject you need. The form opens with that subject selected.</li>
            <li>Tell us the learner’s level, time zone and preferred times. For a child, a parent or guardian should complete the request.</li>
            <li>Admissions contacts you to confirm the tutor, the time, the fee and whether a trial class is available for this subject. Nothing is booked until admissions confirms it.</li>
          </ol>
          <p className="text-ink-soft">Looking for the Quran or Arabic instead? See the <Link href="/courses" className="font-semibold text-leaf-700 underline">Quran courses</Link>, the <Link href="/courses/arabic-language" className="font-semibold text-leaf-700 underline">Arabic course</Link> and our guide to <Link href="/learn/islamic-studies-for-kids" className="font-semibold text-leaf-700 underline">Islamic studies for children</Link>.</p>
          <div className="flex flex-wrap gap-3">
            <Link href="/free-trial" className="btn btn-gold">Send a request</Link>
            {wa && <a href={wa} className="btn btn-outline" rel="noopener noreferrer">Ask on WhatsApp</a>}
          </div>
        </div>
      </section>
    </>
  );
}
