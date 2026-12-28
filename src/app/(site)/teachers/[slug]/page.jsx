import { ContentImage } from "@/components/site/content-image";
import { teacherInitial } from "@/components/site/teacher-initial";
import { PageHero } from "@/components/site/chrome";
import { contentMetadata } from "@/lib/seo-metadata";
import { NavigationLink as Link } from "@/components/site/navigation-link";
import { notFound } from "next/navigation";
import { getPublishedSlugs, getQuranCourses, getTeacher, getTeachers } from "@/lib/site-data";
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
  const summaries = new Map((await getQuranCourses()).map((course) => [`/courses/${course.slug}`, course.summary]));
  const courses = teacherCourses(t).map((course) => ({ ...course, summary: summaries.get(course.href) }));
  // Every other public teacher, so each profile is linked from all the rest.
  const others = (await getTeachers()).filter((x) => x.slug && x.slug !== t.slug);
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
          <h2>How lessons with {first} work</h2>
          <p>Every lesson is live and one-to-one over video, so {first} listens to each learner read and corrects mistakes as they happen. You agree regular class times with our coordinator, and lessons can be arranged for children or adults{t.languages?.length ? `, taught in ${t.languages.join(", ").replace(/,([^,]*)$/, " or$1")}` : ""}.</p>
          <p>To learn with {first}, <Link href={trialHref} className="font-semibold">ask for {t.display_name} on the trial form</Link>. The name goes with your request, and the coordinator checks whether {first} is free at your hour. The trial lasts 3 days and the Weekend plan is excluded. You hear about timings and fees before you enrol.</p>
          {courses.length > 0 && (
            <>
              <h2>Courses {first} teaches</h2>
              <ul>{courses.map((c) => <li key={c.href}><Link href={c.href}>{c.label}</Link>{c.summary ? `: ${c.summary}` : null}</li>)}</ul>
            </>
          )}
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
            <p className="mt-2 text-ink-soft">The form carries {t.display_name}’s name, so the coordinator knows whom to ask first.</p>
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
