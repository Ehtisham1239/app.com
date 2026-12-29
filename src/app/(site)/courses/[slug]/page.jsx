import { SEARCH_INTENTS } from "@/lib/search-intent";
import { isAcademicCourse } from "@/lib/academic";
import { supplementalCourseFaqs } from "@/lib/course-support";
import { ContentImage } from "@/components/site/content-image";
import { SITE_URL } from "@/lib/config";
import { safeJsonLd, faqSchema, breadcrumbSchema } from "@/lib/seo";
import { contentMetadata, publicImageUrl } from "@/lib/seo-metadata";
import { courseSchema, courseOffers } from "@/lib/course-schema";
import { courseHeading } from "@/lib/course-heading";
import { courseReading } from "@/lib/course-reading";
import { NavigationLink as Link } from "@/components/site/navigation-link";
import { notFound } from "next/navigation";
import { CheckCircle2, MessageCircle } from "@/components/site/icons";
import { PageHero } from "@/components/site/chrome";
import { CourseCard, FaqList, TeacherCard, Testimonials } from "@/components/site/sections";
import { ALL_POSTS_LIMIT, getCourse, getCourses, getFaqs, getPlans, getPosts, getPublishedSlugs, getSettings, getTeachers, getTestimonials } from "@/lib/site-data";
import { courseTeachers } from "@/lib/teacher-courses";
import { fullReviews } from "@/lib/review-topics";
import { topicArticles } from "@/lib/article-resources";
import { TopicArticles } from "@/components/site/topic-articles";
import { cleanHtml } from "@/lib/sanitize";
import { KeyFacts, QuranPath } from "@/components/site/key-facts";
import { courseFacts } from "@/lib/key-facts";
import { formatMoney, truncate, stripHtml, whatsappLink } from "@/lib/format";

export const revalidate = 3600;
export const dynamicParams = true;

export async function generateStaticParams() {
  const { courses } = await getPublishedSlugs();
  return courses.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const course = await getCourse(slug);
  if (!course) return { title: "Course not found" };
  const description = course.seo_description || truncate(course.summary || stripHtml(course.description_html), 158);
  return contentMetadata(course, { path: `/courses/${course.slug}`, description });
}

export default async function CoursePage({ params }) {
  const { slug } = await params;
  const course = await getCourse(slug);
  if (!course) notFound();
  const [courses, faqs, plans, settings, posts, allTeachers, testimonials] = await Promise.all([getCourses(), getFaqs(), getPlans(), getSettings(), getPosts(ALL_POSTS_LIMIT), getTeachers(), getTestimonials()]);
  const savedCourseFaqs = faqs.filter((f) => f.course_id === course.id);
  const courseFaqs = savedCourseFaqs.length ? savedCourseFaqs : supplementalCourseFaqs(course.slug);
  const academic = isAcademicCourse(course);
  // Academic subjects get no generic Quran FAQs: they carry the 3-day trial and fee answers, which are not promised for tuition.
  const generalFaqs = academic ? [] : faqs.filter((f) => !f.course_id && !f.category.startsWith("Market:")).slice(0, Math.max(0, 5 - courseFaqs.length));
  const others = courses.filter((c) => c.slug !== course.slug && isAcademicCourse(c) === isAcademicCourse(course)).slice(0, 3);
  const prices = plans.filter((p) => p.course_id === course.id && p.billing_period === "monthly").flatMap((p) => p.prices.filter((x) => x.currency === "USD").map((x) => x.amount_minor));
  const fromPrice = prices.length ? Math.min(...prices) : null;
  const wa = whatsappLink(settings["site.contact"]?.whatsapp, `Assalamu alaikum, I am interested in the ${course.title} course.`);

  // People before promises: who teaches the course and what families wrote. The reviews are about Quran lessons, so school subjects do not show them.
  const teachers = academic ? [] : courseTeachers(course.slug, allTeachers);
  const reviews = academic ? [] : fullReviews(testimonials);

  const intent = SEARCH_INTENTS[`/courses/${course.slug}`];
  const moreArticles = topicArticles(`/courses/${course.slug}`, posts, courseReading(course.slug).map(({ href }) => href));
  const jsonLd = courseSchema({ ...course, cover_url: publicImageUrl(course.cover_url) }, SITE_URL, settings["site.identity"]?.name, courseOffers(plans, course.id));

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbSchema([{ name: "Courses", path: "/courses" }, { name: course.title, path: `/courses/${course.slug}` }], SITE_URL)) }} />
      {[...courseFaqs, ...generalFaqs].length > 0 && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(faqSchema([...courseFaqs, ...generalFaqs])) }} />}
      {jsonLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }} />}
      <PageHero path={`/courses/${course.slug}`} mainEntity={jsonLd?.["@id"]} title={courseHeading(course)} intro={SEARCH_INTENTS[`/courses/${course.slug}`]?.intro || truncate(course.summary || "", 180)} arabic={course.arabic_title} visual={<ContentImage src={course.cover_url} alt={course.cover_alt} priority sizes="(max-width: 1024px) 100vw, 600px" className="aspect-[3/2] w-full object-cover" />}>
        <nav aria-label="Breadcrumb" className="mt-5 text-sm text-ink-soft"><Link href="/courses" className="underline">Courses</Link> / <span aria-current="page">{course.title}</span></nav>
        <div className="mt-6 flex flex-wrap gap-3"><Link href={`/free-trial?course=${course.id}`} className="btn btn-gold">{academic ? "Send a request" : "Register for free"}</Link>{wa && <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-outline-light"><MessageCircle className="size-5" aria-hidden="true" /> Ask a question</a>}</div>
      </PageHero>
      {!academic && <KeyFacts facts={courseFacts(course, plans)} label={`${course.title}: key facts`} />}

      <div className="page-wrap grid gap-12 py-16 lg:grid-cols-[1fr_20rem]">
        <div className="min-w-0">
          {intent && <h2 className="mb-5 text-2xl sm:text-3xl">{intent.heading}</h2>}
          {course.description_html && <div className="prose-oqc" dangerouslySetInnerHTML={{ __html: cleanHtml(course.description_html) }} />}
          {!academic && <QuranPath current={course.slug} courses={courses} />}

          {courseReading(course.slug).length > 0 && <nav aria-labelledby="course-reading" className="mt-10"><h2 id="course-reading" className="text-2xl">Further reading</h2><ul className="mt-4 grid gap-x-8 sm:grid-cols-2">{courseReading(course.slug).map(({ label, href }) => <li key={href}><Link href={href} className="flex min-h-11 items-center border-t border-line-strong py-2 font-semibold text-leaf-700">{label}</Link></li>)}</ul></nav>}
          {moreArticles.length > 0 && <div className="mt-10"><TopicArticles id="course-topic-articles" heading="More articles on this subject" links={moreArticles} /></div>}
          {course.slug === "arabic-language" && (
            <p className="mt-8 text-ink-soft">If you read the Quran aloud already, begin with <Link href="/blog/arabic-for-quran-readers" prefetch={false} className="font-semibold text-leaf-700 underline underline-offset-4">eighteen small words that keep coming back</Link>.</p>
          )}
          {!academic && <section className="surface mt-10 space-y-3 p-6"><h2 className="text-2xl">Lesson hours where you live</h2><p>Each page shows the hours on your own clock and what the fees look like there.</p><div className="flex flex-wrap gap-3"><Link href="/locations/united-states" className="btn btn-outline">USA families</Link><Link href="/locations/united-kingdom" className="btn btn-outline">UK families</Link><Link href="/locations/canada" className="btn btn-outline">Canadian families</Link><Link href="/locations/australia" className="btn btn-outline">Australian families</Link><Link href="/locations/united-arab-emirates" className="btn btn-outline">UAE families</Link><Link href="/learn" className="btn btn-outline">Learning guides</Link></div></section>}
          {course.outcomes?.length > 0 && (
            <section className="mt-12">
              <h2 className="text-[1.9rem] text-mushaf-900">What you will learn</h2>
              <ul className="mt-6 grid gap-x-8 sm:grid-cols-2">
                {course.outcomes.map((o) => (
                  <li key={o} className="flex gap-3 border-t border-line-strong py-3 text-ink">
                    <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-leaf-600" aria-hidden="true" />
                    {o}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {course.course_modules?.length > 0 && (
            <section className="mt-14">
              <h2 className="text-[1.9rem] text-mushaf-900">Course outline</h2>
              <ol className="mt-6 space-y-6">
                {course.course_modules.map((m, i) => (
                  <li key={m.id} className="border-t border-gold-300 pt-5">
                    <div className="flex gap-4">
                      <span className="step-mark shrink-0" aria-hidden="true">{i + 1}</span>
                      <div>
                        <h3 className="text-[1.08rem] font-bold text-mushaf-900">{m.title}</h3>
                        {m.objectives && <p className="mt-1.5 text-[0.95rem] leading-relaxed text-ink-soft">{m.objectives}</p>}
                        {m.topics?.length > 0 && (
                          <ul className="mt-3 flex flex-wrap gap-2">
                            {m.topics.map((t) => (
                              <li key={t} className="rounded-full bg-paper px-3 py-1 text-[0.82rem] text-ink-soft ring-1 ring-line">
                                {t}
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
            </section>
          )}

          {teachers.length > 0 && (
            <section className="mt-14" aria-labelledby="course-teachers">
              <h2 id="course-teachers" className="text-[1.9rem] text-mushaf-900">{teachers.length > 1 ? "Teachers of this course" : "A teacher of this course"}</h2>
              <p className="mt-3 max-w-2xl text-ink-soft">You can ask for a teacher by name on the trial form. Admissions checks who is free at your hour.</p>
              <div className="mt-6 grid gap-5 sm:grid-cols-2">{teachers.map((teacher) => <TeacherCard key={teacher.id} teacher={teacher} />)}</div>
            </section>
          )}

          {(courseFaqs.length > 0 || generalFaqs.length > 0) && (
            <section className="mt-14">
              <h2 className="text-[1.9rem] text-mushaf-900">Questions about this course</h2>
              <div className="mt-6">
                <FaqList faqs={[...courseFaqs, ...generalFaqs]} defaultOpen={-1} />
              </div>
            </section>
          )}
        </div>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="surface overflow-hidden">
            <div className="board px-6 py-5">
              <p className="text-lg font-semibold text-gold-300">At a glance</p>
              {fromPrice === null && <p className="mt-2 text-sm text-white/80">{academic ? "Admissions confirms the fee for this subject before lessons begin." : "The fee depends on how many lessons you take a week."}</p>}
              {fromPrice !== null && (
                <p className="mt-2 text-white/80">
                  From <span className="font-display text-3xl text-white">{formatMoney(fromPrice, "USD")}</span> /month
                </p>
              )}
            </div>
            <dl className="divide-y divide-line px-6 text-[0.95rem]">
              {[["Who it is for", course.age_group], ["Level", course.level], ...(course.duration_text ? [["Typical duration", course.duration_text]] : [])].map(([term, detail]) => (
                <div key={term} className="py-4">
                  <dt className="text-ink-soft">{term}</dt>
                  <dd className="font-semibold text-ink">{detail}</dd>
                </div>
              ))}
            </dl>
            <div className="space-y-2 p-6 pt-2">
              <Link href={`/free-trial?course=${course.id}`} className="btn btn-primary w-full">
                {academic ? "Send a request" : "Register for free"}
              </Link>
              {!academic && (
                <Link href="/pricing" className="btn btn-ghost w-full">
                  See the fees
                </Link>
              )}
              {academic && <Link href="/academic-subjects" className="btn btn-ghost w-full">All academic subjects</Link>}
            </div>
          </div>
        </aside>
      </div>

      {reviews.length > 0 && (
        <section className="border-t border-line py-14" aria-labelledby="course-reviews">
          <div className="page-wrap">
            <h2 id="course-reviews" className="text-[1.9rem] text-mushaf-900">What families say about the lessons</h2>
            <div className="mt-7"><Testimonials items={reviews} swipe /></div>
            <p className="mt-4 text-ink-soft">Sent through our website and shown with permission, unedited. <Link href="/reviews" className="font-semibold text-leaf-700 underline underline-offset-4">Read all reviews</Link></p>
          </div>
        </section>
      )}

      {others.length > 0 && (
        <section className="border-t border-gold-300 bg-cream py-14">
          <div className="page-wrap">
            <h2 className="text-[1.9rem] text-mushaf-900">Other courses</h2>
            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {others.map((c) => (
                <CourseCard key={c.slug} course={c} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
