// The review form asks "What did you like most?" and offers these as one-tap words. A review can be nothing but taps ("Our teacher, progress"),
// or taps followed by the family's own sentences.
export const REVIEW_TOPICS = ["Our teacher", "Progress", "Class timings", "Communication", "Tajweed", "Hifz"];

const TOPIC = new RegExp(`^\\s*(${REVIEW_TOPICS.join("|")})\\s*(?:[,.;]\\s*|$)`, "i");

/** Splits the tapped words from the sentences, so a list of topics is never shown as something a parent said. */
export function splitReview(quote = "") {
  const topics = [];
  let words = String(quote ?? "");
  for (let match = words.match(TOPIC); match; match = words.match(TOPIC)) {
    topics.push(REVIEW_TOPICS.find((topic) => topic.toLowerCase() === match[1].toLowerCase()));
    words = words.slice(match[0].length);
  }
  return { topics: [...new Set(topics)], words: words.trim() };
}

/** A long review opens with its first sentences; the rest waits behind "Read the rest". */
export function reviewOpening(words, limit = 280) {
  if (words.length <= limit * 1.4) return [words, ""];
  const end = Math.max(...[". ", "! ", "? ", ".\n", "!\n", "?\n"].map((stop) => words.lastIndexOf(stop, limit)));
  return end < limit / 3 ? [words, ""] : [words.slice(0, end + 1), words.slice(end + 1).trim()];
}

/** The reviews that say something in whole sentences first; a line of a few words after them. The CMS order decides the rest. */
export function fullReviews(reviews, count = 3) {
  const says = (review) => { const { words } = splitReview(review.quote); return words.length >= 60 ? 2 : words ? 1 : 0; };
  return (reviews ?? []).map((review, order) => ({ review, order, rank: says(review) }))
    .sort((a, b) => b.rank - a.rank || a.order - b.order).slice(0, count).map(({ review }) => review);
}
