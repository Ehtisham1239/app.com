import { PageHero } from "@/components/site/chrome";
import { ContentImage } from "@/components/site/content-image";
import { safeJsonLd, breadcrumbSchema, faqSchema } from "@/lib/seo";
import { articleAnswer, articleNeedsAnswer, articleQuestionAnswers } from "@/lib/article-answers";
import { getUsdRates } from "@/lib/fx";
import { contentMetadata, publicImageUrl } from "@/lib/seo-metadata";
import { articleNavigation } from "@/lib/article-navigation";
import { articleResources, hubForPost, relatedArticles } from "@/lib/article-resources";
import { ArticleTools } from "@/components/site/article-tools";
import { ArticleLetterFinder } from "@/components/site/article-letter-finder";
import { ArticlePractice } from "@/components/site/article-practice";
import { ARTICLE_PRACTICE } from "@/lib/practice";
import { LETTER_FINDER } from "@/lib/makharij";
import { articleDates, articleAuthor, authorPath, blogPosting } from "@/lib/blog-seo";
import { NavigationLink as Link } from "@/components/site/navigation-link";
import { notFound } from "next/navigation";
import { CtaBand, TeacherCard } from "@/components/site/sections";
import { ALL_POSTS_LIMIT, getLinkTitles, getPlans, getPost, getPosts, getPublishedSlugs, getSettings, getTeachers } from "@/lib/site-data";
import { cleanHtml } from "@/lib/sanitize";
import { linkSources } from "@/lib/source-links";
import { colourTajweed, markArabic } from "@/lib/tajweed-html";
import { formatDate, truncate, stripHtml, whatsappLink } from "@/lib/format";
import { SITE_URL } from "@/lib/config";
import { LOCATIONS } from "@/lib/locations";
import { COUNTRY_HUBS } from "@/lib/country-hubs";
import { articleLanguage, ogLocale } from "@/lib/market-language";

const articleMarkets = {
  "online-quran-class-fees-usa-comparison": "united-states",
  "choose-online-quran-teacher-usa": "united-states",
  "online-quran-lessons-usa-time-zones": "united-states",
  "online-quran-class-fees-uk-comparison": "united-kingdom",
  "quran-lessons-australia-time-zones": "australia",
  "online-quran-lessons-canada-time-zones": "canada",
  "online-quran-lessons-uae-families": "united-arab-emirates",
};

export const revalidate = 3600;
export const dynamicParams = true;

export async function generateStaticParams() {
  const { posts } = await getPublishedSlugs();
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return { title: "Article not found" };
  const description = post.seo_description || post.excerpt || truncate(stripHtml(post.body_html), 158);
  const dates = articleDates(post), author = articleAuthor(post.author_name);
  const metadata = contentMetadata({ ...post, published_at: dates.published, updated_at: dates.modified }, { path: `/blog/${post.slug}`, description, type: "article", locale: ogLocale(articleLanguage(post.slug)) });
  return {
    ...metadata,
    authors: [{ name: author.name, url: `${SITE_URL}${authorPath(post.author_name)}` }],
    twitter: { ...metadata.twitter, images: metadata.openGraph.images },
  };
}

export default async function PostPage({ params }) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();
  const [posts, settings, quick, teachers] = await Promise.all([
    getPosts(ALL_POSTS_LIMIT),
    getSettings(),
    articleNeedsAnswer(post.slug) ? Promise.all([getPlans(), getUsdRates()]).then(([plans, fx]) => articleAnswer(post.slug, { plans, fx })) : articleAnswer(post.slug),
    post.category === "Teachers" ? getTeachers() : [],
  ]);
  const profiles = teachers.filter((teacher) => teacher.photo_url && (!post.slug.includes("female") || teacher.gender === "female")).slice(0, 2);
  const more = relatedArticles(post, posts);
  const resources = articleResources(post);
  const isAustraliaGuide = ["quran-lessons-australia-time-zones", "quran-teacher-online-in-australia"].includes(post.slug);
  const market = LOCATIONS.find(location => location.slug === (articleMarkets[post.slug] ?? hubForPost(post)));
  const trialHref = market
    ? `/free-trial?${new URLSearchParams({ country: market.name, currency: market.currency })}#trial-form`
    : "/free-trial#trial-form";
  const text = markArabic(cleanHtml(post.body_html, { titles: await getLinkTitles() }));
  const { html, headings } = articleNavigation(linkSources(colourTajweed(text, post.slug)));
  // The guide to makharij answers first, then lets the reader tap a letter; the sections follow.
  const finderAt = post.slug === LETTER_FINDER.slug ? html.search(/<h2\b/) : -1;
  // Some guides have a test or a calculator between two of their sections (src/lib/practice).
  const practice = ARTICLE_PRACTICE[post.slug], practiceAt = practice ? ([...html.matchAll(/<h2\b/g)][practice.before]?.index ?? -1) : -1;
  const contents = finderAt > 0 ? [{ id: LETTER_FINDER.id, title: LETTER_FINDER.title }, ...headings] : practiceAt > 0 ? headings.toSpliced(practice.before, 0, { id: practice.id, title: practice.title }) : headings;
  const visual = { src: post.cover_url, alt: post.cover_alt }, dates = articleDates(post), author = articleAuthor(post.author_name);
  const breadcrumbs = [{ name: "Home", path: "/" }, { name: "Articles", path: "/blog" }, { name: post.title, path: `/blog/${post.slug}` }];
  const wa = whatsappLink(settings["site.contact"]?.whatsapp, "Assalamu alaikum, I read your article and would like to book a free trial.");
  const jsonLd = blogPosting(post, { siteUrl: SITE_URL, visual: { ...visual, src: publicImageUrl(visual.src) }, html: text, description: post.seo_description || post.excerpt || truncate(stripHtml(text), 158) });
  // One FAQPage per article: the visible quick answer plus the article's own visible question headings.
  const faqs = [...(quick ? [quick] : []), ...articleQuestionAnswers(text).filter(f => f.question !== quick?.question)];
  const readingMinutes = Math.ceil(jsonLd.wordCount / 220);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbSchema(breadcrumbs, SITE_URL)) }} />
      {faqs.length > 0 && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(faqSchema(faqs)) }} />}
      <article className="blog-article bg-white" lang={articleLanguage(post.slug)}>
        <PageHero path={`/blog/${post.slug}`} language={articleLanguage(post.slug)} breadcrumbs={breadcrumbs} eyebrow={post.category} title={post.title} visual={<ContentImage src={visual.src} alt={visual.alt} priority sizes="(max-width: 639px) calc(100vw - 2rem), (max-width: 1023px) calc(100vw - 4rem), (max-width: 1216px) 46vw, 550px" className="block aspect-[3/2] w-full object-cover object-center" />}>
          <p className="mt-5 flex flex-wrap items-center gap-3 text-sm text-ink-soft"><Link href={authorPath(post.author_name)} rel="author" className="underline underline-offset-4">{author.name}</Link>{dates.published && <span>Published <time dateTime={dates.published}>{formatDate(dates.published, "UTC")}</time></span>}{dates.showModified && <span>Updated <time dateTime={dates.modified}>{formatDate(dates.modified, "UTC")}</time></span>}{readingMinutes > 0 && <span>{readingMinutes} min read</span>}<Link href="/editorial-standards" className="underline underline-offset-4">How we write</Link></p>
        </PageHero>
        <div className="page-wrap article-layout">
          <div className="article-body min-w-0">
          {/* The contents list stands with the text and the course panel after it, so on a phone the answer is not pushed down by links. */}
          {contents.length > 1 && <details className="article-toc mb-8 max-w-[68ch] px-5 py-3"><summary>In this article <span className="ml-auto mr-3 text-xs font-normal text-ink-soft">{contents.length} sections</span></summary><nav aria-label="In this article"><ol className="mt-2">{contents.map(heading => <li key={heading.id}><a href={`#${heading.id}`}>{heading.title}</a></li>)}</ol></nav></details>}
          {quick && (
            <section aria-labelledby="quick-answer" className="mb-8 max-w-[68ch] rounded-lg bg-gold-50 p-5 sm:p-6">
              <h2 id="quick-answer" className="font-sans text-[1.15rem] font-bold text-mushaf-900">{quick.question}</h2>
              <p className="mt-2 text-[1rem] leading-relaxed text-ink">{quick.answer}</p>
              <Link href={quick.link.href} className="mt-3 inline-flex min-h-11 items-center font-semibold text-leaf-700 underline underline-offset-4">{quick.link.label}</Link>
            </section>
          )}
          {post.excerpt && <p className="mb-8 max-w-[68ch] border-l-4 border-gold-500 pl-5 text-[1.12rem] leading-relaxed text-ink-soft">{post.excerpt}</p>}
          {practiceAt > 0 && <p className="-mt-3 mb-8"><a href={`#${practice.id}`} className="inline-flex min-h-11 items-center font-semibold text-leaf-700 underline underline-offset-4">{practice.invite}</a></p>}
          {practiceAt > 0 && <><div className="prose-oqc long-article-copy" dangerouslySetInnerHTML={{ __html: html.slice(0, practiceAt) }} /><ArticlePractice practice={practice} path={`/blog/${post.slug}`} /></>}
          {finderAt > 0 && <><div className="prose-oqc long-article-copy" dangerouslySetInnerHTML={{ __html: html.slice(0, finderAt) }} /><ArticleLetterFinder /></>}
          <div className="prose-oqc long-article-copy" dangerouslySetInnerHTML={{ __html: html.slice(Math.max(finderAt, practiceAt, 0)) }} />
          {profiles.length > 0 && <section className="mt-10" aria-labelledby="article-teachers">
            <h2 id="article-teachers" className="text-2xl">Meet the teachers</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {profiles.map((teacher) => <TeacherCard key={teacher.id} teacher={teacher} />)}
            </div>
            <Link href="/teachers" className="mt-3 inline-flex min-h-11 items-center font-semibold text-leaf-700 underline">See all teacher profiles</Link>
          </section>}
          {post.tags?.length > 0 && (
            <ul className="mt-10 flex flex-wrap gap-2">
              {post.tags.map((t) => (
                <li key={t} className="chip">
                  {t}
                </li>
              ))}
            </ul>
          )}
          <section className="mt-8 max-w-[68ch] border-t border-line-strong pt-6" aria-labelledby="article-next-step">
            <h2 id="article-next-step" className="text-xl">Keep this guide</h2>
            <p className="mb-4 mt-2 text-sm text-ink-soft">Save it for later, or send it to someone who would find it useful.</p>
            <ArticleTools url={`${SITE_URL}/blog/${post.slug}`} title={post.title} />
          </section>
          <p className="article-print-source hidden">Online Quran College · {SITE_URL}/blog/{post.slug}</p>
          </div>
          <aside className="article-sidebar min-w-0" aria-label="Courses and free trial">
            <div className="article-learning-panel rounded-lg bg-leaf-50 p-5">
              <h2 className="mb-4 font-sans text-lg font-semibold">{resources.label}</h2>
              {isAustraliaGuide ? (
                <>
                  <Link href="/locations/australia#australia-local-guide" className="article-resource">Find your Australian state, city and lesson time</Link>
                  <Link href="/pricing?currency=AUD" className="article-resource">Compare estimated fees in AUD</Link>
                </>
              ) : (
                <>
                  {/* A country article links to its country page in plain words (owner, 27 Dec 2026). */}
                  {market && COUNTRY_HUBS[market.slug] && <Link href={`/locations/${market.slug}`} className="article-resource">Online Quran classes in {COUNTRY_HUBS[market.slug].place}</Link>}
                  {resources.links.map(link => <Link key={link.href} href={link.href} className="article-resource">{link.label}</Link>)}
                </>
              )}
              {!isAustraliaGuide && !resources.links.some(({ href }) => href.split(/[?#]/)[0] === "/pricing") && <Link href="/pricing" className="article-resource">Compare Quran class fees</Link>}
              <Link href={trialHref} className="btn btn-primary mt-3 w-full">Book a free Quran trial lesson</Link>
            </div>
          </aside>
        </div>
      </article>
      {more.length > 0 && (
        <section data-article-related className="border-t border-gold-300 bg-cream py-14">
          <div className="page-wrap">
            <h2 className="text-[1.8rem] text-mushaf-900">Keep reading</h2>
            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {more.map((p) => (
                <Link key={p.slug} href={`/blog/${p.slug}`} className="article-preview editorial-card flex flex-col">
                  <ContentImage src={p.cover_url} alt={p.cover_alt} sizes="auto, (max-width: 767px) calc(100vw - 2rem), 400px" className="aspect-[3/2] w-full object-cover" />
                  <div className="p-5"><h3 className="text-[1.15rem] font-bold leading-snug text-mushaf-900">{p.title}</h3>
                  <p className="mt-2 text-ink-soft">{truncate(p.excerpt ?? "", 110)}</p></div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
      <div data-article-cta><CtaBand title="Put it into practice with a teacher" text="Three days of live one-to-one lessons, free and without a card. Only the Weekend plan is excluded." whatsappHref={wa} primaryHref={trialHref} ctaPlacement="blog_article_trial" /></div>
    </>
  );
}
