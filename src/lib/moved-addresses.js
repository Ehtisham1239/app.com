// Addresses that Google still showed in December 2026 although each of them only redirects now. Google had not looked at
// most of them since October, so it did not know. src/app/sitemap-moved.xml lists them with the day of the change, which
// makes it look again sooner. The file is submitted in Search Console by hand, is not named in robots.txt, and can go
// after March 2027 (docs/operations/site-address.md).
import { AUSTRALIA_REGIONS } from "./australia-regions.js";
import { RETIRED_LOCATION_PATHS } from "./locations.js";
import { US_STATES } from "./us-states.js";

// Names of the old WordPress site, from the "Indexed pages" list of 29 Dec 2026.
const OLD_NAMES = ["/arabic-language", "/hifz-quran", "/online-quran-academy", "/online-quran-classes-bradford", "/online-quran-classes-leicester", "/online-quran-classes-london", "/quran-nazara", "/quran-translation", "/terms-conditions"];

// School subjects: each had a page with two sentences and is now one line on /academic-subjects.
const SUBJECTS = ["accounting", "biology", "business-studies", "chemistry", "computer-science", "economics", "english", "environmental-science", "general-science", "geography", "history", "information-technology", "mathematics", "physics", "social-studies", "statistics", "urdu"];

/** [address, the day it stopped being a page] */
export const MOVED_ADDRESSES = [
  ...RETIRED_LOCATION_PATHS.map((path) => [`/locations/${path}`, "2026-12-29"]),
  ...AUSTRALIA_REGIONS.filter((region) => region.citySlug).map((region) => [`/locations/australia/states/${region.slug}`, "2026-12-29"]),
  ...SUBJECTS.map((subject) => [`/courses/${subject}-tuition`, "2026-12-29"]),
  ["/usa-quran-classes/states", "2026-12-29"],
  ["/login", "2026-12-29"],
  ...US_STATES.map((state) => [`/${state.slug}-quran-classes`, "2026-12-04"]),
  ...OLD_NAMES.map((path) => [path, "2026-11-18"]),
];
