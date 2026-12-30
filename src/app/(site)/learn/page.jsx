import { contentMetadata } from "@/lib/seo-metadata";
import { NavigationLink as Link } from "@/components/site/navigation-link";
import { PageHero } from "@/components/site/chrome";
import { ContentImage } from "@/components/site/content-image";
import { LEARNING_GUIDES } from "@/lib/learning-guides";
import { COURSE_STARTING_POINTS, LEARNING_ARTICLE_PATHS } from "@/lib/learning-decisions";
import { ALL_POSTS_LIMIT, getQuranCourses, getPage, getPosts, getPublishedSlugs } from "@/lib/site-data";
import { breadcrumbSchema, safeJsonLd, shouldIncludeInSitemap, STATIC_PAGES_REVIEWED } from "@/lib/seo";
import { SITE_URL } from "@/lib/config";

export const revalidate = 3600;
export const metadata = contentMetadata({ title: "Quran Learning Guides for Families & Adults", seo_noindex: false }, { path: "/learn", description: "Compare Noorani Qaida, Quran reading, Tajweed and Hifz. Find a starting point, practical parent and adult guides, and questions to ask before a trial." });

export default async function Page() {
  const [guideRecords, courses, posts, published] = await Promise.all([
    Promise.all(LEARNING_GUIDES.map(async guide => ({ ...guide, content: await getPage(guide.slug) }))),
    getQuranCourses(), getPosts(ALL_POSTS_LIMIT), getPublishedSlugs(),
  ]);
  const guides = guideRecords.filter(guide => guide.content && shouldIncludeInSitemap(guide.content, guide.path, SITE_URL));
  const courseChoices = COURSE_STARTING_POINTS.flatMap(choice => {
    const course = courses.find(course => course.slug === choice.slug);
    const record = published.courses.find(course => course.slug === choice.slug);
    return course && record && shouldIncludeInSitemap(record, `/courses/${course.slug}`, SITE_URL) ? [{ ...choice, course }] : [];
  });
  const articles = LEARNING_ARTICLE_PATHS.flatMap(slug => {
    const post = posts.find(post => post.slug === slug);
    const record = published.posts.find(post => post.slug === slug);
    return post && record && shouldIncludeInSitemap(record, `/blog/${slug}`, SITE_URL) ? [post] : [];
  });
  const printableResources = published.pages.find(page => page.slug === "free-quran-learning-resources");
  const showPrintables = printableResources && shouldIncludeInSitemap(printableResources, "/free-quran-learning-resources", SITE_URL);
  const resources = [
    ...guides.map(guide => ({ name: guide.title, path: guide.path })),
    ...articles.map(post => ({ name: post.title, path: `/blog/${post.slug}` })),
    ...(showPrintables ? [{ name: "Free printable Quran practice resources", path: "/free-quran-learning-resources" }] : []),
  ];
  const resourceList = {
    "@context": "https://schema.org", "@type": "ItemList", "@id": `${SITE_URL}/learn#resources`,
    name: "Quran learning guides and practical articles", numberOfItems: resources.length,
    itemListElement: resources.map((resource, index) => ({ "@type": "ListItem", position: index + 1, name: resource.name, url: `${SITE_URL}${resource.path}` })),
  };
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbSchema([{ name: "Learning guides", path: "/learn" }], SITE_URL)) }} />
    {resources.length > 0 && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(resourceList) }} />}
    <PageHero board path="/learn" modified={STATIC_PAGES_REVIEWED} title="Quran learning guides for families and adults" intro="Find a guide for your first Arabic letters, your child’s first lesson, or getting back into regular Quran reading as an adult." />
    <div className="page-wrap py-12">
      <nav aria-label="On this learning guide" className="flex flex-wrap gap-x-7 gap-y-1 font-semibold text-leaf-700">
        {[["#course-comparison", "Compare courses"], ["#learning-guides", "Choose a guide"], ["#practice-resources", "Practice resources"], ["#before-enrolling", "Before enrolling"], ...(articles.length > 0 ? [["#practical-articles", "Practical articles"]] : [])].map(([href, label]) => <a key={href} className="inline-flex min-h-11 items-center underline underline-offset-4" href={href}>{label}</a>)}
      </nav>
      <section id="course-comparison" aria-labelledby="course-comparison-heading" className="scroll-mt-28 py-10">
        <h2 id="course-comparison-heading" className="text-3xl">Which Quran course should I start with?</h2>
        <p className="mt-4 max-w-3xl text-ink-soft">If the Arabic letters are new to you, start with Noorani Qaida. If you know them already, Quran reading with Tajweed is usually the next step, and Hifz comes after that. Arabic and translation are about understanding what you read. If you are not sure, <Link prefetch={false} className="font-semibold text-leaf-700 underline" href="/courses#check-your-level">check it in five short steps</Link>, or let a teacher hear you in the trial.</p>
        {courseChoices.length > 0 && <div role="region" aria-label="Quran course comparison" tabIndex={0} className="article-table-scroll">
          <table className="w-full min-w-[36rem] text-left">
            <caption className="sr-only">Compare your starting point with the focus of each available Quran course</caption>
            <thead><tr><th scope="col" className="p-4">Where you are now</th><th scope="col" className="p-4">Course</th><th scope="col" className="p-4">What you work on</th></tr></thead>
            <tbody>{courseChoices.map(choice => <tr key={choice.slug} ><td className="p-4 align-top">{choice.startingPoint}</td><th scope="row" className="p-4 align-top font-semibold"><Link prefetch={false} className="text-leaf-700 underline underline-offset-4" href={`/courses/${choice.slug}`}>{choice.course.title}</Link></th><td className="p-4 align-top text-ink-soft">{choice.focus}</td></tr>)}</tbody>
          </table>
        </div>}
        <p className="mt-4 max-w-3xl text-ink-soft">Tajweed is how the letters are pronounced, so it comes up in reading and in Hifz. The <Link prefetch={false} className="font-semibold text-leaf-700 underline" href="/courses/tajweed">Tajweed learning guide</Link> shows what is taught. How quickly you get there depends on where you start and how often you practise, so we don’t promise a finishing date.</p>
      </section>
    </div>
    <section id="learning-guides" aria-labelledby="learning-guides-heading" className="page-wrap scroll-mt-28 pb-14">
      <h2 id="learning-guides-heading" className="mb-7 text-3xl">A guide for each kind of learner</h2>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {guides.map(g => <Link prefetch={false} className="editorial-card flex flex-col" key={g.slug} href={g.path}>
          <ContentImage src={g.content.cover_url} alt={g.content.cover_alt} sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 390px" className="aspect-[3/2] w-full object-cover" />
          <div className="p-5"><h3 className="text-xl font-bold text-mushaf-900">{g.title}</h3><p className="mt-1 text-[0.95rem] font-semibold text-gold-700">{g.audience}</p>{g.content.excerpt && <p className="mt-2 leading-relaxed text-ink-soft">{g.content.excerpt}</p>}</div>
        </Link>)}
      </div>
    </section>
    <section id="practice-resources" aria-labelledby="practice-resources-heading" className="page-wrap scroll-mt-28 pb-14">
      <h2 id="practice-resources-heading" className="text-2xl sm:text-3xl">Practise between lessons</h2>
      <p className="mt-4 max-w-3xl text-ink-soft">Work on one skill at a time, and keep a note of what you want your teacher to hear.</p>
      <ul className="mt-6 grid gap-x-12 gap-y-6 sm:grid-cols-2">
        <li className="border-t-2 border-gold-400 pt-4"><h3 className="text-xl"><Link prefetch={false} className="text-leaf-700 underline underline-offset-4" href="/surahs">Surahs with transliteration and meaning</Link></h3><p className="mt-1.5 text-ink-soft">All of Juz Amma, Ya-Sin, Al-Mulk, Al-Kahf and more in Arabic, Latin letters and English, with the Tajweed rules under every ayah.</p></li>
        <li className="border-t-2 border-gold-400 pt-4"><h3 className="text-xl"><Link prefetch={false} className="text-leaf-700 underline underline-offset-4" href="/quran-study">Online Quran practice tools</Link></h3><p className="mt-1.5 text-ink-soft">Two apps for reading and listening, and a ten-minute way to use them.</p></li>
        <li className="border-t-2 border-gold-400 pt-4"><h3 className="text-xl"><Link prefetch={false} className="text-leaf-700 underline underline-offset-4" href="/glossary">Glossary of Quran lesson words</Link></h3><p className="mt-1.5 text-ink-soft">Tajweed, makharij, qalqalah, sabaq, manzil and the other words teachers use, each in a sentence or two.</p></li>
        {showPrintables && <li className="border-t-2 border-gold-400 pt-4"><h3 className="text-xl"><Link prefetch={false} className="text-leaf-700 underline underline-offset-4" href="/free-quran-learning-resources">Free printable Quran practice resources</Link></h3><p className="mt-1.5 text-ink-soft">Trackers for Noorani Qaida, Makharij and Hifz revision.</p></li>}
      </ul>
    </section>
    <section id="before-enrolling" aria-labelledby="before-enrolling-heading" className="scroll-mt-28 border-y border-gold-300 bg-cream py-14">
      <div className="page-wrap"><h2 id="before-enrolling-heading" className="text-3xl">What should I check before enrolling?</h2>
        <p className="mt-4 max-w-3xl text-ink-soft">Check three things before you enrol: who the teacher is and which language they explain in, what the hour and the fee are on your own clock and in your own currency, and how the free trial goes.</p>
        <div className="mt-7 grid gap-7 md:grid-cols-3">
          <div><h3 className="text-xl">The teacher</h3><p className="mt-3 text-ink-soft">Ask which language the teacher explains in, whether they have taught someone at your level, and how you will hear about progress. You can ask for a female teacher; Admissions checks who is free for your course and hour. For a child, ask how you can sit in and who to speak to if something worries you.</p><Link prefetch={false} className="mt-3 inline-flex min-h-11 items-center font-semibold text-leaf-700 underline underline-offset-4" href="/teachers">Meet the teachers</Link></div>
          <div><h3 className="text-xl">The hour and the fee</h3><p className="mt-3 text-ink-soft">Settle the day, the time on your own clock, how many lessons a week and the currency. Read what happens when you miss or move a class before you choose a package. Our country pages are about lesson times; all teaching is online and we have no branches.</p><p className="mt-3 flex flex-wrap gap-x-6"><Link prefetch={false} className="inline-flex min-h-11 items-center font-semibold text-leaf-700 underline underline-offset-4" href="/locations">Check your country and time zone</Link><Link prefetch={false} className="inline-flex min-h-11 items-center font-semibold text-leaf-700 underline underline-offset-4" href="/pricing">Compare published packages</Link></p></div>
          <div><h3 className="text-xl">The three-day free trial</h3><p className="mt-3 text-ink-soft">Tell us the learner’s age, what they can read and which times suit you, and the team contacts you to arrange the lessons. Every plan except the Weekend plan starts with the trial. Decide on regular classes after you have heard what the teacher says.</p><Link prefetch={false} className="btn btn-primary mt-5 max-w-full whitespace-normal text-center" href="/free-trial">Request a three-day trial</Link></div>
        </div>
      </div>
    </section>
    {articles.length > 0 && <section id="practical-articles" aria-labelledby="practical-articles-heading" className="page-wrap scroll-mt-28 py-14">
      <h2 id="practical-articles-heading" className="text-2xl sm:text-3xl">Practical answers for lessons at home</h2>
      <p className="mt-4 max-w-3xl text-ink-soft">Short articles on getting ready for a trial, practising a correction and talking to the teacher about progress.</p>
      <ul className="mt-7 grid gap-x-12 gap-y-7 sm:grid-cols-2">{articles.map(post => <li key={post.slug} className="border-t border-line-strong pt-4"><h3 className="text-[1.15rem]"><Link prefetch={false} className="text-leaf-700 underline decoration-leaf-700/30 underline-offset-4 hover:decoration-leaf-700" href={`/blog/${post.slug}`}>{post.title}</Link></h3>{post.excerpt && <p className="mt-1.5 text-ink-soft">{post.excerpt}</p>}</li>)}</ul>
      <Link prefetch={false} href="/blog" className="btn btn-outline mt-8">All practical articles</Link>
    </section>}
  </>;
}
