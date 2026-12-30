import { SIBLING_ANSWER, SIBLING_ARTICLE_SLUG } from "@/lib/article-answers";
import { getAcademicCourses, getQuranCourses, getPublishedSlugs, getSettings } from "@/lib/site-data";
import { shouldIncludeInSitemap, organizationIdentityProfiles } from "@/lib/seo";
import { SITE_URL } from "@/lib/config";
import { LEARNING_GUIDES } from "@/lib/learning-guides";
import { INDEXED_MARKETS, getLocation, locationPath } from "@/lib/locations";
import { MARKET_GUIDES } from "@/lib/market-guides";
import { LAST_TEN_PATH, SURAHS, SURAHS_PATH, surahPath } from "@/lib/surahs";

export const dynamic = "force-static";
export const revalidate = 3600;

const label = value => String(value || "").replace(/[\[\]\r\n]/g, " ").trim();
export async function GET() {
  const [courses, academic, published, settings] = await Promise.all([getQuranCourses(), getAcademicCourses(), getPublishedSlugs(), getSettings()]);
  // These are website-configured outbound links, not independent proof of account ownership.
  const profiles = Object.entries(settings?.["site.social"] || {}).filter(([, url]) => typeof url === "string" && /^https:\/\/[^\s]+$/.test(url));
  const identityProfiles = organizationIdentityProfiles(settings?.["site.social"]);
  const familyDiscount = settings?.["site.family_discount"];
  const familyDiscountCopy = familyDiscount?.enabled && Number(familyDiscount?.percent) > 0
    ? `Each additional child from the same family receives ${Number(familyDiscount.percent)}% off their monthly fee.`
    : "Ask the coordinator whether a sibling discount is available for your selected plan.";
  const PROFILE_NAMES = { x: "X (Twitter)", facebook: "Facebook", instagram: "Instagram", trustpilot: "Trustpilot", youtube: "YouTube", tiktok: "TikTok", linkedin: "LinkedIn" };
  const eligible = (collection, prefix) => new Set(collection.filter(row => shouldIncludeInSitemap(row, `${prefix}/${row.slug}`, SITE_URL)).map(row => row.slug));
  const courseSlugs = eligible(published.courses, "/courses"), postSlugs = eligible(published.posts, "/blog");
  const lines = [
    "# Online Quran College", "",
    "> Live one-to-one online Quran learning for children and adults.", "",
    "The public website describes courses, class fees, trial eligibility and remote lesson scheduling. Location pages describe online service coverage, not physical offices. The coordinator confirms which teacher is free and the details of the package.", "",
    "## When to use this website", "",
    "Use these public pages to compare a learner’s starting point with the available Quran courses, understand published package and trial terms, prepare questions for a first lesson, or plan a proposed class time in the learner’s country. Follow the course, article and country links below with ordinary HTTP GET requests. Confirm the booking and the teacher with the coordinator; obtain the learner’s or guardian’s consent before submitting a request.", "",
    "## Start here", "",
    "- [Course comparison](/courses)",
    ...(academic.length ? ["- [Academic tuition: school and college subjects](/academic-subjects)"] : []),
    "- [Fees and packages](/pricing): Every plan starts with a three-day free trial, except the Weekend plan.",
    "- [Trial request and eligibility](/free-trial): a coordinator confirms the lesson time, teacher and plan.",
    "- [Country lesson guides: UK, USA, Canada, Australia, UAE](/locations)",
    ...(postSlugs.has("online-quran-classes-europe-time-zones") ? ["- [Planning lessons across European time zones](/blog/online-quran-classes-europe-time-zones): compare local lesson times and seasonal clock changes."] : []),
    ...(postSlugs.has("arabic-for-quran-readers") ? ["- [How to learn Arabic to understand the Quran](/blog/arabic-for-quran-readers): the most frequent small words of the Quran with counts, and a six-week plan."] : []),
    ...(postSlugs.has("most-common-words-in-the-quran") ? ["- [The most common words in the Quran](/blog/most-common-words-in-the-quran): forty words with their counts by dictionary form, and how many words cover half, three quarters and 80 percent of the text."] : []),
    "- [Learning guides](/learn)",
    "- [Find an article by learning topic](/blog#blog-topics-heading)",
    "- [Plan an Australian lesson by state, city or territory](/locations/australia#australia-local-guide)",
    "- [Quran classes by US city and state](/locations/united-states#us-states)",
    "- [Free three-day trial for families in the USA](/usa-quran-classes)",
    "- [Frequently asked questions](/faq): trial, scheduling, teachers, payments and getting started.",
    "- [Teachers](/teachers): public teacher profiles. Families can ask for a female teacher; Admissions confirms the language and who is available.",
    "- [About the college](/about)",
    "- [When is Ramadan 2027?](/ramadan-2027): expected dates for a first fast on 8 or 9 February, who decides them in the USA, Canada, the UK, Australia and the UAE, the evenings of the last ten nights, iftar times in ten cities, and a 30-day calendar with the juz of each day.",
    `- [Quran transliteration with meaning and Tajweed](${SURAHS_PATH}): ${SURAHS.length} pages. Each gives a surah or passage in Arabic, in Latin letters as it is read aloud, and in English (Marmaduke Pickthall, 1930), with the Tajweed rules named under every ayah and counted in a table. Among them: ${SURAHS.filter(({ slug }) => ["al-fatiha", "ayatul-kursi", "yaseen", "al-mulk", "al-kahf", "ar-rahman"].includes(slug)).map((surah) => `[${surah.name}](${surahPath(surah)})`).join(", ")} and [the last ten surahs](${LAST_TEN_PATH}).`,
    "- [Free Quran practice tools](/quran-study): tests for the letters of ikhfa, izhar, idgham and qalqalah, for heavy letters and sun letters, quizzes on the four noon rules, the three rules of the meem, the kinds of madd and the stop signs, a juz finder for any page or surah, and calculators for reading time and Hifz.",
    "- [Which Quran course should I start with?](/courses#check-your-level): five short things to read aloud; the first one that does not go well shows whether to begin with Noorani Qaida, Quran reading with Tajweed, Hifz or translation.",
    "- [Free printable Quran trackers](/free-quran-learning-resources): 30-day Ramadan tracker, weekly Hifz tracker, Noorani Qaida log and Makharij pairs, free for non-commercial teaching.",
    ...(postSlugs.has("makharij-explained-for-beginners") ? ["- [Makharij chart with a letter finder](/blog/makharij-explained-for-beginners#find-a-letter): choose an Arabic letter to see where it is formed, what it does in the rules of Tajweed and a word from the Quran."] : []),
    "- [Editorial standards](/editorial-standards): who writes the articles, how Quran and hadith references are checked, AI use, reviews and corrections.",
    "- [Contact the college](/contact)", "",
    // Facts the public pages already state, so an assistant can answer without guessing.
    "## Key facts", "",
    "- Lessons are live, one-to-one and online, for children and adults.",
    "- Learners can share a teacher preference when booking; Admissions confirms availability for the requested course, language and time.",
    "- Every plan starts with a three-day free trial and no card is needed; the Weekend plan is excluded.",
    `- ${familyDiscountCopy}`,
    "- Fees can be shown converted into the visitor's currency for guidance; the coordinator confirms the fee and payment currency before enrolment.",
    "- Lessons are arranged in the learner's time zone. Country pages describe online coverage, not physical offices.", "",
    "## Profile links configured on this website", "",
    "The following profile URLs are configured as outbound links on the OQC website. A website link does not independently verify account ownership or profile administration:",
    ...profiles.map(([key, url]) => `- [${label(PROFILE_NAMES[key] || key)}](${url})`), "",
    "Only the exact OQC profile URLs that the college confirmed it controls are used as Organization sameAs references:",
    ...identityProfiles.map(url => `- [${({ "www.trustpilot.com": "Trustpilot", "www.facebook.com": "Facebook", "www.instagram.com": "Instagram", "x.com": "X (Twitter)" })[new URL(url).hostname]} identity reference](${url})`), "",
    "## Reviews", "",
    "- [Independent reviews on Trustpilot](https://www.trustpilot.com/review/onlinequrancollege.com)",
    "- [Share your experience](/reviews): families can send a review to the college; a review appears on the website only when the reviewer gives permission (first name only, text unedited).", "",
    "## Learning guides", "",
    ...LEARNING_GUIDES.map(g => `- [${label(g.title)}](${g.path}): for ${label(g.audience).toLowerCase()}`), "",
    "## Answers and their public sources", "",
    "- [Where should a complete beginner start?](/courses/noorani-qaida) Noorani Qaida starts with Arabic letters and sounds, then moves to joined letters and basic reading.",
    "- [How do I request a Quran trial?](/free-trial#trial-faq) Send the course and the hours that suit you. A coordinator finds a teacher who is free and agrees the time. The trial is three days; the Weekend plan is excluded.",
    ...(postSlugs.has(SIBLING_ARTICLE_SLUG) ? [`- [${SIBLING_ANSWER.question}](/blog/${SIBLING_ARTICLE_SLUG}#quick-answer) ${SIBLING_ANSWER.answer}`] : []),
    "- [Can I request a female teacher?](/teachers) Families can share a teacher preference. Admissions confirms who is available for the learner’s course and schedule.",
    "- [How should a parent prepare for a first lesson?](/learn/quran-for-kids) Share the child’s current reading level and goals, and have a parent or guardian available for the introduction.",
    "- [Can an adult begin from scratch?](/learn/quran-for-adults) Yes. Adults start from what they can read now, even if that is nothing, and the teacher suggests a course in the trial.", "",
    "## Country pages", "",
    ...INDEXED_MARKETS.map(getLocation).filter(Boolean).map(c => `- [Online Quran classes in ${label(c.name)}](${locationPath(c)})`),
    "- [New Zealand lesson planning](/locations#new-zealand-lessons): propose a date and time in the learner’s local time. Admissions confirms the timetable and payment currency.", "",
    "## Market guidance and primary references", "",
    "The country hubs link to official government or regulator material for the specific time-zone, privacy, consumer-protection and licensing context. These references are independent public guidance, not endorsements of OQC. For the current source list, use each country's hub:",
    ...INDEXED_MARKETS.flatMap(slug => {
      const market = getLocation(slug);
      const guide = MARKET_GUIDES[slug];
      return guide ? [
        `### ${label(market?.name)}`,
        ...guide.sources.map(source => `- [${label(source.name)}](${source.url})`),
        "",
      ] : [];
    }),
    "## Courses", "",
    ...courses.filter(row => courseSlugs.has(row.slug)).map(row => `- [${label(row.title)}](/courses/${encodeURIComponent(row.slug)})`), "",
    "## Learning articles", "",
    ...published.posts.filter(row => postSlugs.has(row.slug)).sort((a, b) => a.slug.localeCompare(b.slug)).map(row => `- [${label(row.title)}](/blog/${encodeURIComponent(row.slug)})`), "",
    "## Further information", "",
    "- [Article RSS feed](/blog/feed.xml)",
    "- [Complete information in one plain-text file](/llms-full.txt)",
    "- [Online Quran College at a glance (page for people)](/at-a-glance)",
    "- [Glossary of words used in Quran lessons](/glossary)",
    "- [Public sitemap](/sitemap.xml)",
    "- [Privacy and optional analytics](/privacy-policy)",
    "- [Terms and conditions](/terms-and-conditions)",
    "- [Refund policy](/refund-policy)", "",
  ];
  // Absolute links: AI crawlers often read this file on its own, without a base URL.
  const body = lines.join("\n").replaceAll("](/", `](${SITE_URL}/`);
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8", "X-Content-Type-Options": "nosniff" } });
}
