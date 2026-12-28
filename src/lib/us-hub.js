// USA landing content for /locations/united-states (3 Nov 2026). Search Console (28 days to
// 3 Nov) shows US searches for "quran classes" (~35), "quran classes near me" (~31),
// "tajweed classes near me" (~25), "quran reading classes" (~33), "adult quran classes" (~19)
// and Tafseer courses (70-100) landing on the site. The copy answers those searches in plain
// words. It names no office, branch, licence, guarantee or response time; the fee figure is
// built from the live plans (feeAnswer) so it always matches /pricing.
export const US_HUB = {
  feeQuestion: "How much do online Quran classes cost in the USA?",
  stepsHeading: "How online Quran classes work in the USA",
  steps: [
    { title: "Send the trial form", text: "Tell us the learner’s age, what they can read now and the days and hours that suit you, with your time zone: Eastern, Central, Mountain or Pacific." },
    { title: "Meet the teacher online", text: "A coordinator checks who is available for your course, including a female teacher if you asked for one, and agrees the time with you. Lessons are live and one-to-one, so the teacher hears every letter." },
    { title: "Choose a monthly plan", text: "Package 1, Package 2, Package 3, Package 4 and Leisure all start with the 3-day free trial; only the Weekend plan is excluded. Afterwards, keep the number of lessons a week that fits around school and work." },
  ],
  pathsHeading: "Learn Quran online in the USA: kids, adults and new Muslims",
  paths: [
    { title: "Quran classes for kids", text: "Children start with Noorani Qaida, or go straight to reading if they know the letters. A parent sets up the lesson and can sit beside them.", href: "/learn/quran-for-kids", link: "Online Quran classes for kids" },
    { title: "Online Quran classes for adults", text: "Start with the alphabet, or pick it up again after years away. You choose the hours, around work and family.", href: "/learn/quran-for-adults", link: "Guide to Quran classes for adults" },
    { title: "Quran classes for new Muslims", text: "Learn the letters from the beginning, study the meaning in English and ask whatever you like. It is only you and the teacher.", href: "/learn/quran-for-reverts", link: "Guide for reverts" },
    { title: "Learning with a female teacher", text: "Sisters, girls and young children can ask for a female teacher on the trial form.", href: "/learn/female-quran-teacher", link: "Female teacher guide" },
  ],
  reading: [
    { label: "Online Quran lessons in the USA: choosing a time in your zone", href: "/blog/online-quran-lessons-usa-time-zones" },
    { label: "Ramadan 2027 in the USA: iftar times and Quran lessons", href: "/ramadan-2027/united-states" },
    { label: "Compare monthly Quran class fees in the USA", href: "/blog/online-quran-class-fees-usa-comparison" },
    { label: "Choosing an online Quran teacher in the USA", href: "/blog/choose-online-quran-teacher-usa" },
    { label: "Tajweed rules for beginners, with examples", href: "/blog/tajweed-rules-for-beginners" },
    { label: "Online Tafseer classes: what you learn", href: "/blog/online-tafseer-classes-what-you-learn" },
    { label: "How long does it take to learn Noorani Qaida?", href: "/blog/how-long-to-learn-noorani-qaida" },
    { label: "Quran classes near me: how to find one", href: "/blog/quran-classes-near-me" },
  ],
};

export function usHubFaqs() {
  return [
    { question: "Do you offer online Quran classes for adults in the USA?", answer: "Yes. Some adults start with the Arabic letters in Noorani Qaida, and others already read and want a teacher to correct their Tajweed. Lessons are live and one-to-one, at an hour in your own US time zone that fits around work and family." },
    { question: "Are lessons taught in English?", answer: "Yes. Teachers explain in English, and some also teach in Arabic or Urdu. Say which language the learner follows best, and the coordinator tells you who teaches in it before lessons begin." },
    { question: "Can new Muslims in the USA start from the beginning?", answer: "Yes. Reverts usually start with Noorani Qaida, which teaches the Arabic letters and their sounds, and can add Quran translation lessons for the meaning in English. Ask as many questions as you like in your one-to-one lessons." },
    { question: "Do you offer online Tafseer classes in the USA?", answer: "Yes. In the Quran translation and Tafseer course you go through the meaning and background of the verses in English, using translations such as The Clear Quran and the Tafseer of Ibn Kathir. Tell us which surahs you would like to begin with." },
  ];
}
