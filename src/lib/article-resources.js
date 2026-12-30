export const PRACTICE_GUIDES = {
  letters: { label: "See where each Arabic letter is formed", href: "/blog/makharij-explained-for-beginners#find-a-letter" },
  vocabulary: { label: "Learn eighteen small words of the Quran", href: "/blog/arabic-for-quran-readers#section-eighteen-words-you-will-meet-again-and-again" },
  siblings: { label: "See a sample timetable for siblings", href: "/blog/family-quran-learning-multiple-children#section-a-timetable-with-one-laptop" },
  pronunciation: { label: "Practise two similar Arabic sounds", href: "/blog/makharij-explained-for-beginners#section-what-to-do-when-and-sound-alike" },
};

// Editorial connections, not keyword-volume or ranking claims. Each link leads
// to an existing course, guide or practical article with a different purpose.
// 28 Dec 2026: "more" is a third link. The glossary and the practice page had one or two pages leading to them.
const GLOSSARY = ["Words you meet in lessons, explained", "/glossary"], PRACTICE = ["Practice at home between lessons", "/quran-study"];
// 30 Dec 2026: the pages of the surahs show the rules at work and are what somebody memorises from.
const SURAHS = ["Surahs with every rule in colour, transliteration and meaning", "/surahs"];
const topics = {
  parents: { label: "For parents", guide: ["Online Quran classes for kids: a guide for parents", "/learn/quran-for-kids"], course: ["The Noorani Qaida course", "/courses/noorani-qaida"] },
  reading: { label: "Where to begin", guide: ["Which course should you start with?", "/learn"], course: ["All Quran courses", "/courses"], more: PRACTICE },
  tajweed: { label: "Tajweed lessons", guide: ["Online Tajweed classes", "/courses/tajweed"], course: ["Quran reading with a teacher", "/courses/quran-nazara"], more: SURAHS },
  hifz: { label: "Memorising with a teacher", guide: ["The Hifz course", "/courses/hifz-quran"], course: ["Ask us about Hifz", "/contact"], more: SURAHS },
  adults: { label: "For adult learners", guide: ["Online Quran classes for adults: where you begin", "/learn/quran-for-adults"], course: ["All Quran courses", "/courses"], more: PRACTICE },
  qaida: { label: "Learning to read", guide: ["The Noorani Qaida course", "/courses/noorani-qaida"], course: ["Quran reading with a teacher", "/courses/quran-nazara"], more: GLOSSARY },
  understanding: { label: "Meaning and Arabic", guide: ["Quran translation and Tafseer", "/courses/quran-translation"], course: ["The Arabic course", "/courses/arabic-language"], more: GLOSSARY },
  women: { label: "Learning with a female teacher", guide: ["Female Quran teacher online: how to ask for one", "/learn/female-quran-teacher"], course: ["Meet the teachers", "/teachers"] },
  converts: { label: "For new Muslims", guide: ["Quran classes for reverts and new Muslims", "/learn/quran-for-reverts"], course: ["Start with Noorani Qaida", "/courses/noorani-qaida"], more: PRACTICE },
  international: { label: "Lesson hours and fees", guide: ["Find your country and time zone", "/locations"], course: ["Fees and plans", "/pricing"] },
};

const articleTopics = {
  "can-i-learn-quran-by-myself": "reading",
  "noorani-qaida-for-adults-online": "adults",
  "online-quran-classes-for-women-and-girls": "women",
  "online-quran-teacher-qualifications-child-safety-checks": "parents",
  "quran-study-for-new-muslims": "converts",
  "quranic-arabic-roadmap-first-year": "understanding",
  "choose-online-quran-classes-kids": "parents",
  "noorani-qaida-home-practice-checklist": "parents",
  "returning-to-quran-study-adults": "adults",
  "family-quran-learning-weekly-routine": "parents",
  "online-quran-class-fees-uk-comparison": "international",
  "help-your-kids-learn-quran-online": "parents",
  "importance-of-reciting-quran-with-tajweed": "tajweed",
  "memorization-techniques-for-beginners": "hifz",
  "quran-translation-and-arabic-difference": "understanding",
  "online-quran-lesson-setup-accessibility": "parents",
  "parent-teacher-quran-progress-review": "parents",
  "family-quran-learning-multiple-children": "parents",
  "choose-online-quran-teacher-usa": "international",
  "quran-lessons-australia-time-zones": "international",
  "quran-teacher-online-in-australia": "international",
  "online-quran-lessons-canada-time-zones": "international",
  "online-quran-class-fees-usa-comparison": "international",
  "online-quran-lessons-usa-time-zones": "international",
  "online-quran-lessons-uae-families": "international",
  "noorani-qaida-or-quran-reading": "reading",
  "adult-quran-beginner-first-month": "adults",
  "prepare-child-first-online-quran-trial": "parents",
  "tajweed-practice-with-feedback": "tajweed",
  "hifz-revision-with-school": "hifz",
  "questions-before-quran-course-enrolment": "reading",
  "how-long-to-learn-noorani-qaida": "parents",
  "how-long-does-hifz-take-online": "hifz",
  "tajweed-rules-for-beginners": "tajweed",
  "online-tafseer-classes-what-you-learn": "understanding",
  "sabaq-sabqi-manzil-explained": "hifz",
  "makharij-explained-for-beginners": "tajweed",
  "common-tajweed-mistakes": "tajweed",
  "qalqalah-letters": "tajweed",
  "noon-sakinah-and-tanween-rules": "tajweed",
  "ikhfa-letters": "tajweed",
  "quran-stop-signs": "tajweed",
  "heavy-letters-in-arabic": "tajweed",
  "how-many-juz-in-the-quran": "hifz",
  "ramadan-quran-plan-for-families": "parents",
  "what-age-start-online-quran-classes": "parents",
  // 19 Nov 2026: these posts had no topic, so four of them got no related-article links at all.
  "is-my-child-ready-for-hifz": "hifz",
  "online-hifz-classes-uae-routine": "hifz",
  "online-quran-classes-or-mosque-classes": "parents",
  "printable-weekly-quran-practice-planner": "parents",
  "online-quran-classes-kids-uae-school-routine": "international",
  "online-tajweed-classes-adults-uae": "tajweed",
  "online-quran-classes-europe-time-zones": "international",
  "online-quran-classes-new-zealand-time-zones": "international",
  "native-arabic-speaking-quran-teacher": "tajweed",
  "how-to-learn-quran-online-beginners-guide": "reading",
  "arabic-for-quran-readers": "understanding",
  "quran-translation-tafseer-beginners": "understanding",
  // 25 Dec 2026: the December articles fell back to the general links; now each points to its own subject.
  "online-quran-classes-for-teenagers-in-australia": "parents",
  "online-quran-classes-for-boys-in-australia": "parents",
  "online-quran-classes-for-girls-with-female-teachers-in-australia": "women",
  "how-can-parents-monitor-their-child-s-online-quran-learning-progress": "parents",
  "how-to-choose-online-quran-class-timings-for-your-children": "parents",
  "online-quran-lessons-for-siblings-individual-or-shared-classes": "parents",
  "online-quran-learning-for-school-age-children-in-australia": "parents",
  "how-to-choose-a-qualified-online-quran-teacher-for-your-child-in-australia": "parents",
  "how-to-find-a-patient-and-experienced-quran-teacher-for-young-children": "parents",
  "online-quran-classes-for-children-with-personalised-one-to-one-learning": "parents",
  "flexible-online-quran-classes-for-children-in-australia": "parents",
  "best-online-quran-classes-for-kids-in-australia": "parents",
  "how-to-keep-children-engaged-during-online-quran-lessons": "parents",
  "online-quran-classes-for-kids-uk": "parents",
  "online-quran-classes-for-kids-canada": "parents",
  "online-quran-classes-for-kids-usa": "parents",
  "online-quran-classes-uk-school-schedule": "parents",
  "online-quran-reading-lessons-for-children-with-qualified-teachers": "parents",
  "online-quran-classes-for-beginners-uk": "reading",
  "female-quran-teacher-online-usa": "women",
  "female-quran-teacher-online-for-women-and-girls": "women",
  "female-quran-teachers-for-online-reading-and-tajweed-lessons": "women",
  "online-quran-classes-for-adults-australia": "adults",
  "online-quran-classes-for-adults-canada": "adults",
  "online-quran-classes-for-adults-usa": "adults",
  "online-quran-lessons-for-university-students-in-australia": "adults",
  "online-quran-classes-for-adults-with-flexible-timings": "adults",
  "private-online-quran-lessons-for-adults": "adults",
  "one-to-one-quran-classes-for-busy-working-adults": "adults",
  "how-adults-can-improve-their-quran-reading-with-an-online-teacher": "adults",
  "online-quran-learning-for-adults-who-cannot-read-arabic": "adults",
  "best-online-quran-classes-for-adults-in-australia": "adults",
  "private-quran-tutor-or-online-quran-academy-for-adult-learners": "adults",
  "how-to-choose-an-online-quran-teacher-as-an-adult-learner": "adults",
  "choosing-an-online-quran-learning-plan-for-your-personal-goals": "adults",
  "how-to-fit-quran-learning-into-a-busy-work-and-family-schedule": "adults",
  "online-quran-reading-lessons-for-adults-choosing-a-teacher": "adults",
  "online-quran-classes-for-reverts-finding-the-right-learning-support": "converts",
  "online-quran-classes-adults-reverts-usa": "converts",
  "online-hifz-classes-how-it-works": "hifz",
  "learn-quranic-arabic-online-beginners-guide": "understanding",
  "best-online-quran-reading-and-tajweed-classes-in-australia": "tajweed",
  "best-online-tajweed-classes-in-australia": "tajweed",
  "how-to-choose-an-online-tajweed-teacher-for-your-child": "tajweed",
  "how-to-compare-online-quran-reading-and-tajweed-programmes": "tajweed",
  "online-quran-reading-improvement-classes-for-adults-and-children": "tajweed",
  "how-to-choose-online-quran-recitation-lessons-for-beginners": "tajweed",
  "online-quran-recitation-classes-with-personalised-feedback": "tajweed",
  "how-adults-can-choose-the-right-online-tajweed-lessons": "tajweed",
  "what-to-look-for-in-one-to-one-online-tajweed-lessons": "tajweed",
  "online-quran-pronunciation-lessons": "tajweed",
  "quran-reading-with-tajweed-choosing-the-right-learning-approach": "tajweed",
  // 28 Dec 2026: twelve reading guides (20261228150000_quran_reading_guides.sql)
  "noorani-qaida-lessons": "qaida",
  "arabic-harakat": "qaida",
  "sun-and-moon-letters": "qaida",
  "tanween-in-arabic": "tajweed",
  "izhar-letters": "tajweed",
  "idgham-letters": "tajweed",
  "iqlab-letter-and-examples": "tajweed",
  "how-many-surahs-in-the-quran": "reading",
  "sajdah-in-the-quran": "reading",
  "madd-rules": "tajweed", // 20261230090000_madd_meem_ghunnah_guides.sql
  "meem-sakinah-rules": "tajweed",
  "ghunnah-letters-and-rules": "tajweed",
  "juz-amma-surahs": "hifz",
  "hafiz-meaning": "hifz",
  "ijazah-and-hafs-an-asim": "tajweed",
  // The same evening: one main page for each search (20261228190000_one_page_for_each_search.sql)
  "most-common-words-in-the-quran": "understanding",
  "quran-classes-near-me": "parents",
  "how-long-does-it-take-to-read-the-quran": "adults", // 20261228220000_ramadan_and_reading_time.sql
};

export function articleResources(post) {
  const known = topics[articleTopics[post.slug]], topic = known || topics.reading;
  return { label: topic.label, links: [topic.guide, topic.course, known?.more].filter(Boolean).map(([label, href]) => ({ label, href })) };
}

// The country of an article is one of its tags. A parent in Canada has no use for Australian school
// terms, so an article about another country comes last (25 Dec 2026).
const COUNTRY_TAGS = new Set(["Australia", "Canada", "Europe", "New Zealand", "UAE", "UK", "USA"]);
const countryOf = post => (post.tags || []).find(tag => COUNTRY_TAGS.has(tag));

// Articles that belong side by side: who has read about izhar needs idgham next, not an article on choosing a
// teacher (28 Dec 2026). One article may stand in two rows.
const SERIES = [
  ["noon-sakinah-and-tanween-rules", "izhar-letters", "idgham-letters", "iqlab-letter-and-examples", "ikhfa-letters", "tanween-in-arabic"],
  ["tajweed-rules-for-beginners", "makharij-explained-for-beginners", "heavy-letters-in-arabic", "qalqalah-letters", "common-tajweed-mistakes", "online-quran-pronunciation-lessons"],
  ["meem-sakinah-rules", "ghunnah-letters-and-rules", "madd-rules", "tajweed-rules-for-beginners", "ikhfa-letters", "quran-stop-signs"],
  ["noorani-qaida-lessons", "arabic-harakat", "sun-and-moon-letters", "tanween-in-arabic", "how-long-to-learn-noorani-qaida", "noorani-qaida-or-quran-reading", "noorani-qaida-home-practice-checklist", "noorani-qaida-for-adults-online"],
  ["how-many-surahs-in-the-quran", "how-many-juz-in-the-quran", "juz-amma-surahs", "sajdah-in-the-quran", "quran-stop-signs"],
  ["hafiz-meaning", "juz-amma-surahs", "how-long-does-hifz-take-online", "sabaq-sabqi-manzil-explained", "is-my-child-ready-for-hifz", "memorization-techniques-for-beginners"],
  ["most-common-words-in-the-quran", "arabic-for-quran-readers", "quranic-arabic-roadmap-first-year", "learn-quranic-arabic-online-beginners-guide", "how-many-surahs-in-the-quran"],
  ["how-long-does-it-take-to-read-the-quran", "how-many-juz-in-the-quran", "ramadan-quran-plan-for-families", "online-quran-reading-improvement-classes-for-adults-and-children", "how-many-surahs-in-the-quran"],
  ["quran-classes-near-me", "online-quran-classes-or-mosque-classes", "online-quran-teacher-qualifications-child-safety-checks", "choose-online-quran-classes-kids", "private-quran-tutor-or-online-quran-academy-for-adult-learners"],
  ["ijazah-and-hafs-an-asim", "hafiz-meaning", "native-arabic-speaking-quran-teacher", "online-quran-teacher-qualifications-child-safety-checks"],
];
const inOneSeries = (a, b) => SERIES.some((row) => row.includes(a) && row.includes(b));

function relatedScore(post, candidate) {
  const country = countryOf(post), other = countryOf(candidate);
  return (inOneSeries(post.slug, candidate.slug) ? 8 : 0)
    + (articleTopics[post.slug] && articleTopics[candidate.slug] === articleTopics[post.slug] ? 5 : 0)
    + (candidate.category && candidate.category === post.category ? 3 : 0)
    + (candidate.tags || []).filter(tag => post.tags?.includes(tag)).length
    + (country && other ? (country === other ? 4 : -4) : 0);
}

// Related links are planned for all posts together so every article receives some: posts are
// visited in slug order and each picks the most relevant candidates, minus 2 points for every
// link a candidate already has (19 Nov 2026: plain top-3 by relevance left 4 articles with none).
// Deterministic for the same post list, so a page's links do not change between renders.
const SAME_PICTURE = 4;
export function relatedArticles(post, posts, limit = 3) {
  const all = posts.some(p => p.slug === post.slug) ? posts : [...posts, post];
  const inbound = new Map(all.map(p => [p.slug, 0]));
  let mine = [];
  for (const source of [...all].sort((a, b) => a.slug.localeCompare(b.slug))) {
    const rest = all.filter(c => c.slug !== source.slug)
      .map((c, i) => ({ c, i, key: relatedScore(source, c) - 2 * inbound.get(c.slug) }))
      .sort((a, b) => b.key - a.key || a.i - b.i);
    const picks = [];
    while (picks.length < limit && rest.length) {
      // The cards stand side by side, so the same picture should not come twice (26 Dec 2026).
      const value = ({ c, key }) => key - (picks.some(p => p.cover_url && p.cover_url === c.cover_url) ? SAME_PICTURE : 0);
      const best = rest.reduce((a, b) => (value(b) > value(a) ? b : a));
      picks.push(rest.splice(rest.indexOf(best), 1)[0].c);
    }
    picks.forEach(c => inbound.set(c.slug, inbound.get(c.slug) + 1));
    if (source.slug === post.slug) mine = picks;
  }
  return mine;
}

// Topic groups (owner, 27 Dec 2026: publish the 26 Jan drafts now). A guide or course page lists every published
// article whose topic points to it; each of those articles already links back to it through articleResources.
// Links already shown on the page are left out, so nothing is listed twice.
export function topicArticles(path, posts, shown = []) {
  const skip = new Set(shown);
  return (posts || [])
    .filter((post) => topics[articleTopics[post.slug]]?.guide[1] === path && !skip.has(`/blog/${post.slug}`))
    .map((post) => ({ label: post.title, href: `/blog/${post.slug}` }))
    .sort((a, b) => a.label.localeCompare(b.label));
}

// The country of an article, for the five country pages: its tag (USA, UK, Canada, Australia, UAE).
export const HUB_TAGS = { "united-states": "USA", "united-kingdom": "UK", canada: "Canada", australia: "Australia", "united-arab-emirates": "UAE" };
export const hubForPost = (post) => Object.keys(HUB_TAGS).find((slug) => (post?.tags || []).includes(HUB_TAGS[slug])) ?? null;

export function countryArticles(countrySlug, posts, shown = []) {
  const skip = new Set(shown);
  return (posts || [])
    .filter((post) => hubForPost(post) === countrySlug && !skip.has(`/blog/${post.slug}`))
    .map((post) => ({ label: post.title, href: `/blog/${post.slug}` }))
    .sort((a, b) => a.label.localeCompare(b.label));
}
