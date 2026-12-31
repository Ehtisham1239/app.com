import { SEARCH_INTENTS } from "@/lib/search-intent";
import { contentMetadata } from "@/lib/seo-metadata";
import { NavigationLink as Link } from "@/components/site/navigation-link";
import { PageHero } from "@/components/site/chrome";
import { DirectorySearch } from "@/components/site/directory-search";
import { CtaBand, FaqList, TeacherCard } from "@/components/site/sections";
import { faqSchema, safeJsonLd } from "@/lib/seo";
import { getSettings, getTeachers } from "@/lib/site-data";
import { whatsappLink } from "@/lib/format";
import { teacherListSchema } from "@/lib/teacher-schema";
import { SITE_URL } from "@/lib/config";

export const revalidate = 3600;

// Searches that reach this page (28 days to 22 Dec 2026): "online quran teachers", "online quran teacher female".
export const metadata = contentMetadata({ title: "Online Quran Teachers: Female & Male Tutors", seo_noindex: false }, { path: "/teachers", description: "Meet our online Quran teachers, female and male. See what each one teaches, their qualifications and languages, and ask for the teacher you prefer." });

const STANDARDS = [
  { title: "Qualifications", text: "Ask Admissions what the teacher we suggest is qualified in and whom they have taught. Do it before you enrol." },
  { title: "A female teacher", text: "Choose it on the trial form. Admissions checks who is available for your course, your hour and your language." },
  { title: "The language of the lesson", text: "Say which language the learner follows best, and we look for a teacher who explains in it." },
  { title: "Hearing about progress", text: "Ask the teacher how you will hear about progress, and whom to speak to if something is not right." },
];

// Answers restate only what this page and the trial form already say: a preference
// is requested, Admissions confirms availability, and nothing is guaranteed.
const TEACHER_FAQS = [
  { question: "Can I choose a female Quran teacher?", answer: "Yes. Choose \u201cFemale teacher\u201d on the trial form. Admissions checks who is free at your hour and in your language, and tells you before any lesson is arranged." },
  { question: "Can a parent sit in on a child\u2019s lesson?", answer: "Tell Admissions that you would like to sit in, and they will explain how you join and how the lesson link reaches you." },
  { question: "How do I check a teacher\u2019s qualifications?", answer: "Each profile on this page lists qualifications, languages and years of teaching. If you want to know more about the teacher we suggest for your course, ask Admissions before you enrol." },
  { question: "Can I change teacher later?", answer: "Ask Admissions. They will tell you who else is free at your hour. We cannot promise one particular teacher." },
];

export default async function TeachersPage() {
  const [teachers, settings] = await Promise.all([getTeachers(), getSettings()]);
  const wa = whatsappLink(settings["site.contact"]?.whatsapp, "Assalamu alaikum, I would like to know about your teachers.");
  const people = teacherListSchema(teachers, SITE_URL);
  const entries = teachers.map((teacher) => {
    const language = (teacher.languages ?? []).map(value => value.trim()).filter(Boolean);
    const gender = teacher.gender === "female" ? ["Female"] : teacher.gender === "male" ? ["Male"] : [];
    return {
      id: teacher.slug,
      text: [teacher.display_name, teacher.headline, ...language, ...(teacher.specialties ?? [])].filter(Boolean).join(" "),
      values: { language, gender },
      content: <TeacherCard teacher={teacher} />,
    };
  });
  const facets = [
    { key: "language", label: "Teaching language", allLabel: "All languages" },
    { key: "gender", label: "Teacher preference", allLabel: "Any teacher" },
  ].map(facet => ({ ...facet, options: [...new Set(entries.flatMap(({ values }) => values[facet.key]))].sort() }));
  return (
    <>
      {people && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(people) }} />}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(faqSchema(TEACHER_FAQS)) }} />
      <PageHero board path="/teachers" title={SEARCH_INTENTS["/teachers"].heading} intro={SEARCH_INTENTS["/teachers"].intro} />
      <section className="page-wrap py-14 sm:py-16">
        {teachers.length > 0 ? (
          <>
          <h2 className="mb-5 text-2xl sm:text-3xl">Find a teacher</h2>
          <DirectorySearch entries={entries} facets={facets} searchLabel="Search by name or subject" itemName="teacher" listClassName="grid gap-5 sm:grid-cols-2 lg:grid-cols-4" />
          </>
        ) : (
          <div className="grid gap-5 md:grid-cols-2">
            {STANDARDS.map(({ title, text }) => (
              <div key={title} className="border-t-2 border-gold-400 pt-4">
                <h2 className="font-sans text-[1.12rem] font-bold text-mushaf-900">{title}</h2>
                <p className="mt-1.5 leading-relaxed text-ink-soft">{text}</p>
              </div>
            ))}
            <div className="rounded-[var(--radius-card)] border border-gold-300 bg-gold-50 p-7 md:col-span-2">
              <p className="text-[1.02rem] text-ink">
                Public teacher profiles are not currently displayed. Before enrolment, ask Admissions to confirm the proposed teacher’s qualifications, experience, teaching language and availability.
              </p>
              <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
                <Link href="/free-trial" className="inline-flex min-h-11 items-center font-semibold text-leaf-700 underline underline-offset-4">
                  Meet a teacher in a free trial
                </Link>
                <Link href="/learn/female-quran-teacher" className="inline-flex min-h-11 items-center font-semibold text-leaf-700 underline underline-offset-4">
                  Learning with a female teacher
                </Link>
              </div>
            </div>
          </div>
        )}
      </section>
      <section aria-labelledby="parent-checklist" className="border-y border-gold-300 bg-cream py-14">
        <div className="page-wrap">
          <h2 id="parent-checklist" className="text-3xl text-mushaf-900">What to ask before regular lessons</h2>
          <p className="mt-3 max-w-3xl leading-relaxed text-ink-soft">A profile tells you only so much. Ask Admissions, or the teacher in the trial, whatever matters to your family.</p>
          <div className="mt-8 grid gap-x-12 gap-y-8 sm:grid-cols-2">
            <article className="border-t-2 border-gold-400 pt-4">
              <h3 className="text-[1.12rem] font-bold text-mushaf-900">About the teacher</h3>
              <p className="mt-2 leading-relaxed text-ink-soft">Have you taught someone at this level before? Which languages do you explain in? Is this hour yours every week?</p>
            </article>
            <article className="border-t-2 border-gold-400 pt-4">
              <h3 className="text-[1.12rem] font-bold text-mushaf-900">About progress</h3>
              <p className="mt-2 leading-relaxed text-ink-soft">What will we work on first? How do you check what was learned last week? How will I hear about it if my child is stuck?</p>
            </article>
            <article className="border-t-2 border-gold-400 pt-4">
              <h3 className="text-[1.12rem] font-bold text-mushaf-900">About a child’s lesson</h3>
              <p className="mt-2 leading-relaxed text-ink-soft">Can I sit in? Are lessons recorded, who can watch a recording, and how long is it kept? Who do I speak to if something worries me?</p>
            </article>
            <article className="border-t-2 border-gold-400 pt-4">
              <h3 className="text-[1.12rem] font-bold text-mushaf-900">About the plan</h3>
              <p className="mt-2 leading-relaxed text-ink-soft">What does a month cost in my currency? What happens when we miss a class or need to move it? Does this plan start with the free trial? (The Weekend plan does not.)</p>
            </article>
          </div>
          <p className="mt-8 max-w-3xl leading-relaxed text-ink-soft">For adults there are <Link href="/blog/how-to-choose-an-online-quran-teacher-as-an-adult-learner" prefetch={false} className="font-semibold text-leaf-700 underline underline-offset-4">six questions, and what the answers tell you</Link>. For small children read <Link href="/blog/how-to-find-a-patient-and-experienced-quran-teacher-for-young-children" prefetch={false} className="font-semibold text-leaf-700 underline underline-offset-4">how to find a patient teacher</Link>. And once you have begun, compare your lessons with <Link href="/blog/online-quran-reading-lessons-for-adults-choosing-a-teacher" prefetch={false} className="font-semibold text-leaf-700 underline underline-offset-4">what the first three should look like</Link>.</p>
          <Link href="/free-trial" className="mt-3 inline-flex min-h-11 items-center font-semibold text-leaf-700 underline underline-offset-4">Ask these in a free trial</Link>
        </div>
      </section>
      <section aria-labelledby="teacher-questions" className="page-wrap pt-14">
        <h2 id="teacher-questions" className="text-3xl">Questions about teachers</h2>
        <div className="mt-6 max-w-3xl"><FaqList faqs={TEACHER_FAQS} defaultOpen={0} /></div>
      </section>
      <CtaBand title="Meet your teacher in a 3-day free trial" text="Tell us your hour and whether you would like a female teacher. Admissions checks who is free and gets back to you. Every plan except the Weekend plan starts with the trial." whatsappHref={wa} />
    </>
  );
}
