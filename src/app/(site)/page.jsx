import { PRACTICE_GUIDES } from "@/lib/article-resources";
import { plateVisual } from "@/lib/plates";
import { HomeContact } from "@/components/site/home-contact";
import { ContentImage } from "@/components/site/content-image";
import { faqSchema, safeJsonLd } from "@/lib/seo";
import { NavigationLink as Link } from "@/components/site/navigation-link";
import { HomeHero } from "@/components/site/hero";
import { SectionHeading } from "@/components/site/chrome";
import { Benefits, CoursesGrid, CtaBand, FaqList, Steps, TeacherCard, Testimonials } from "@/components/site/sections";
import { PriceList } from "@/components/site/pricing-cards";
import { getQuranCourses, getFaqs, getPlans, getPosts, getSettings, getTeachers, getTestimonials } from "@/lib/site-data";
import { SITE_URL } from "@/lib/config";
import { truncate } from "@/lib/format";
import { fullReviews } from "@/lib/review-topics";
import { normalizeSeoSettings } from "@/lib/search-settings";
import { CmsPageSchema } from "@/components/site/custom-code";
import { US_LOCAL_PAGES } from "@/lib/us-states";

export const revalidate = 3600;

const COUNTRY_GUIDES = [
  { href: "/locations/united-kingdom", plate: "clock-uk", title: "Quran classes in the UK", text: "UK local times, courses and GBP quotes." },
  { href: "/locations/united-states", plate: "clock-usa", title: "Quran classes in the USA", text: "US time zones, courses and USD packages." },
  { href: "/locations/canada", plate: "clock-canada", title: "Quran classes in Canada", text: "Canadian time zones, courses and USD fee guide." },
  { href: "/locations/australia", plate: "clock-australia", title: "Quran classes in Australia", text: "Lesson times for your city and approximate fees in AUD." },
  { href: "/locations/united-arab-emirates", plate: "clock-uae", title: "Quran classes in the UAE", text: "Gulf Standard Time, courses and AED quotes." },
  { href: "/blog/online-quran-classes-europe-time-zones", plate: "clock-europe", title: "Quran classes across Europe", text: "Local lesson times, clock changes and a guide to arranging your trial." },
];

// What the published questions and answers say about a lesson. Every published plan has 30-minute one-to-one classes.
// The first sentence answers the heading on its own, for a reader who stops there (and for answer engines).
const LESSON_ANSWER = "Each lesson is a live video call of 30 minutes with one teacher and one learner. You read from the page on the screen, the teacher listens and corrects you, and you end with a page to practise before the next lesson.";
const LESSON = [
  ["The page is on your screen", "Your teacher opens the Qaida or the mushaf on screen, so there are no books to buy."],
  ["You read, the teacher listens", "Pronunciation is corrected as you go, and Tajweed rules come up in the lines you are reading."],
  ["You can see and hear each other", "Every class is live and one-to-one, with video, screen sharing and an interactive whiteboard."],
  ["You have something to practise", "The teacher shares PDF copies, so the same page is there between lessons."],
];

export async function generateMetadata() {
  const settings = await getSettings();
  const seo = normalizeSeoSettings(settings["site.seo"]);
  const shareImage = { url: "/opengraph-image", width: 1200, height: 630, alt: "Online Quran College: learn the Quran online, one-to-one, beside a page of Surah Al-Falaq with Tajweed colours" };
  return {
    title: { absolute: seo.title ?? "Online Quran College" },
    description: seo.description || "Live one-to-one online Quran classes for children and adults. Explore Noorani Qaida, Tajweed, Hifz and Arabic with Online Quran College.",
    alternates: { canonical: "/", types: { "application/rss+xml": [{ url: "/blog/feed.xml", title: "Online Quran College articles" }] } },
    twitter: { card: "summary_large_image", title: seo.title || "Online Quran College", description: seo.description || "Live online Quran lessons for children and adults, with flexible class times.", images: [shareImage] },
    openGraph: { type: "website", siteName: "Online Quran College", locale: "en_GB", title: seo.title || "Online Quran College", description: seo.description || "Live online Quran lessons for children and adults, with flexible class times.", url: "/", images: [shareImage] },
  };
}

export default async function HomePage() {
  const [settings, courses, plans, faqs, teachers, testimonials, posts] = await Promise.all([
    getSettings(),
    getQuranCourses(),
    getPlans(),
    getFaqs(),
    getTeachers(),
    getTestimonials(),
    getPosts(3),
  ]);
  const standardPlans = plans.filter((p) => /^package/i.test(p.name)).slice(0, 4);
  const homePlans = standardPlans.length >= 3 ? standardPlans : plans.slice(0, 4);

  const jsonLd = { "@context": "https://schema.org", "@type": "WebPage", "@id": `${SITE_URL}/#webpage`, url: SITE_URL, name: "Online Quran College", isPartOf: { "@id": `${SITE_URL}/#website` }, about: { "@id": `${SITE_URL}/#organization` }, inLanguage: "en-GB" };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }} />
      <CmsPageSchema path="/" />
      <HomeHero hero={settings["site.hero"]} />
      {/* One compact row of links, in the same order as the sections below. It scrolls sideways on phones. */}
      <nav aria-label="On this page" className="border-b border-line bg-cream">
        <ul className="page-wrap home-jump-row flex gap-2 overflow-x-auto py-2 sm:flex-wrap sm:overflow-visible">
          {[["#courses", "Courses"], ["#how-it-works", "How it works"], ...(homePlans.length ? [["#fees", "Fees"]] : []), ...(testimonials.length ? [["#reviews", "Reviews"]] : []), ["#countries", "Your country"], ["#us-states", "US cities"], ...(faqs.length ? [["#questions", "Questions"]] : []), ["#contact", "Contact"]].map(([href, label]) => <li key={href} className="shrink-0"><a href={href} className="home-jump-link">{label}</a></li>)}
        </ul>
      </nav>

      <section id="courses" className="scroll-mt-24 py-14 sm:py-20" aria-labelledby="courses-heading">
        <div className="page-wrap">
          <SectionHeading
            title={<span id="courses-heading">Online Quran courses, from the first letter to Hifz</span>}
            intro="Our online Quran classes are for children from about 4½ and for adults of any age. New to Arabic letters? Begin with Noorani Qaida. If you can already read, work on your Tajweed, start memorising, or learn what the verses mean."
          />
          <div className="mt-9">
            <CoursesGrid courses={courses} swipe />
          </div>
          <nav aria-label="Find Quran lessons for your needs" className="mt-8">
            <ul className="flex flex-wrap gap-x-8 gap-y-1 font-semibold text-leaf-700">
              <li><Link href="/courses" className="inline-flex min-h-11 items-center underline underline-offset-4">All courses</Link></li>
              <li><Link href="/courses#check-your-level" className="inline-flex min-h-11 items-center underline underline-offset-4">Not sure which one? Check it in five steps</Link></li>
              <li><Link href="/learn/quran-for-kids" className="inline-flex min-h-11 items-center underline underline-offset-4">Online Quran classes for kids</Link></li>
              <li><Link href="/learn/quran-for-adults" className="inline-flex min-h-11 items-center underline underline-offset-4">Online Quran classes for adults</Link></li>
              <li><Link href="/learn/female-quran-teacher" className="inline-flex min-h-11 items-center underline underline-offset-4">Learning with a female Quran teacher</Link></li>
              <li><Link href="/ramadan-2027" className="inline-flex min-h-11 items-center underline underline-offset-4">Ramadan 2027: dates and a juz for each day</Link></li>
            </ul>
          </nav>
        </div>
      </section>

      <section id="how-it-works" className="scroll-mt-24 border-t border-gold-300 bg-cream py-14 sm:py-20">
        <div className="page-wrap">
          <SectionHeading title="How it works" />
          <div className="mt-9">
            <Steps steps={settings["site.steps"]} tone="light" />
          </div>
          <Link href="/free-trial" className="btn btn-primary btn-lg mt-10">Register for free</Link>
        </div>
      </section>

      <section className="board py-14 sm:py-20" aria-labelledby="lesson-heading">
        <div className="page-wrap grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div>
            <SectionHeading tone="dark" title={<span id="lesson-heading">What happens in a 30-minute lesson</span>} intro={LESSON_ANSWER} />
            <dl className="mt-8 space-y-6">
              {LESSON.map(([title, text]) => (
                <div key={title} className="border-l-2 border-gold-400 pl-5">
                  <dt className="text-[1.15rem] font-bold text-white">{title}</dt>
                  <dd className="mt-1 leading-relaxed text-white/85">{text}</dd>
                </div>
              ))}
            </dl>
          </div>
          <figure>
            <ContentImage {...plateVisual("feedback-slip")} sizes="(max-width: 1023px) calc(100vw - 2rem), 560px" className="w-full rounded-lg" />
            <figcaption className="mt-3 text-[0.95rem] text-white/85">An example of a practice note after a lesson</figcaption>
          </figure>
        </div>
      </section>

      {homePlans.length > 0 && (
        <section id="fees" className="scroll-mt-24 bg-cream py-14 sm:py-20" aria-labelledby="fees-heading">
          <div className="page-wrap">
            <SectionHeading
              title={<span id="fees-heading">Monthly fees</span>}
              intro="Every lesson is one-to-one. The fee depends on the course and on how many lessons you take each week."
            />
            <div className="mt-8">
              <PriceList plans={homePlans} />
            </div>
            <p className="mt-5 max-w-3xl text-[0.97rem] text-ink-soft">
              Prices here are in US dollars. The fees page shows them in pounds, Australian dollars and dirhams as well, and Admissions confirms your fee before you enrol.
            </p>
            <p className="mt-4"><Link href="/pricing" className="inline-flex min-h-11 items-center font-semibold text-leaf-700 underline underline-offset-4">See all packages and fees in your currency</Link></p>
          </div>
        </section>
      )}

      {testimonials.length > 0 && (
        <section id="reviews" className="scroll-mt-24 py-14 sm:py-20">
          <div className="page-wrap">
            <SectionHeading title="What families say" intro="Reviews sent through our website and shown with each reviewer’s permission (first name only)." />
            <div className="mt-9">
              <Testimonials items={fullReviews(testimonials, 9)} swipe />
            </div>
            <p className="mt-3">Already learning with us? <Link className="font-semibold text-leaf-700 underline underline-offset-4" href="/reviews">Share your experience</Link></p>
          </div>
        </section>
      )}

      {settings["site.benefits"]?.length > 0 && (
        <section className="bg-leaf-50 py-14 sm:py-20">
          <div className="page-wrap">
            <SectionHeading title="Good to know before you start" />
            <div className="mt-9">
              <Benefits items={settings["site.benefits"]} />
            </div>
          </div>
        </section>
      )}

      {teachers.length > 0 && (
        <section className="py-14 sm:py-20">
          <div className="page-wrap">
            <SectionHeading title="Our Quran teachers" intro="Each profile lists what the teacher specialises in and the languages they teach in. Tell Admissions if you have a preference." />
            <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {teachers.slice(0, 4).map((t) => (
                <TeacherCard key={t.id} teacher={t} />
              ))}
            </div>
            <p className="mt-6"><Link href="/teachers" className="inline-flex min-h-11 items-center font-semibold text-leaf-700 underline underline-offset-4">All teachers</Link></p>
          </div>
        </section>
      )}

      <section id="countries" className="scroll-mt-24 border-t border-gold-300 bg-cream py-14 sm:py-20" aria-labelledby="countries-heading">
        <div className="page-wrap">
          <SectionHeading title={<span id="countries-heading">Lessons on your own clock</span>} intro="Each page shows lesson hours where you live and what the fees look like there." />
          <div className="swipe-row mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {COUNTRY_GUIDES.map((item) => (
              <Link key={item.href} href={item.href} prefetch={false} className="editorial-card flex flex-col">
                <ContentImage {...plateVisual(item.plate)} sizes="(max-width: 639px) 84vw, (max-width: 1023px) 50vw, 390px" className="aspect-[3/2] w-full object-cover" />
                <div className="p-5"><h3 className="text-xl font-bold text-mushaf-900">{item.title}</h3><p className="mt-1.5 text-ink-soft">{item.text}</p></div>
              </Link>
            ))}
          </div>
          <p className="mt-6 text-ink-soft">Somewhere else? <Link href="/locations" className="font-semibold text-leaf-700 underline underline-offset-4">See every country we plan classes for</Link>.</p>

          <div id="us-states" className="mt-14 scroll-mt-24" aria-labelledby="us-states-heading">
            <SectionHeading
              title={<span id="us-states-heading">Quran classes by US city and state</span>}
              intro="Each page has the school holidays, sunset times and Ramadan 2027 dates of that place, so you can choose a lesson hour that lasts."
            />
            <ul className="mt-6 grid grid-cols-2 gap-x-8 lg:grid-cols-4">
              {US_LOCAL_PAGES.map(([name, href]) => <li key={href} className="border-t border-gold-300"><Link href={href} prefetch={false} className="flex min-h-12 items-center text-[1.05rem] font-semibold text-mushaf-900">{name}</Link></li>)}
            </ul>
            <p className="mt-6 text-ink-soft">
              Living somewhere else in the USA? Lessons are the same in every state. Plan them <Link href="/locations/united-states" className="font-semibold text-leaf-700 underline underline-offset-4">by your time zone</Link>, or read about the <Link href="/usa-quran-classes" className="font-semibold text-leaf-700 underline underline-offset-4">free three-day trial for US families</Link>.
            </p>
          </div>
        </div>
      </section>

      <section id="about" aria-labelledby="about-heading" className="scroll-mt-24 py-14 sm:py-20">
        <div className="page-wrap grid items-center gap-9 lg:grid-cols-2 lg:gap-16">
          <div className="min-w-0">
            <SectionHeading title={<span id="about-heading">About Online Quran College</span>} />
            <p className="mt-4 text-[1.08rem] leading-relaxed text-ink-soft"><strong className="font-semibold text-mushaf-900">Online Quran College is an online school that teaches the Quran live, with one teacher for one learner.</strong> Our students are children and adults. Some come to us before their first Arabic letter. Others can already read and want a teacher to listen to their recitation or their memorisation. Admissions helps you choose where to begin.</p>
            <ul className="mt-6 flex flex-wrap gap-x-8 gap-y-1 font-semibold text-leaf-700">
              <li><Link href="/about" className="inline-flex min-h-11 items-center underline underline-offset-4">How the college works</Link></li>
              <li><Link href="/at-a-glance" className="inline-flex min-h-11 items-center underline underline-offset-4">All facts on one page</Link></li>
              <li><Link href="/careers" className="inline-flex min-h-11 items-center underline underline-offset-4">Careers and opportunities</Link></li>
            </ul>
          </div>
          <ContentImage {...plateVisual("hadith-best")} sizes="(max-width: 1023px) calc(100vw - 2rem), 560px" className="w-full rounded-lg" />
        </div>
      </section>

      {faqs.length > 0 && (
        <section id="questions" className="scroll-mt-24 bg-leaf-50 py-14 sm:py-20">
          <div className="page-wrap grid gap-9 lg:grid-cols-[0.75fr_1.25fr] lg:gap-14">
            <div>
              <SectionHeading title="Questions families ask us" intro="If yours is not here, send us a message below." />
              <p className="mt-5"><Link href="/faq" className="inline-flex min-h-11 items-center font-semibold text-leaf-700 underline underline-offset-4">All questions</Link></p>
            </div>
            <div><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(faqSchema(faqs.slice(0, 5))) }} /><FaqList faqs={faqs.slice(0, 5)} /></div>
          </div>
        </section>
      )}

      <section id="contact" className="scroll-mt-24 py-14 sm:py-20">
        <div className="page-wrap grid gap-9 lg:grid-cols-[0.75fr_1.25fr] lg:gap-14">
          <SectionHeading title="Send us a message" intro="Ask about a course, fees or class times. A coordinator replies by email or WhatsApp." />
          <HomeContact consentText={settings["site.forms"]?.consent_text} successText={settings["site.forms"]?.contact_success} />
        </div>
      </section>

      {posts.length > 0 && <section id="blog" className="border-t border-gold-300 bg-cream py-14 sm:py-20"><div className="page-wrap">
        <SectionHeading title="From our blog" intro="Letters, rules and practice plans, written for families and for adults learning on their own." />
        <div className="mt-9 grid gap-6 md:grid-cols-3">{posts.map((post) => <Link key={post.slug} href={`/blog/${post.slug}`} prefetch={false} className="editorial-card flex flex-col"><ContentImage src={post.cover_url} alt={post.cover_alt} sizes="(max-width: 767px) calc(100vw - 2rem), 390px" className="aspect-[3/2] w-full object-cover" /><div className="p-5"><h3 className="text-xl font-bold text-mushaf-900">{post.title}</h3><p className="mt-2 text-ink-soft">{truncate(post.excerpt || "", 110)}</p></div></Link>)}</div>
        <nav aria-label="Quran practice and family guides" className="mt-7">
          <ul className="flex flex-wrap gap-x-8 gap-y-1">
            <li><Link href="/blog" className="inline-flex min-h-11 items-center font-semibold text-leaf-700 underline underline-offset-4">All articles</Link></li>
            <li><Link href="/quran-study" className="inline-flex min-h-11 items-center font-semibold text-leaf-700 underline underline-offset-4">Quran practice tools</Link></li>
            {Object.values(PRACTICE_GUIDES).map(({ label, href }) => <li key={href}><Link href={href} prefetch={false} className="inline-flex min-h-11 items-center font-semibold text-leaf-700 underline underline-offset-4">{label}</Link></li>)}
          </ul>
        </nav></div></section>}
      <CtaBand
        title="Start with three free days"
        text="Register for a 3-day free trial. Admissions checks which teacher is available at your hour and agrees the time with you. No card is needed, and only the Weekend plan is excluded."
      />
    </>
  );
}
