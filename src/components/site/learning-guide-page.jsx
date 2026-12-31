import { SEARCH_INTENTS } from "@/lib/search-intent";
import { ContentImage } from "@/components/site/content-image";
import { NavigationLink as Link } from "@/components/site/navigation-link";
import { notFound } from "next/navigation";
import { PageHero } from "./chrome";
import { ALL_POSTS_LIMIT, getCourse, getLinkTitles, getPage, getPlans, getPosts } from "@/lib/site-data";
import { KeyFacts } from "./key-facts";
import { guideFacts } from "@/lib/key-facts";
import { topicArticles } from "@/lib/article-resources";
import { TopicArticles } from "./topic-articles";
import { cleanHtml } from "@/lib/sanitize";
import { breadcrumbSchema, faqSchema, safeJsonLd } from "@/lib/seo";
import { guideFaqs } from "@/lib/guide-faqs";
import { guideReading } from "@/lib/guide-reading";
import { linkSources } from "@/lib/source-links";
import { formatDate, formatMoney } from "@/lib/format";
import { FaqList } from "./sections";
import { SITE_URL } from "@/lib/config";
import { LEARNING_GUIDES } from "@/lib/learning-guides";
import { courseSchema, courseOffers } from "@/lib/course-schema";
export async function LearningGuidePage({ guide }) {
  const [page, course, posts, allPlans, titles] = await Promise.all([getPage(guide.slug), getCourse(guide.course), getPosts(ALL_POSTS_LIMIT), getPlans(), getLinkTitles()]);
  if (!page) notFound();
  const isCourse = guide.path.startsWith("/courses/");
  const plans = isCourse ? allPlans.filter((plan) => !plan.course_id || plan.course_id === course?.id) : allPlans;
  const intent = SEARCH_INTENTS[guide.path];
  const faqs = guideFaqs(guide.topic), reading = guideReading(guide.topic);
  const everyArticle = topicArticles(guide.path, posts, reading.map(({ href }) => href));
  const breadcrumbs = [{ name: "Learning guides", path: "/learn" }, { name: page.title, path: guide.path }];
  // A guide that lives under /courses/ (Tajweed) is the page families find for that class, so it carries the same
  // Course data as the course pages; Tajweed is taught within the linked Quran reading packages (26 Dec 2026).
  const offer = isCourse && course ? courseOffers(plans, course.id) : null;
  const courseLd = guide.path.startsWith("/courses/") ? courseSchema({ slug: guide.path.slice("/courses/".length), title: page.title, summary: page.excerpt || intent?.intro, category: course?.category }, SITE_URL, undefined, offer) : null;
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbSchema(breadcrumbs, SITE_URL)) }} />{courseLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(courseLd) }} />}{faqs.length > 0 && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(faqSchema(faqs)) }} />}<PageHero path={guide.path} mainEntity={courseLd?.["@id"]} modified={page.updated_at} published={page.published_at} title={page.title} intro={page.excerpt} visual={page.cover_url ? <ContentImage src={page.cover_url} alt={page.cover_alt} priority sizes="(max-width: 1024px) 100vw, 600px" className="aspect-[3/2] w-full object-cover" /> : undefined}>{page.updated_at && <p className="mt-4 text-[0.95rem] text-ink-soft">Updated <time dateTime={page.updated_at}>{formatDate(page.updated_at, "UTC")}</time>. <Link href="/editorial-standards" className="underline underline-offset-4">How we write</Link></p>}</PageHero>
    <KeyFacts facts={guideFacts(guide.topic, plans)} label={`${page.title}: key facts`} />
    <section className="page-wrap article-layout">
      <div className="min-w-0 space-y-10">
        <nav aria-label="Breadcrumb" className="text-[0.95rem] text-leaf-700"><Link href="/learn">Learning guides</Link> / <span aria-current="page">{page.title}</span></nav>
        {intent && <section className="border-l-4 border-gold-400 pl-5"><h2 className="text-2xl">{intent.heading}</h2><p className="mt-3 max-w-[68ch] text-ink-soft">{intent.intro}</p></section>}
        <article className="prose-oqc" dangerouslySetInnerHTML={{ __html: linkSources(cleanHtml(page.body_html, { titles })) }} />
        {reading.length > 0 && <section aria-labelledby="guide-reading"><h2 id="guide-reading" className="text-2xl sm:text-3xl">Read more on this</h2><ul className="mt-4 grid gap-x-10 sm:grid-cols-2">{reading.map(({ label, href }) => <li key={href} className="border-t border-line-strong"><Link href={href} prefetch={false} className="flex min-h-12 items-center py-2 font-semibold text-leaf-700 underline underline-offset-4">{label}</Link></li>)}</ul></section>}
        <TopicArticles id="guide-topic-articles" heading={reading.length ? "More articles on this subject" : "Articles on this subject"} links={everyArticle} />
        {faqs.length > 0 && <section aria-labelledby="guide-faqs" className="max-w-3xl"><h2 id="guide-faqs" className="text-2xl sm:text-3xl">Common questions</h2><div className="mt-4"><FaqList faqs={faqs} defaultOpen={-1} /></div></section>}
      </div>
      <aside className="article-sidebar space-y-8">
        <div className="rounded-lg bg-gold-50 p-6">
          <h2 className="text-xl">Try it with a teacher</h2>
          {offer && <p className="mt-2 text-ink-soft">Quran reading with Tajweed starts at <strong>{formatMoney(offer.low, "USD")} a month</strong>. <Link href="/pricing" className="font-semibold text-leaf-700 underline underline-offset-4">Compare monthly lesson plans</Link></p>}
          <p className="mt-2 text-ink-soft">Three days of live one-to-one lessons, free and without a card. Only the Weekend plan is excluded.</p>
          {course && <Link className="mt-1 inline-flex min-h-11 items-center font-semibold text-leaf-700 underline underline-offset-4" href={`/courses/${course.slug}`}>About the {course.title} course</Link>}
          <Link className="btn btn-primary mt-3 w-full" href={`/free-trial${course ? `?course=${course.id}` : ""}`}>Register for free</Link>
        </div>
        <nav aria-labelledby="more-guides">
          <h2 id="more-guides" className="text-xl">More learning guides</h2>
          <ul className="mt-3">{LEARNING_GUIDES.filter(g => g.path !== guide.path).map(g => <li key={g.path} className="border-t border-line-strong py-2.5"><Link className="font-semibold text-leaf-700" href={g.path}>{g.title}</Link><span className="block text-[0.95rem] text-ink-soft">{g.audience}</span></li>)}</ul>
        </nav>
      </aside>
    </section></>;
}
