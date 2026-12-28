// Landing content for the five indexed country hubs. The USA copy lives in us-hub.js; the
// others share one pattern with country-specific time zones, currency and further reading.
// Same rules as the USA copy: no office, branch, licence, guarantee, response time or price
// in the text. Fee figures come from the live plans (feeAnswer) in the page.
import { US_HUB, usHubFaqs } from "./us-hub.js";
import { UK_HUB } from "./uk-hub.js";
import { MARKET_ARTICLES } from "./market-guides.js";

const SHARED_READING = [
  { label: "Tajweed rules for beginners, with examples", href: "/blog/tajweed-rules-for-beginners" },
  { label: "Online Tafseer classes: what you learn", href: "/blog/online-tafseer-classes-what-you-learn" },
  { label: "How long does it take to learn Noorani Qaida?", href: "/blog/how-long-to-learn-noorani-qaida" },
  { label: "Quran classes near me: how to find one", href: "/blog/quran-classes-near-me" },
];

const PATHS = (place) => [
  { title: "Quran classes for kids", text: "Children start with Noorani Qaida, or go straight to reading if they know the letters. A parent sets up the lesson and can sit beside them.", href: "/learn/quran-for-kids", link: "Online Quran classes for kids" },
  { title: `Online Quran classes for adults in ${place}`, text: "Start with the alphabet, or pick it up again after years away. You choose the hours, around work and family.", href: "/learn/quran-for-adults", link: "Guide to Quran classes for adults" },
  { title: "Quran classes for new Muslims", text: "Learn the letters from the beginning, study the meaning in a language you understand and ask whatever you like.", href: "/learn/quran-for-reverts", link: "Guide for reverts" },
  { title: "Learning with a female teacher", text: "Sisters, girls and young children can ask for a female teacher on the trial form.", href: "/learn/female-quran-teacher", link: "Female teacher guide" },
];

const STEPS = (zone) => [
  { title: "Send the trial form", text: `Tell us the learner’s age, what they can read now and the days and hours that suit you in ${zone}.` },
  { title: "Meet the teacher online", text: "A coordinator checks who is available for your course, including a female teacher if you asked for one, and agrees the time with you. Lessons are live and one-to-one, so the teacher hears every letter." },
  { title: "Choose a monthly plan", text: "After the 3-day free trial, pick the number of lessons a week that fits around school and work. Only the Weekend plan is excluded from the trial." },
];

const FAQS = (place, languages) => () => [
  { question: `Are lessons taught in ${languages}?`, answer: `Teachers explain in English, and some also teach in Arabic or Urdu. Say which language the learner follows best, and the coordinator tells you who teaches in it before lessons begin.` },
  { question: `Can new Muslims in ${place} start from the beginning?`, answer: "Yes. Reverts usually start with Noorani Qaida, which teaches the Arabic letters and their sounds, and can add Quran translation lessons for the meaning. Ask as many questions as you like: it is only you and the teacher." },
  { question: `Do you offer online Tafseer classes in ${place}?`, answer: "Yes. In the Quran translation and Tafseer course you go through the meaning and background of the verses with a teacher, using translations such as The Clear Quran and the Tafseer of Ibn Kathir. Tell us which surahs you would like to begin with." },
];

// Kids and Hifz answers for the main markets (3 Nov 2026). Competitor country pages in AU and the
// USA lead with children's classes and memorisation; these say only what OQC offers today.
export const KIDS_HIFZ_FAQS = (place) => [
  { question: `Are online Quran classes suitable for kids in ${place}?`, answer: "Yes. Children usually start with Noorani Qaida, from about 4½ to 5 years old. Lessons are one-to-one and last 30 minutes. A parent books the class, can sit beside the child and can ask for a female teacher." },
  { question: `Do you offer online Hifz classes in ${place}?`, answer: "Yes. The Hifz course puts new verses and daily revision of the old ones into one plan, made around school. How fast it goes depends on how well the learner already reads, so the teacher listens first." },
];

function hub(slug, { place, currency, zone, languages = "English" }) {
  const article = MARKET_ARTICLES[slug];
  return {
    place,
    currency,
    feeQuestion: `How much do online Quran classes cost in ${place}?`,
    stepsHeading: `How online Quran classes work in ${place}`,
    steps: STEPS(zone),
    pathsHeading: `Learn Quran online in ${place}: kids, adults and new Muslims`,
    paths: PATHS(place),
    reading: [...(article ? [{ label: article.label, href: article.path }] : []), ...SHARED_READING],
    faqs: FAQS(place, languages),
  };
}

export const COUNTRY_HUBS = {
  "united-states": { ...US_HUB, place: "the USA", currency: "USD", faqs: () => [...KIDS_HIFZ_FAQS("the USA"), ...usHubFaqs()] },
  // The UK hub already has its own learning-paths section and FAQs (uk-hub.js).
  "united-kingdom": { ...hub("united-kingdom", { place: "the UK", currency: "GBP", zone: "UK time" }), feeQuestion: UK_HUB.feeQuestion, paths: null, faqs: null },
  canada: hub("canada", { place: "Canada", currency: "USD", zone: "your Canadian local time (Toronto, Ottawa, Montreal, Vancouver, Calgary, Winnipeg, Regina, Halifax or St. John’s)" }),
  // Owner, 27 Dec 2026: zones by name and the Ramadan 2027 page on the Australia hub.
  australia: (() => { const h = hub("australia", { place: "Australia", currency: "AUD", zone: "your Australian time zone (AEST, ACST or AWST: Sydney, Melbourne, Brisbane, Adelaide or Perth time, with daylight saving where it applies)" }); return { ...h, reading: [h.reading[0], { label: "Ramadan 2027 in Australia: iftar times and Quran lessons", href: "/ramadan-2027/australia" }, ...h.reading.slice(1)], faqs: () => [...KIDS_HIFZ_FAQS("Australia"), ...h.faqs()] }; })(),
  "united-arab-emirates": hub("united-arab-emirates", { place: "the UAE", currency: "AED", zone: "Gulf Standard Time", languages: "English, Arabic or Urdu" }),
};
