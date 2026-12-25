import { SEARCH_INTENTS } from "@/lib/search-intent";
import { ContentImage } from "@/components/site/content-image";
import { NavigationLink as Link } from "@/components/site/navigation-link";
import { notFound } from "next/navigation";
import { PageHero } from "./chrome";
import { getCourse, getPage } from "@/lib/site-data";
import { cleanHtml } from "@/lib/sanitize";
import { breadcrumbSchema, faqSchema, safeJsonLd } from "@/lib/seo";
import { guideFaqs } from "@/lib/guide-faqs";
import { FaqList } from "./sections";
import { SITE_URL } from "@/lib/config";
import { LEARNING_GUIDES } from "@/lib/learning-guides";
export async function LearningGuidePage({ guide }) {
  const [page, course] = await Promise.all([getPage(guide.slug), getCourse(guide.course)]);
  if (!page) notFound();
  const intent = SEARCH_INTENTS[guide.path];
  const faqs = guideFaqs(guide.topic);
  const breadcrumbs = [{ name: "Learning guides", path: "/learn" }, { name: page.title, path: guide.path }];
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbSchema(breadcrumbs, SITE_URL)) }} />{faqs.length > 0 && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(faqSchema(faqs)) }} />}<PageHero path={guide.path} eyebrow={guide.audience} title={page.title} intro={page.excerpt} visual={page.cover_url ? <ContentImage src={page.cover_url} alt={page.cover_alt} priority sizes="(max-width: 1024px) 100vw, 600px" className="aspect-[3/2] w-full object-cover" /> : undefined} />
    <section className="page-wrap article-layout">
      <div className="min-w-0 space-y-10">
        <nav aria-label="Breadcrumb" className="text-[0.95rem] text-leaf-700"><Link href="/learn">Learning guides</Link> / <span aria-current="page">{page.title}</span></nav>
        {intent && <section className="border-l-4 border-gold-400 pl-5"><h2 className="text-2xl">{intent.heading}</h2><p className="mt-3 max-w-[68ch] text-ink-soft">{intent.intro}</p></section>}
        <article className="prose-oqc" dangerouslySetInnerHTML={{ __html: cleanHtml(page.body_html) }} />
        {faqs.length > 0 && <section aria-labelledby="guide-faqs" className="max-w-3xl"><h2 id="guide-faqs" className="text-2xl sm:text-3xl">Common questions</h2><div className="mt-4"><FaqList faqs={faqs} defaultOpen={-1} /></div></section>}
      </div>
      <aside className="article-sidebar space-y-8">
        <div className="rounded-lg bg-gold-50 p-6">
          <h2 className="text-xl">Discuss the right course for your learner</h2>
          <p className="mt-2 text-ink-soft">This guide explains a learning topic. The coordinator confirms the available course, teacher, timetable and fees before enrolment.</p>
          {course && <Link className="mt-1 inline-flex min-h-11 items-center font-semibold text-leaf-700 underline underline-offset-4" href={`/courses/${course.slug}`}>Explore {course.title}</Link>}
          <Link className="btn btn-primary mt-3 w-full" href={`/free-trial${course ? `?course=${course.id}` : ""}`}>Register for free</Link>
        </div>
        <nav aria-labelledby="more-guides">
          <h2 id="more-guides" className="text-xl">More learning guides</h2>
          <ul className="mt-3">{LEARNING_GUIDES.filter(g => g.path !== guide.path).map(g => <li key={g.path} className="border-t border-line-strong py-2.5"><Link className="font-semibold text-leaf-700" href={g.path}>{g.title}</Link><span className="block text-[0.95rem] text-ink-soft">{g.audience}</span></li>)}</ul>
        </nav>
      </aside>
    </section></>;
}
