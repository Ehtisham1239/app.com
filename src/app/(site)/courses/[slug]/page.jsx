import { SEARCH_INTENTS } from "@/lib/search-intent";
import { ACADEMIC_HERO, isAcademicCourse } from "@/lib/academic";
import { COURSE_SUPPORT, supplementalCourseFaqs } from "@/lib/course-support";
import { ContentImage } from "@/components/site/content-image";
import { SITE_URL } from "@/lib/config";
import { safeJsonLd, faqSchema, breadcrumbSchema } from "@/lib/seo";
import { contentMetadata, publicImageUrl } from "@/lib/seo-metadata";
import { courseSchema } from "@/lib/course-schema";
import { courseHeading } from "@/lib/course-heading";
import { courseReading } from "@/lib/course-reading";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CalendarClock, CheckCircle2, GraduationCap, MessageCircle, Users } from "@/components/site/icons";
import { PageHero } from "@/components/site/chrome";
import { CourseCard, FaqList } from "@/components/site/sections";
import { getCourse, getCourses, getFaqs, getPlans, getPublishedSlugs, getSettings } from "@/lib/site-data";
import { cleanHtml } from "@/lib/sanitize";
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
  const [courses, faqs, plans, settings] = await Promise.all([getCourses(), getFaqs(), getPlans(), getSettings()]);
  const savedCourseFaqs = faqs.filter((f) => f.course_id === course.id);
  const courseFaqs = savedCourseFaqs.length ? savedCourseFaqs : supplementalCourseFaqs(course.slug);
  const academic = isAcademicCourse(course);
  // Academic subjects get no generic Quran FAQs: they carry the 3-day trial and fee answers, which are not promised for tuition.
  const generalFaqs = academic ? [] : faqs.filter((f) => !f.course_id && !f.category.startsWith("Market:")).slice(0, Math.max(0, 5 - courseFaqs.length));
  const others = courses.filter((c) => c.slug !== course.slug && isAcademicCourse(c) === isAcademicCourse(course)).slice(0, 3);
  const prices = plans.filter((p) => p.course_id === course.id && p.billing_period === "monthly").flatMap((p) => p.prices.filter((x) => x.currency === "USD").map((x) => x.amount_minor));
  const fromPrice = prices.length ? Math.min(...prices) : null;
  const wa = whatsappLink(settings["site.contact"]?.whatsapp, `Assalamu alaikum, I am interested in the ${course.title} course.`);

  const intent = SEARCH_INTENTS[`/courses/${course.slug}`];
  const jsonLd = courseSchema({ ...course, cover_url: publicImageUrl(course.cover_url) }, SITE_URL, settings["site.identity"]?.name);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbSchema([{ name: "Courses", path: "/courses" }, { name: course.title, path: `/courses/${course.slug}` }], SITE_URL)) }} />
      {[...courseFaqs, ...generalFaqs].length > 0 && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(faqSchema([...courseFaqs, ...generalFaqs])) }} />}
      {jsonLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }} />}
      <PageHero path={`/courses/${course.slug}`} eyebrow="Live one-to-one course" title={courseHeading(course)} intro={SEARCH_INTENTS[`/courses/${course.slug}`]?.intro || truncate(course.summary || "", 180)} arabic={course.arabic_title} imageOverride={!course.cover_url && isAcademicCourse(course) ? ACADEMIC_HERO : undefined} visual={course.cover_url ? <ContentImage src={course.cover_url} alt={course.cover_alt} priority sizes="(max-width: 1024px) 100vw, 600px" className="aspect-[3/2] w-full object-cover" /> : undefined}>
        <nav aria-label="Breadcrumb" className="mt-5 text-sm text-ink-soft"><Link href="/courses" className="underline">Courses</Link> / <span aria-current="page">{course.title}</span></nav>
        <div className="mt-6 flex flex-wrap gap-3"><Link href={`/free-trial?course=${course.id}`} className="btn btn-gold">{academic ? "Send a request" : "Register for free"} <ArrowRight className="size-5" aria-hidden="true" /></Link>{wa && <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-outline-light"><MessageCircle className="size-5" aria-hidden="true" /> Ask a question</a>}</div>
      </PageHero>

      <div className="page-wrap grid gap-12 py-16 lg:grid-cols-[1fr_20rem]">
        <div className="min-w-0">
          {intent && <section className="mb-8 border-l-4 border-gold-400 pl-5"><h2 className="text-2xl">{intent.heading}</h2><p className="mt-3 text-ink-soft">{intent.intro}</p></section>}
          {course.description_html && <div className="prose-oqc" dangerouslySetInnerHTML={{ __html: cleanHtml(course.description_html) }} />}

          {!course.description_html?.includes("oqc-course-support-20261029") && COURSE_SUPPORT[course.slug]?.length > 0 && <section className="prose-oqc mt-10" aria-labelledby="course-preparation"><h2 id="course-preparation">Prepare for this learning path</h2><ul>{COURSE_SUPPORT[course.slug].map(([path, label, detail]) => <li key={path}><Link href={path}>{label}</Link>. {detail}</li>)}</ul><p>Compare the <Link href="/learn#course-comparison">course starting points and learning goals</Link>, then discuss a suitable plan with the coordinator.</p></section>}

          {courseReading(course.slug).length > 0 && <nav aria-labelledby="course-reading" className="mt-10"><h2 id="course-reading" className="text-2xl">Further reading</h2><ul className="mt-4 grid gap-2 sm:grid-cols-2">{courseReading(course.slug).map(({ label, href }) => <li key={href}><Link href={href} className="flex items-center gap-2 rounded-xl border border-line bg-white px-4 py-3 font-semibold text-leaf-700 hover:border-gold-300 hover:bg-gold-50"><ArrowRight className="size-4 shrink-0" aria-hidden="true" />{label}</Link></li>)}</ul></nav>}
          {course.slug === "arabic-language" && (
            <p className="mt-8 text-ink-soft">Already reading the Quran aloud? Try the first vocabulary exercise in our <Link href="/blog/arabic-for-quran-readers" prefetch={false} className="font-semibold text-leaf-700 underline underline-offset-4">guide to getting started with Quranic Arabic</Link> before choosing where to begin.</p>
          )}
          {!academic && <section className="surface mt-10 space-y-3 p-6"><h2 className="text-2xl">Plan lessons around your family</h2><p>Explore local scheduling and fee guidance before requesting a trial.</p><div className="flex flex-wrap gap-3"><Link href="/locations/united-states" className="btn btn-outline">USA families</Link><Link href="/locations/united-kingdom" className="btn btn-outline">UK families</Link><Link href="/locations/canada" className="btn btn-outline">Canadian families</Link><Link href="/locations/australia" className="btn btn-outline">Australian families</Link><Link href="/locations/united-arab-emirates" className="btn btn-outline">UAE families</Link><Link href="/learn" className="btn btn-outline">Learning guides</Link></div></section>}
          {course.outcomes?.length > 0 && (
            <section className="mt-12">
              <h2 className="text-[1.9rem] text-mushaf-900">Learning goals</h2>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {course.outcomes.map((o) => (
                  <li key={o} className="flex gap-3 rounded-2xl border border-line bg-white p-4 text-[0.97rem] text-ink">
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
              <ol className="mt-6 space-y-3">
                {course.course_modules.map((m, i) => (
                  <li key={m.id} className="rounded-2xl border border-line bg-white p-5">
                    <div className="flex gap-4">
                      <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-gold-50 font-display text-lg text-gold-700 ring-1 ring-gold-100">{i + 1}</span>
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
            <div className="bg-mushaf-950 px-6 py-5 text-white">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold-300">At a glance</p>
              {fromPrice === null && <p className="mt-2 text-sm text-white/80">Request the approved fee for this course before enrolling.</p>}
              {fromPrice !== null && (
                <p className="mt-2 text-white/80">
                  From <span className="font-display text-3xl text-white">{formatMoney(fromPrice, "USD")}</span> /month
                </p>
              )}
            </div>
            <dl className="divide-y divide-line px-6 text-[0.95rem]">
              <div className="flex items-center gap-3 py-4">
                <Users className="size-5 text-gold-600" aria-hidden="true" />
                <div>
                  <dt className="text-xs uppercase tracking-wider text-ink-faint">Who it is for</dt>
                  <dd className="font-semibold text-ink">{course.age_group}</dd>
                </div>
              </div>
              <div className="flex items-center gap-3 py-4">
                <GraduationCap className="size-5 text-gold-600" aria-hidden="true" />
                <div>
                  <dt className="text-xs uppercase tracking-wider text-ink-faint">Level</dt>
                  <dd className="font-semibold text-ink">{course.level}</dd>
                </div>
              </div>
              {course.duration_text && (
                <div className="flex items-center gap-3 py-4">
                  <CalendarClock className="size-5 text-gold-600" aria-hidden="true" />
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-ink-faint">Typical duration</dt>
                    <dd className="font-semibold text-ink">{course.duration_text}</dd>
                  </div>
                </div>
              )}
            </dl>
            <div className="space-y-2 p-6 pt-2">
              <Link href={`/free-trial?course=${course.id}`} className="btn btn-primary w-full">
                {academic ? "Send a request" : "Register for free"}
              </Link>
              {!academic && (
                <Link href="/pricing" className="btn btn-ghost w-full">
                  Compare packages
                </Link>
              )}
              {academic && <Link href="/academic-subjects" className="btn btn-ghost w-full">All academic subjects</Link>}
            </div>
          </div>
        </aside>
      </div>

      {others.length > 0 && (
        <section className="border-t border-line bg-white/60 py-16">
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
