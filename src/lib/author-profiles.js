// What the college has told us about a named writer. Only facts the owner supplied go here (see
// /editorial-standards); anything else waits until it is supplied.
export const AUTHOR_PROFILES = {
  // CEO, in chat on 26 Dec 2026: "Qari Muhammad Bilal CEO han".
  "qari-bilal": { fullName: "Qari Muhammad Bilal", jobTitle: "CEO of Online Quran College" },
};

export function authorProfile(slug) {
  return Object.hasOwn(AUTHOR_PROFILES, slug) ? AUTHOR_PROFILES[slug] : null;
}
