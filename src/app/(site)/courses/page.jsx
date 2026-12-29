import { contentMetadata } from "@/lib/seo-metadata";
import { NavigationLink as Link } from "@/components/site/navigation-link";
import { PageHero } from "@/components/site/chrome";
import CourseFinder from "@/components/site/course-finder";
import { PracticeBox } from "@/components/site/article-practice";
import { CourseCard, CoursesGrid, CtaBand } from "@/components/site/sections";
import { getAcademicCourses, getQuranCourses, getSettings } from "@/lib/site-data";
import { whatsappLink } from "@/lib/format";
import { SITE_URL } from "@/lib/config";
import { courseListSchema } from "@/lib/course-schema";
import { safeJsonLd, STATIC_PAGES_REVIEWED } from "@/lib/seo";

export const revalidate = 3600;

export const metadata = contentMetadata({ title: "Online Quran Courses: Noorani Qaida, Tajweed & Hifz", seo_noindex: false }, { path: "/courses", description: "Find the right live Quran course for your level. Start with Arabic letters, practise recitation with Tajweed or compare Hifz and revision options." });

const internationalGuides = [
  ["/blog/online-quran-class-fees-uk-comparison", "the UK", "What a month costs, and what to compare before you pay."],
  ["/blog/online-quran-lessons-usa-time-zones", "the USA", "Six US time zones, and what daylight saving does to a lesson."],
  ["/blog/online-quran-lessons-canada-time-zones", "Canada", "Lesson times from Halifax to Vancouver, and the clock changes in 2027."],
  ["/blog/quran-lessons-australia-time-zones", "Australia", "Why Sydney and Brisbane are an hour apart in summer."],
  ["/blog/online-quran-lessons-uae-families", "the UAE", "Who sits with the child, which language, and your lesson hour in July."],
];

const learningGoals = [
  { id: "reading", label: "Reading & Tajweed", slugs: ["noorani-qaida", "quran-nazara", "tajweed"] },
  { id: "memorisation", label: "Memorisation", slugs: ["hifz-quran"] },
  { id: "understanding", label: "Arabic & Islamic studies", slugs: ["arabic-language", "quran-translation", "hadith-translation"] },
];

const startingPoints = [
  { slug: "noorani-qaida", label: "Start with Arabic letters", detail: "Learn the letters, the short vowels and how letters join into words." },
  { slug: "quran-nazara", label: "Read the Quran aloud", detail: "Read a few lines to a teacher and put each mistake right as you go." },
  // A learning page, not a CMS course record, so it is always available.
  { slug: "tajweed", always: true, label: "Correct your Tajweed", detail: "Recite to a teacher who listens for letters, stretching and stops." },
  { slug: "hifz-quran", label: "Memorise the Quran", detail: "Learn new verses and keep the old ones, with revision every day." },
];

export default async function CoursesPage() {
  const [courses, academic, settings] = await Promise.all([getQuranCourses(), getAcademicCourses(), getSettings()]);
  const courseSlugs = new Set(courses.map(({ slug }) => slug));
  const availableStartingPoints = startingPoints.filter(({ slug, always }) => always || courseSlugs.has(slug));
  const goals = learningGoals.filter(({ slugs }) => slugs.some((slug) => courseSlugs.has(slug)))
    .map(({ id, label }) => ({ id, label }));
  const entries = courses.map((course) => ({
    slug: course.slug,
    goal: learningGoals.find(({ slugs }) => slugs.includes(course.slug))?.id ?? "",
    card: <CourseCard course={course} />,
  }));
  const wa = whatsappLink(settings["site.contact"]?.whatsapp, "Assalamu alaikum, could you help me choose a Quran course?");
  return (
    <>
      {courses.length > 0 && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(courseListSchema(courses, SITE_URL)) }} />}
      <PageHero path="/courses" modified={STATIC_PAGES_REVIEWED}
        title="Online Quran courses for every age and level"
        intro="Still learning the Arabic letters? Start with Noorani Qaida. Already reading? Go to Tajweed or Hifz. If you are somewhere in between, a teacher will hear you read in the trial and tell you."
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#all-courses" className="btn btn-gold">
            Browse courses
          </a>
          <Link href="/free-trial" className="btn btn-outline-light">
            Register for free
          </Link>
          <Link href="/pricing" className="btn btn-outline-light">
            See fees
          </Link>
        </div>
      </PageHero>
      {availableStartingPoints.length > 0 && <section className="bg-leaf-50" aria-labelledby="starting-point">
        <div className="page-wrap py-9 sm:py-12">
          <h2 id="starting-point" className="text-2xl text-mushaf-900 sm:text-3xl">Find your starting point</h2>
          <ul className="mt-6 grid gap-x-8 gap-y-6 sm:grid-cols-2 xl:grid-cols-4">
            {availableStartingPoints.map(({ slug, label, detail }) => (
              <li key={slug} className="border-t-2 border-gold-400 pt-3">
                <Link href={`/courses/${slug}`} className="inline-flex min-h-11 items-center text-[1.1rem] font-bold text-mushaf-900 underline decoration-gold-400 decoration-2 underline-offset-4">{label}</Link>
                <p className="mt-1 leading-relaxed text-ink-soft">{detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>}
      <section id="check-your-level" className="page-wrap scroll-mt-24 pt-11 sm:pt-16" aria-labelledby="check-your-level-title">
        <div className="max-w-[44rem]">
          <h2 id="check-your-level-title" className="text-2xl text-mushaf-900 sm:text-3xl">Not sure? Check it in five short steps</h2>
          <p className="mt-3 text-ink-soft">Read aloud and compare. The first step that doesn’t go well shows you where to begin.</p>
          <div className="mt-5"><PracticeBox tool="start" path="/courses" /></div>
        </div>
      </section>
      <section id="all-courses" className="page-wrap scroll-mt-24 py-11 sm:py-16" aria-labelledby="all-courses-title">
        <h2 id="all-courses-title" className="mb-6 text-2xl text-mushaf-900 sm:text-3xl">All online Quran courses</h2>
        {goals.length ? <CourseFinder goals={goals} entries={entries} /> : <CoursesGrid courses={courses} />}
      </section>
      <section className="page-wrap pb-12" aria-labelledby="choose-course">
        <div className="max-w-3xl space-y-4">
          <h2 id="choose-course" className="text-2xl sm:text-3xl">How to choose your starting course</h2>
          <p>If you are still learning the letters, or join them slowly, start with Noorani Qaida. If you can read words but are not sure of the rules, look at our <Link href="/courses/tajweed" className="text-leaf-700 underline">online Tajweed classes</Link>. Hifz is for people who already read well. Arabic and translation are about understanding, so you can take them at any reading level. In the meantime, there are <Link href="/free-quran-learning-resources" className="text-leaf-700 underline">free Quran learning resources</Link> to practise with at home.</p>
          <p>For a child’s first lesson, read the <Link href="/learn/quran-for-kids" className="text-leaf-700 underline">guide to Quran classes for kids</Link>. If you are an adult starting from the alphabet, or coming back after years away, there is a <Link href="/learn/quran-for-adults" className="text-leaf-700 underline">Quran guide for adult beginners</Link>. You can also <Link href="/learn/female-quran-teacher" className="text-leaf-700 underline">request a female Quran teacher</Link>.</p>
          <p>Before regular lessons begin, the coordinator agrees the days, the time on your clock, the teacher and the fee with you. The <Link href="/pricing" className="text-leaf-700 underline">package details</Link> and the <Link href="/refund-policy" className="text-leaf-700 underline">refund policy</Link> are there to read first. For anything else, use the <Link href="/contact" className="text-leaf-700 underline">contact form</Link>.</p>
        </div>
      </section>
      <section className="border-y border-gold-300 bg-cream py-12 sm:py-14" aria-labelledby="international-quran-classes">
        <div className="page-wrap space-y-4">
          <h2 id="international-quran-classes" className="text-2xl sm:text-3xl">Online Quran classes for families abroad</h2>
          <p className="max-w-3xl">You join from home, wherever that is. Tell us your city, a day and an hour that suit you, and what the learner can read now. We look for a teacher who is free at that hour and agree the time with you before you enrol.</p>
          <ul aria-label="Planning guides by market" className="grid list-none gap-x-10 gap-y-5 py-2 sm:grid-cols-2 lg:grid-cols-3">
            {internationalGuides.map(([href, market, detail]) => (
              <li key={href} className="border-t border-gold-400 pt-2">
                <Link href={href} className="inline-flex min-h-11 items-center font-semibold text-leaf-700 underline underline-offset-4">Quran lesson planning in {market}</Link>
                <p className="text-ink-soft">{detail}</p>
              </li>
            ))}
          </ul>
          <p>Country lesson guides: <Link href="/locations/united-kingdom" className="text-leaf-700 underline">UK</Link>, <Link href="/locations/united-states" className="text-leaf-700 underline">USA</Link>, <Link href="/locations/canada" className="text-leaf-700 underline">Canada</Link>, <Link href="/locations/australia" className="text-leaf-700 underline">Australia</Link> and <Link href="/locations/united-arab-emirates" className="text-leaf-700 underline">UAE</Link>.</p>
          <p className="max-w-3xl">Compare <Link href="/pricing" className="text-leaf-700 underline">fees and packages</Link> or <Link href="/free-trial" className="text-leaf-700 underline">request a trial in your time zone</Link>.</p>
        </div>
      </section>
      {academic.length > 0 && (
        <section className="page-wrap pt-12 sm:pt-14" aria-labelledby="academic-subjects-teaser">
          <div className="flex flex-wrap items-center justify-between gap-5">
            <div>
              <h2 id="academic-subjects-teaser" className="text-2xl sm:text-3xl">Academic tuition for school and college subjects</h2>
              <p className="mt-2 max-w-2xl text-ink-soft">Live one-to-one online tutoring in {academic.length} school and college subjects. Before lessons begin, Admissions tells you which tutor is free, what it costs and whether there is a trial.</p>
            </div>
            <Link href="/academic-subjects" className="btn btn-outline">View academic subjects</Link>
          </div>
        </section>
      )}
      <CtaBand
        title="Not sure where to start?"
        text="Tell us the learner’s age and what they can read now. A coordinator will suggest a course and arrange a free trial."
        whatsappHref={wa}
      />
    </>
  );
}
