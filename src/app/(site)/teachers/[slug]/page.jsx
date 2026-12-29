import { Fragment } from "react";
import { ContentImage } from "@/components/site/content-image";
import { teacherInitial } from "@/components/site/teacher-initial";
import { PageHero } from "@/components/site/chrome";
import { contentMetadata } from "@/lib/seo-metadata";
import { NavigationLink as Link } from "@/components/site/navigation-link";
import { notFound } from "next/navigation";
import { getCourse, getPage, getPlans, getPublishedSlugs, getTeacher, getTeachers } from "@/lib/site-data";
import { LEARNING_GUIDES } from "@/lib/learning-guides";
import { lessonFact } from "@/lib/key-facts";
import { teacherCourses } from "@/lib/teacher-courses";
import { truncate } from "@/lib/format";
import { teacherDescription } from "@/lib/teacher-description";
import { teacherPerson } from "@/lib/teacher-schema";
import { safeJsonLd, breadcrumbSchema } from "@/lib/seo";
import { SITE_URL } from "@/lib/config";

export const revalidate = 3600;
export const dynamicParams = true;

export async function generateStaticParams() {
  const { teachers } = await getPublishedSlugs();
  return teachers.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const t = await getTeacher(slug);
  if (!t) return { title: "Teacher not found" };
  return contentMetadata({ title: `${t.display_name} — ${t.headline || "Quran teacher"}` }, { path: `/teachers/${t.slug}`, description: truncate(teacherDescription(t), 158) });
}

export default async function TeacherPage({ params }) {
  const { slug } = await params;
  const t = await getTeacher(slug);
  if (!t) notFound();
  const person = teacherPerson(t, SITE_URL);
  // Every other public teacher, so each profile is linked from all the rest.
  const others = (await getTeachers()).filter((x) => x.slug && x.slug !== t.slug);
  // What a learner works on, from the published course outline, so that profiles differ in more than the name (29 Dec 2026).
  // A teacher of several courses shows the outline only where no other profile has it. Tajweed is a guide without an outline.
  const own = teacherCourses(t), elsewhere = new Set(others.flatMap((other) => teacherCourses(other).map(({ href }) => href)));
  const [plans, courses] = await Promise.all([getPlans(), Promise.all(own.map(async (course) => {
    const guide = LEARNING_GUIDES.find((item) => item.path === course.href);
    if (guide) return { ...course, summary: (await getPage(guide.slug))?.excerpt, modules: [] };
    const record = await getCourse(course.href.split("/").pop());
    return { ...course, summary: record?.summary, modules: own.length === 1 || !elsewhere.has(course.href) ? record?.course_modules ?? [] : [] };
  }))]);
  const first = t.display_name.split(" ").slice(-1)[0];
  const trialHref = `/free-trial?${new URLSearchParams({ teacher: t.slug })}`;
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Teachers", path: "/teachers" }, { name: t.display_name, path: `/teachers/${t.slug}` }], SITE_URL)) }} />
      {person && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd({ "@context": "https://schema.org", ...person }) }} />}
      <PageHero path={`/teachers/${t.slug}`} art="teachers" title={t.display_name} intro={t.headline} pageType="ProfilePage" mainEntity={person?.["@id"]}>
        <Link href="/teachers" className="mt-4 inline-flex min-h-11 items-center font-semibold text-leaf-700 underline underline-offset-4">All teachers</Link>
        <div className="mt-4 flex items-center gap-5">{t.photo_url ? <span className="teacher-profile-portrait block size-28 shrink-0 overflow-hidden"><ContentImage src={t.photo_url} alt={t.display_name} priority sizes="112px" className="block size-full object-cover object-[50%_30%]" /></span> : <span className="teacher-profile-portrait grid size-28 shrink-0 place-items-center overflow-hidden bg-white font-display text-5xl font-bold text-leaf-700" aria-hidden="true">{teacherInitial(t.display_name)}</span>}<p className="leading-relaxed text-ink">{t.years_experience ? <span className="block">{t.years_experience}+ years of teaching</span> : null}{t.languages?.length ? <span className="block">Teaches in {t.languages.join(", ").replace(/,([^,]*)$/, " and$1")}</span> : null}</p></div>
      </PageHero>
      <div className="page-wrap grid gap-10 py-16 lg:grid-cols-[1fr_18rem]">
        <div className="prose-oqc">
          {t.bio
            ?.split(/\n{2,}/)
            .filter(Boolean)
            .map((p) => <p key={p.slice(0, 32)}>{p}</p>)}
          {t.qualifications && (
            <>
              <h2>Qualifications</h2>
              <p>{t.qualifications}</p>
            </>
          )}
          {courses.length > 0 && (
            <>
              <h2>What you learn with {first}</h2>
              {courses.map((c) => (
                <Fragment key={c.href}>
                  <h3><Link href={c.href}>{c.label}</Link></h3>
                  {c.summary && <p>{c.summary}</p>}
                  {c.modules.length > 0 && <ul>{c.modules.map((m) => <li key={m.id}><strong>{m.title}.</strong> {m.objectives}</li>)}</ul>}
                </Fragment>
              ))}
            </>
          )}
          <h2>How lessons with {first} work</h2>
          <p>{lessonFact(plans)}{t.languages?.length ? `, in ${t.languages.join(", ").replace(/,([^,]*)$/, " or$1")}` : ""}. A lesson is a video call between {first} and one learner, a child or an adult, so a mistake is put right while you are still on it.</p>
          <p><Link href={trialHref} className="font-semibold">Ask for {t.display_name} on the trial form</Link>. The coordinator checks whether {first} is free at your hour and tells you the fee before you enrol. The trial lasts 3 days and the Weekend plan is excluded.</p>
        </div>
        <aside className="space-y-4">
          {t.specialties?.length > 0 && (
            <div className="surface p-6">
              <h2 className="text-xl font-bold text-mushaf-900">Specialties</h2>
              <ul className="mt-3 space-y-1.5 text-ink">
                {t.specialties.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
          )}
          <div className="surface p-6">
            <h2 className="text-xl font-bold text-mushaf-900">Learn with {first}</h2>
            <Link href={trialHref} className="btn btn-primary mt-4 w-full">
              Register for free
            </Link>
            <Link href="/trial-video" className="mt-3 block text-center text-sm text-leaf-700 underline">Watch the 15-second trial guide</Link>
          </div>
          {others.length > 0 && (
            <nav className="surface p-6" aria-labelledby="other-teachers">
              <h2 id="other-teachers" className="text-xl font-bold text-mushaf-900">Other teachers</h2>
              <ul className="mt-3 space-y-3">
                {others.map((o) => <li key={o.slug}><Link href={`/teachers/${o.slug}`} className="font-semibold text-leaf-700 underline underline-offset-4">{o.display_name}</Link>{o.headline ? <span className="block text-[0.95rem] text-ink-soft">{o.headline.trim()}</span> : null}</li>)}
              </ul>
            </nav>
          )}
        </aside>
      </div>
    </>
  );
}
