import { notFound } from "next/navigation";
import { NavigationLink as Link } from "@/components/site/navigation-link";
import { PageHero } from "@/components/site/chrome";
import { CtaBand } from "@/components/site/sections";
import { ARTICLE_CATEGORIES } from "@/lib/constants";
import { articleAuthor, authorPath } from "@/lib/blog-seo";
import { contentMetadata } from "@/lib/seo-metadata";
import { breadcrumbSchema, safeJsonLd } from "@/lib/seo";
import { ALL_POSTS_LIMIT, getPosts } from "@/lib/site-data";
import { SITE_URL } from "@/lib/config";
import { authorProfile } from "@/lib/author-profiles";

export const revalidate = 3600;
export const dynamicParams = true;

export async function generateStaticParams() {
  const paths = new Set((await getPosts(ALL_POSTS_LIMIT)).map((post) => authorPath(post.author_name)));
  return [...paths].filter((path) => path.startsWith("/authors/")).map((path) => ({ slug: path.slice("/authors/".length) }));
}

// The page says what the byline already says and lists the articles that carry it. A biography, a qualification or a
// photograph belongs here only when the college has supplied it (see /editorial-standards).
async function author(params) {
  const { slug } = await params;
  const posts = (await getPosts(ALL_POSTS_LIMIT)).filter((post) => authorPath(post.author_name) === `/authors/${slug}`);
  if (!posts.length) return null;
  const subjects = ARTICLE_CATEGORIES.map((subject) => ({ subject, posts: posts.filter((post) => post.category === subject).sort((a, b) => a.title.localeCompare(b.title)) })).filter((group) => group.posts.length);
  const other = posts.filter((post) => !ARTICLE_CATEGORIES.includes(post.category));
  if (other.length) subjects.push({ subject: "More articles", posts: other });
  return { name: articleAuthor(posts[0].author_name).name, profile: authorProfile(slug), path: `/authors/${slug}`, count: posts.length, subjects, modified: posts.map((post) => post.updated_at).filter(Boolean).sort().at(-1) };
}

export async function generateMetadata({ params }) {
  const person = await author(params);
  if (!person) return { title: "Author not found" };
  return contentMetadata({ seo_title: `Articles by ${person.name}`, seo_noindex: false }, { path: person.path, description: `All ${person.count} articles ${person.name} has written for Online Quran College, by subject: Tajweed, Hifz, first steps in reading, and lessons for children and adults.` });
}

export default async function AuthorPage({ params }) {
  const person = await author(params);
  if (!person) notFound();
  const profile = {
    "@context": "https://schema.org", "@type": "ProfilePage", "@id": `${SITE_URL}${person.path}#profile`, url: `${SITE_URL}${person.path}`,
    mainEntity: { "@type": "Person", "@id": `${SITE_URL}${person.path}#person`, name: person.name, url: `${SITE_URL}${person.path}`, ...(person.profile ? { alternateName: person.profile.fullName, jobTitle: person.profile.jobTitle, worksFor: { "@id": `${SITE_URL}/#organization` } } : {}) },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(profile) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Articles", path: "/blog" }, { name: person.name, path: person.path }], SITE_URL)) }} />
      <PageHero board path={person.path} modified={person.modified} title={`Articles by ${person.name}`} intro={`${person.profile ? `${person.name} (${person.profile.fullName}) is the ${person.profile.jobTitle} and writes its articles.` : `${person.name} writes for Online Quran College.`} Here are all ${person.count} articles, sorted by subject. Verses are given with their surah and ayah number, so you can look them up.`}>
        <p className="mt-5"><Link href="/editorial-standards" className="font-semibold text-gold-300 underline underline-offset-4">How our articles are written and checked</Link></p>
      </PageHero>
      <div className="page-wrap space-y-12 py-12 sm:py-16">
        {person.subjects.map(({ subject, posts }) => (
          <section key={subject}>
            <h2 className="text-2xl text-mushaf-900 sm:text-3xl">{subject}</h2>
            <ul className="mt-5 grid gap-x-12 gap-y-6 sm:grid-cols-2">
              {posts.map((post) => (
                <li key={post.slug} className="border-t border-line-strong pt-4">
                  <h3 className="text-[1.12rem]"><Link href={`/blog/${post.slug}`} prefetch={false} className="font-bold text-leaf-700 underline decoration-leaf-700/30 underline-offset-4 hover:decoration-leaf-700">{post.title}</Link></h3>
                  {post.excerpt && <p className="mt-1.5 text-ink-soft">{post.excerpt}</p>}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <CtaBand title="Put it into practice with a teacher" text="Three days of live one-to-one lessons, free and without a card. Only the Weekend plan is excluded." />
    </>
  );
}
