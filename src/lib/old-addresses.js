// The site has one address: https://www.onlinequrancollege.com. The old WordPress site answered on the bare domain
// and ended every address in a slash, so that is how other websites, old messages and Google still write our links.
// next.config.mjs redirects the old names on www. src/proxy.js uses the same list to send the bare domain straight
// to the final page: until 29 Dec 2026 such a link took two or three stops.
export const BARE_HOST = "onlinequrancollege.com";
export const WWW_ORIGIN = "https://www.onlinequrancollege.com";

// The page builder of the old site added this to page addresses (?jkit-ajax-request=…). Today the page itself answers.
export const OLD_PLUGIN_QUERY = "jkit-ajax-request";

export const OLD_COURSE_NAMES = ["noorani-qaida", "quran-nazara", "hifz-quran", "arabic-language", "quran-translation", "hadith-translation"];
export const OLD_UK_CITIES = ["london", "birmingham", "manchester", "leeds", "bradford", "leicester"];

/** Old address → the page that replaced it. Never point one at another old address: each has to be the last stop. */
export const OLD_ADDRESSES = {
  "/online-quran-classes-usa": "/locations/united-states",
  // The list of US states is part of the US page (owner, 29 Dec 2026).
  "/usa-quran-classes/states": "/locations/united-states#us-states",
  "/online-quran-classes-australia": "/locations/australia",
  "/online-quran-classes-uk": "/locations/united-kingdom",
  // Old WordPress city URLs still rank in Search Console. Send each to its own city page.
  ...Object.fromEntries(OLD_UK_CITIES.map((city) => [`/online-quran-classes-${city}`, `/locations/united-kingdom/${city}`])),
  // The old Perth page: its canonical was already the Perth city page (18 Nov 2026, owner).
  "/online-quran-classes-in-perth-australia": "/locations/australia/perth",
  "/book-now": "/free-trial",
  "/op/book-now-online-quran-free-classes": "/free-trial",
  ...Object.fromEntries(OLD_COURSE_NAMES.flatMap((course) => [[`/${course}`, `/courses/${course}`], [`/${course}.html`, `/courses/${course}`]])),
  // Names ending in .html: Google still had /hifz-quran.html in its lists in December 2026.
  ...Object.fromEntries(["about", "contact", "pricing", "careers"].map((page) => [`/${page}.html`, `/${page}`])),
  "/index.html": "/",
  "/noorani-qaida-course": "/courses/noorani-qaida",
  "/hadith-translation-course": "/courses/hadith-translation",
  "/hifz-ul-quran-course": "/courses/hifz-quran",
  // Old landing pages that Googlebot asked for on 11 Dec 2026.
  "/hifz-quran-classes": "/courses/hifz-quran",
  "/optin-nazra-classes": "/courses/quran-nazara",
  // The old quizzes answered 410 until the site had tests of its own (29 Dec 2026).
  "/tajweed-quiz": "/blog/noon-sakinah-and-tanween-rules#test-yourself",
  "/noorani-qaida-quiz": "/blog/noorani-qaida-or-quran-reading#check-your-level",
  ...Object.fromEntries(["quiz", "quiz-2", "quran-quiz", "islamic-quiz"].map((quiz) => [`/${quiz}`, "/quran-study"])),
  // The old site let people sign in. Staff use /admin; nobody else has an account (owner, 29 Dec 2026).
  ...Object.fromEntries(["login", "login.html", "sign-in", "lp-profile"].map((name) => [`/${name}`, "/contact"])),
  // Old WordPress pages still in the search index (2 Nov 2026 site: check) that now 404.
  // Only exact-intent targets: /ramzan-course has no current equivalent and stays a 404.
  "/quran-nazara-course": "/courses/quran-nazara",
  "/services": "/courses",
  "/our-blogs": "/blog",
  // Old WordPress feed URLs that crawlers still request (17 Nov 2026 live check found them 404).
  "/feed": "/blog/feed.xml",
  "/blog/feed": "/blog/feed.xml",
  "/comments/feed": "/blog/feed.xml",
  "/index.php": "/",
  "/faqs": "/faq",
  "/terms-conditions": "/terms-and-conditions",
  // Duplicate CMS pages retired (18 Nov 2026, owner): an empty page and a noindex copy of /trial-video.
  "/online-quran-academy": "/",
  "/free-trial-video-guide": "/trial-video",
  // Recovered original articles reviewed in the 31 October migration proposal.
  "/how-to-learn-quran-by-heart-2": "/blog/memorization-techniques-for-beginners",
  "/start-teaching-the-quran-to-your-children": "/blog/help-your-kids-learn-quran-online",
  "/teaching-the-quran-to-your-children-2": "/blog/help-your-kids-learn-quran-online",
};

/** Where a path asked for on the bare domain lives: on www, without the slash at the end, under its present name. */
export function wwwAddress(pathname, search = "") {
  const path = pathname.length > 1 && pathname.endsWith("/") ? pathname.slice(0, -1) : pathname;
  // Our own targets may name a section (#…). A path typed by a visitor only ever fills the path: read as an address of
  // its own, //another.site would leave ours.
  const url = new URL(Object.hasOwn(OLD_ADDRESSES, path) ? OLD_ADDRESSES[path] : "/", WWW_ORIGIN);
  if (!Object.hasOwn(OLD_ADDRESSES, path)) url.pathname = path;
  url.search = search;
  if (url.searchParams.has(OLD_PLUGIN_QUERY)) url.searchParams.delete(OLD_PLUGIN_QUERY);
  return url;
}
