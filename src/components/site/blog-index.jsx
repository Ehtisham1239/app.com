import { PRACTICE_GUIDES } from "@/lib/article-resources";
import { contentMetadata } from "@/lib/seo-metadata";
import { ContentImage } from "@/components/site/content-image";
import { notFound } from "next/navigation";
import { NavigationLink as Link } from "@/components/site/navigation-link";
import { PageHero } from "@/components/site/chrome";
import { DirectorySearch } from "@/components/site/directory-search";
import { ALL_POSTS_LIMIT, getPostPage, getPosts } from "@/lib/site-data";
import { blogUrl } from "@/lib/blog-seo";
import { safeJsonLd } from "@/lib/seo";
import { SITE_URL } from "@/lib/config";
import { formatDate, truncate } from "@/lib/format";

const BLOG_TOPICS = [
  { title: "Start reading the Quran", articles: [["How to learn Quran online as a beginner", "/blog/how-to-learn-quran-online-beginners-guide"], ["Noorani Qaida or Quran reading?", "/blog/noorani-qaida-or-quran-reading"], ["The 17 lessons of Noorani Qaida", "/blog/noorani-qaida-lessons"], ["Arabic vowel signs", "/blog/arabic-harakat"], ["Sun and moon letters", "/blog/sun-and-moon-letters"]] },
  { title: "Find your way in the Quran", articles: [["How many surahs and ayahs there are", "/blog/how-many-surahs-in-the-quran"], ["The 30 juz and their pages", "/blog/how-many-juz-in-the-quran"], ["All 37 surahs of Juz Amma", "/blog/juz-amma-surahs"], ["The fifteen places of sajdah", "/blog/sajdah-in-the-quran"], ["What the Quran stop signs mean", "/blog/quran-stop-signs"]] },
  { title: "Help children learn", articles: [["What age can a child start?", "/blog/what-age-start-online-quran-classes"], ["Choose online Quran classes for kids", "/blog/choose-online-quran-classes-kids"], [PRACTICE_GUIDES.siblings.label, PRACTICE_GUIDES.siblings.href], ["Keep children engaged in lessons", "/blog/how-to-keep-children-engaged-during-online-quran-lessons"], ["Print a weekly practice planner", "/blog/printable-weekly-quran-practice-planner"], ["Find a Quran class near you", "/blog/quran-classes-near-me"]] },
  { title: "Practise Tajweed", articles: [["Tajweed rules for beginners", "/blog/tajweed-rules-for-beginners"], ["Makharij chart: 17 points", "/blog/makharij-explained-for-beginners"], ["Noon sakinah and tanween rules", "/blog/noon-sakinah-and-tanween-rules"], ["Qalqalah letters", "/blog/qalqalah-letters"], ["Heavy letters in Arabic", "/blog/heavy-letters-in-arabic"], ["Ikhfa letters", "/blog/ikhfa-letters"], ["Izhar letters", "/blog/izhar-letters"], ["Idgham letters", "/blog/idgham-letters"], ["Iqlab", "/blog/iqlab-letter-and-examples"], ["Tanween", "/blog/tanween-in-arabic"]] },
  { title: "Memorise and revise", articles: [["How long does Hifz take?", "/blog/how-long-does-hifz-take-online"], ["Plan Sabaq, Sabqi and Manzil revision", "/blog/sabaq-sabqi-manzil-explained"], ["Eight ways to memorise", "/blog/memorization-techniques-for-beginners"], ["Is my child ready for Hifz?", "/blog/is-my-child-ready-for-hifz"], ["What is a hafiz?", "/blog/hafiz-meaning"]] },
  { title: "Understand the Quran", articles: [[PRACTICE_GUIDES.vocabulary.label, PRACTICE_GUIDES.vocabulary.href], ["What do online Tafseer classes cover?", "/blog/online-tafseer-classes-what-you-learn"], ["Quranic Arabic in one year", "/blog/quranic-arabic-roadmap-first-year"], ["The most common words, counted", "/blog/most-common-words-in-the-quran"]] },
  { title: "Compare fees and times", articles: [["Compare online Quran class fees", "/pricing"], ["What lessons cost in the USA", "/blog/online-quran-class-fees-usa-comparison"], ["Check lesson times by country", "/locations"], ["Time zones in Canada in 2027", "/blog/online-quran-lessons-canada-time-zones"], ["Planning lessons in the UAE", "/blog/online-quran-lessons-uae-families"]] },
];

// Shared by /blog (static, first page) and /blog/browse (rewritten ?page= URLs).
export function blogIndexMetadata(filters) {
  if (!filters) notFound();
  const { page } = filters;
  const title = `Quran Learning Articles & Parent Guides${page > 1 ? ` · Page ${page}` : ""} | OQC`;
  const description = `Practical articles on Tajweed, Hifz, Noorani Qaida and Quranic Arabic, plus guides to help parents support children learning the Quran online.${page > 1 ? ` Page ${page}.` : ""}`;
  return contentMetadata({ seo_title: title }, { path: blogUrl(page), description });
}

function PostCard({ post, large = false }) {
  const titleId = `blog-card-${post.slug}`;
  return (
    <Link
      aria-labelledby={titleId}
      href={`/blog/${post.slug}`}
      className={`article-preview editorial-card flex h-full flex-col ${large ? "md:col-span-2 md:flex-row lg:col-span-3" : ""}`}
    >
      <div className={`aspect-[3/2] shrink-0 overflow-hidden ${large ? "md:w-[46%] lg:w-[44%]" : ""}`}>
        <ContentImage src={post.cover_url} alt={post.cover_alt} sizes={large ? "auto, (max-width: 767px) calc(100vw - 2rem), 520px" : "auto, (max-width: 767px) calc(100vw - 2rem), (max-width: 1023px) 50vw, 400px"} className="size-full object-cover" />
      </div>
      <div className={`flex min-w-0 flex-1 flex-col ${large ? "justify-center p-6 md:p-9" : "p-5"}`}>
        <h3 id={titleId} className={`font-bold leading-snug text-mushaf-900 ${large ? "text-[1.6rem]" : "text-[1.2rem]"}`}>{post.title}</h3>
        <p className={`mt-2 leading-relaxed text-ink-soft ${large ? "" : "flex-1"}`}>{truncate(post.excerpt || "", large ? 165 : 120)}</p>
        {post.published_at && <time dateTime={post.published_at} className="mt-4 text-[0.9rem] text-ink-soft">{formatDate(post.published_at)}</time>}
      </div>
    </Link>
  );
}

export async function BlogIndex({ filters }) {
  if (!filters) notFound();
  const { page } = filters;
  const [{ posts, hasNext }, everyPost] = await Promise.all([getPostPage(page), page === 1 ? getPosts(ALL_POSTS_LIMIT) : []]);
  if (page > 1 && !posts.length) notFound();
  // 22 Dec 2026: older articles sat 7-9 "Next articles" clicks deep and Google left several as
  // "Discovered - currently not indexed". The first page links every article once, A to Z.
  const allArticles = [...everyPost].sort((a, b) => a.title.localeCompare(b.title));
  const topics = [...new Set(allArticles.map(post => post.category?.trim()).filter(Boolean))].sort();
  const collection = { "@context": "https://schema.org", "@type": "Blog", "@id": `${SITE_URL}${blogUrl(page)}#blog`, url: `${SITE_URL}${blogUrl(page)}`, name: "Quran learning articles", publisher: { "@id": `${SITE_URL}/#organization` }, mainEntity: { "@type": "ItemList", itemListElement: posts.map((post, index) => ({ "@type": "ListItem", position: (page === 1 ? 0 : 13 + (page - 2) * 12) + index + 1, url: `${SITE_URL}/blog/${post.slug}`, name: post.title })) } };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(collection) }} />
      <PageHero path={blogUrl(page)} eyebrow="Blog" title={`Quran learning articles for learners and parents${page > 1 ? `, page ${page}` : ""}`} intro="Preparing for a first lesson or trying to make practice more consistent? Find advice on Quran reading, Tajweed and Hifz that you can use at home.">
        {allArticles.length > 0 && <a href="#blog-all-articles" className="btn btn-primary mt-6">Search all articles</a>}
      </PageHero>
      {page === 1 && (
        <nav aria-labelledby="blog-topics-heading" className="page-wrap pt-10">
          <h2 id="blog-topics-heading" className="text-2xl text-mushaf-900">Find Quran learning guides by topic</h2>
          <ul className="mt-6 grid gap-x-10 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
            {BLOG_TOPICS.map(({ title, articles }) => (
              <li key={title} className="border-t-2 border-gold-400 pt-3">
                <h3 className="text-[1.1rem] font-bold text-mushaf-900">{title}</h3>
                <ul className="mt-1">
                  {articles.map(([label, href]) => (
                    <li key={href}><Link prefetch={false} className="inline-flex min-h-11 items-center font-semibold text-leaf-700 underline underline-offset-4" href={href}>{label}</Link></li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </nav>
      )}
      <section className="page-wrap py-10 sm:py-14" aria-labelledby="blog-articles">
        <h2 id="blog-articles" className="sr-only">Articles</h2>
        {posts.length === 0 ? (
          <p className="surface p-10 text-center text-ink-soft">New articles are on their way. Please check back soon.</p>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((p, i) => (
              <PostCard key={p.id} post={p} large={page === 1 && i === 0 && posts.length > 2} />
            ))}
          </div>
        )}
        {(page > 1 || hasNext) && <nav aria-label="Article pages" className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">{page > 1 ? <Link rel="prev" className="btn btn-outline whitespace-normal text-center" href={blogUrl(page-1)}>Previous articles</Link> : null}<span aria-current="page">Page {page}</span>{hasNext ? <Link rel="next" className="btn btn-primary whitespace-normal text-center" href={blogUrl(page+1)}>Next articles</Link> : null}</nav>}
        {allArticles.length > 0 && (
          <nav aria-labelledby="blog-all-articles" data-blog-all-articles className="mt-14 border-t border-line pt-10">
            <h2 id="blog-all-articles" className="mb-5 scroll-mt-28 text-2xl text-mushaf-900">All Quran learning articles, A to Z</h2>
            <DirectorySearch
              entries={allArticles.map(post => ({
                id: post.slug,
                text: [post.title, post.category, post.excerpt, ...(post.tags ?? [])].filter(Boolean).join(" "),
                values: { topic: [post.category?.trim()] },
                content: <Link prefetch={false} className="inline-flex min-h-11 items-center text-[0.97rem] text-leaf-700 underline underline-offset-4" href={`/blog/${post.slug}`}>{post.title}</Link>,
              }))}
              facets={[{ key: "topic", label: "Topic", allLabel: "All topics", options: topics }]}
              searchLabel="Search articles"
              itemName="article"
              listClassName="directory-links grid gap-x-6 sm:grid-cols-2 lg:grid-cols-3"
            />
          </nav>
        )}
        <p className="mt-8 text-sm text-ink-soft"><a href="/blog/feed.xml" className="underline underline-offset-4">Subscribe to the article RSS feed</a></p>
      </section>
    </>
  );
}
