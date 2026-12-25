// UK hub copy (execution register E-11, 3 Nov 2026). Search Console (28 days to 2 Nov) shows
// UK searches for "learn quran online uk", "online quran classes for adults uk" and
// "how much do online quran classes cost in the uk?" landing on this hub. The wording below
// answers those questions in plain language. It names no price, office, teacher credential
// or response time: the visible fee figure comes from the live plans/FX logic in the page.
export const UK_HUB = {
  pathsHeading: "Learn Quran online in the UK: children and adult beginners",
  adultHeading: "Online Quran classes for adults in the UK",
  feeQuestion: "How much do online Quran classes cost in the UK?",
};

export function ukHubFaqs() {
  return [
    {
      question: "Can adults learn Quran online in the UK as complete beginners?",
      answer: "Yes. You start with the Arabic letters and Noorani Qaida, and go on to Quran reading with Tajweed when you are ready. Lessons are live and one-to-one, so only your teacher hears your first attempts, and you choose a weekly hour in UK time that fits around work and family.",
    },
  ];
}
