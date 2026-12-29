import { getUsState, usStatePlace } from "./us-states.js";
export const LOCATIONS = [
  {
    "name": "United States",
    "slug": "united-states",
    "currency": "USD",
    "timezone": "America/New_York",
    "cities": [
      {
        "name": "New York",
        "slug": "new-york"
      },
      {
        "name": "Los Angeles",
        "slug": "los-angeles",
        "timezone": "America/Los_Angeles"
      },
      {
        "name": "Chicago",
        "slug": "chicago",
        "timezone": "America/Chicago"
      },
      {
        "name": "Houston",
        "slug": "houston",
        "timezone": "America/Chicago"
      },
      {
        "name": "Dallas",
        "slug": "dallas",
        "timezone": "America/Chicago"
      }
    ]
  },
  {
    "name": "United Kingdom",
    "slug": "united-kingdom",
    "currency": "GBP",
    "timezone": "Europe/London",
    "cities": [
      {
        "name": "London",
        "slug": "london"
      },
      {
        "name": "Birmingham",
        "slug": "birmingham"
      },
      {
        "name": "Manchester",
        "slug": "manchester"
      },
      {
        "name": "Leeds",
        "slug": "leeds"
      },
      {
        "name": "Glasgow",
        "slug": "glasgow"
      },
      {
        "name": "Bradford",
        "slug": "bradford"
      },
      {
        "name": "Leicester",
        "slug": "leicester"
      },
      {
        "name": "Wolverhampton",
        "slug": "wolverhampton"
      }
    ]
  },
  {
    "name": "Australia",
    "slug": "australia",
    "currency": "AUD",
    "timezone": "Australia/Sydney",
    "cities": [
      {
        "name": "Sydney",
        "slug": "sydney"
      },
      {
        "name": "Melbourne",
        "slug": "melbourne",
        "timezone": "Australia/Melbourne"
      },
      {
        "name": "Brisbane",
        "slug": "brisbane",
        "timezone": "Australia/Brisbane"
      },
      {
        "name": "Perth",
        "slug": "perth",
        "timezone": "Australia/Perth"
      },
      {
        "name": "Adelaide",
        "slug": "adelaide",
        "timezone": "Australia/Adelaide"
      }
    ]
  },
  {
    "name": "Canada",
    "slug": "canada",
    "currency": "USD",
    "timezone": "America/Toronto",
    "cities": [
      {
        "name": "Toronto",
        "slug": "toronto"
      },
      {
        "name": "Vancouver",
        "slug": "vancouver",
        "timezone": "America/Vancouver"
      },
      {
        "name": "Montreal",
        "slug": "montreal",
        "timezone": "America/Toronto"
      },
      {
        "name": "Calgary",
        "slug": "calgary",
        "timezone": "America/Edmonton"
      },
      {
        "name": "Ottawa",
        "slug": "ottawa",
        "timezone": "America/Toronto"
      }
    ]
  },
  {
    "name": "France",
    "slug": "france",
    "currency": "USD",
    "timezone": "Europe/Paris",
    "cities": [
      {
        "name": "Paris",
        "slug": "paris"
      },
      {
        "name": "Lyon",
        "slug": "lyon"
      },
      {
        "name": "Marseille",
        "slug": "marseille"
      },
      {
        "name": "Toulouse",
        "slug": "toulouse"
      }
    ]
  },
  {
    "name": "Germany",
    "slug": "germany",
    "currency": "USD",
    "timezone": "Europe/Berlin",
    "cities": [
      {
        "name": "Berlin",
        "slug": "berlin"
      },
      {
        "name": "Hamburg",
        "slug": "hamburg"
      },
      {
        "name": "Munich",
        "slug": "munich"
      },
      {
        "name": "Frankfurt",
        "slug": "frankfurt"
      }
    ]
  },
  {
    "name": "Ireland",
    "slug": "ireland",
    "currency": "USD",
    "timezone": "Europe/Dublin",
    "cities": [
      {
        "name": "Dublin",
        "slug": "dublin"
      },
      {
        "name": "Cork",
        "slug": "cork"
      }
    ]
  },
  {
    "name": "Netherlands",
    "slug": "netherlands",
    "currency": "USD",
    "timezone": "Europe/Amsterdam",
    "cities": [
      {
        "name": "Amsterdam",
        "slug": "amsterdam"
      },
      {
        "name": "Rotterdam",
        "slug": "rotterdam"
      }
    ]
  },
  {
    "name": "Belgium",
    "slug": "belgium",
    "currency": "USD",
    "timezone": "Europe/Brussels",
    "cities": [
      {
        "name": "Brussels",
        "slug": "brussels"
      },
      {
        "name": "Antwerp",
        "slug": "antwerp"
      }
    ]
  },
  {
    "name": "Spain",
    "slug": "spain",
    "currency": "USD",
    "timezone": "Europe/Madrid",
    "cities": [
      {
        "name": "Madrid",
        "slug": "madrid"
      },
      {
        "name": "Barcelona",
        "slug": "barcelona"
      }
    ]
  },
  {
    "name": "Portugal",
    "slug": "portugal",
    "currency": "USD",
    "timezone": "Europe/Lisbon",
    "cities": [
      {
        "name": "Lisbon",
        "slug": "lisbon"
      },
      {
        "name": "Porto",
        "slug": "porto"
      }
    ]
  },
  {
    "name": "Italy",
    "slug": "italy",
    "currency": "USD",
    "timezone": "Europe/Rome",
    "cities": [
      {
        "name": "Rome",
        "slug": "rome"
      },
      {
        "name": "Milan",
        "slug": "milan"
      }
    ]
  },
  {
    "name": "Austria",
    "slug": "austria",
    "currency": "USD",
    "timezone": "Europe/Vienna",
    "cities": [
      {
        "name": "Vienna",
        "slug": "vienna"
      },
      {
        "name": "Graz",
        "slug": "graz"
      }
    ]
  },
  {
    "name": "Switzerland",
    "slug": "switzerland",
    "currency": "USD",
    "timezone": "Europe/Zurich",
    "cities": [
      {
        "name": "Zurich",
        "slug": "zurich"
      },
      {
        "name": "Geneva",
        "slug": "geneva"
      }
    ]
  },
  {
    "name": "Sweden",
    "slug": "sweden",
    "currency": "USD",
    "timezone": "Europe/Stockholm",
    "cities": [
      {
        "name": "Stockholm",
        "slug": "stockholm"
      },
      {
        "name": "Gothenburg",
        "slug": "gothenburg"
      }
    ]
  },
  {
    "name": "Norway",
    "slug": "norway",
    "currency": "USD",
    "timezone": "Europe/Oslo",
    "cities": [
      {
        "name": "Oslo",
        "slug": "oslo"
      },
      {
        "name": "Bergen",
        "slug": "bergen"
      }
    ]
  },
  {
    "name": "Denmark",
    "slug": "denmark",
    "currency": "USD",
    "timezone": "Europe/Copenhagen",
    "cities": [
      {
        "name": "Copenhagen",
        "slug": "copenhagen"
      },
      {
        "name": "Aarhus",
        "slug": "aarhus"
      }
    ]
  },
  {
    "name": "Finland",
    "slug": "finland",
    "currency": "USD",
    "timezone": "Europe/Helsinki",
    "cities": [
      {
        "name": "Helsinki",
        "slug": "helsinki"
      },
      {
        "name": "Tampere",
        "slug": "tampere"
      }
    ]
  },
  {
    "name": "Iceland",
    "slug": "iceland",
    "currency": "USD",
    "timezone": "Atlantic/Reykjavik",
    "cities": [
      {
        "name": "Reykjavik",
        "slug": "reykjavik"
      },
      {
        "name": "Akureyri",
        "slug": "akureyri"
      }
    ]
  },
  {
    "name": "Poland",
    "slug": "poland",
    "currency": "USD",
    "timezone": "Europe/Warsaw",
    "cities": [
      {
        "name": "Warsaw",
        "slug": "warsaw"
      },
      {
        "name": "Krakow",
        "slug": "krakow"
      }
    ]
  },
  {
    "name": "Czechia",
    "slug": "czechia",
    "currency": "USD",
    "timezone": "Europe/Prague",
    "cities": [
      {
        "name": "Prague",
        "slug": "prague"
      },
      {
        "name": "Brno",
        "slug": "brno"
      }
    ]
  },
  {
    "name": "Slovakia",
    "slug": "slovakia",
    "currency": "USD",
    "timezone": "Europe/Bratislava",
    "cities": [
      {
        "name": "Bratislava",
        "slug": "bratislava"
      },
      {
        "name": "Kosice",
        "slug": "kosice"
      }
    ]
  },
  {
    "name": "Hungary",
    "slug": "hungary",
    "currency": "USD",
    "timezone": "Europe/Budapest",
    "cities": [
      {
        "name": "Budapest",
        "slug": "budapest"
      },
      {
        "name": "Debrecen",
        "slug": "debrecen"
      }
    ]
  },
  {
    "name": "Romania",
    "slug": "romania",
    "currency": "USD",
    "timezone": "Europe/Bucharest",
    "cities": [
      {
        "name": "Bucharest",
        "slug": "bucharest"
      },
      {
        "name": "Cluj-Napoca",
        "slug": "cluj-napoca"
      }
    ]
  },
  {
    "name": "Bulgaria",
    "slug": "bulgaria",
    "currency": "USD",
    "timezone": "Europe/Sofia",
    "cities": [
      {
        "name": "Sofia",
        "slug": "sofia"
      },
      {
        "name": "Plovdiv",
        "slug": "plovdiv"
      }
    ]
  },
  {
    "name": "Greece",
    "slug": "greece",
    "currency": "USD",
    "timezone": "Europe/Athens",
    "cities": [
      {
        "name": "Athens",
        "slug": "athens"
      },
      {
        "name": "Thessaloniki",
        "slug": "thessaloniki"
      }
    ]
  },
  {
    "name": "Croatia",
    "slug": "croatia",
    "currency": "USD",
    "timezone": "Europe/Zagreb",
    "cities": [
      {
        "name": "Zagreb",
        "slug": "zagreb"
      },
      {
        "name": "Split",
        "slug": "split"
      }
    ]
  },
  {
    "name": "Slovenia",
    "slug": "slovenia",
    "currency": "USD",
    "timezone": "Europe/Ljubljana",
    "cities": [
      {
        "name": "Ljubljana",
        "slug": "ljubljana"
      },
      {
        "name": "Maribor",
        "slug": "maribor"
      }
    ]
  },
  {
    "name": "Estonia",
    "slug": "estonia",
    "currency": "USD",
    "timezone": "Europe/Tallinn",
    "cities": [
      {
        "name": "Tallinn",
        "slug": "tallinn"
      },
      {
        "name": "Tartu",
        "slug": "tartu"
      }
    ]
  },
  {
    "name": "Latvia",
    "slug": "latvia",
    "currency": "USD",
    "timezone": "Europe/Riga",
    "cities": [
      {
        "name": "Riga",
        "slug": "riga"
      },
      {
        "name": "Liepaja",
        "slug": "liepaja"
      }
    ]
  },
  {
    "name": "Lithuania",
    "slug": "lithuania",
    "currency": "USD",
    "timezone": "Europe/Vilnius",
    "cities": [
      {
        "name": "Vilnius",
        "slug": "vilnius"
      },
      {
        "name": "Kaunas",
        "slug": "kaunas"
      }
    ]
  },
  {
    "name": "Luxembourg",
    "slug": "luxembourg",
    "currency": "USD",
    "timezone": "Europe/Luxembourg",
    "cities": [
      {
        "name": "Luxembourg City",
        "slug": "luxembourg-city"
      },
      {
        "name": "Esch-sur-Alzette",
        "slug": "esch-sur-alzette"
      }
    ]
  },
  {
    "name": "Malta",
    "slug": "malta",
    "currency": "USD",
    "timezone": "Europe/Malta",
    "cities": [
      {
        "name": "Valletta",
        "slug": "valletta"
      },
      {
        "name": "Sliema",
        "slug": "sliema"
      }
    ]
  },
  {
    "name": "Cyprus",
    "slug": "cyprus",
    "currency": "USD",
    "timezone": "Asia/Nicosia",
    "cities": [
      {
        "name": "Nicosia",
        "slug": "nicosia"
      },
      {
        "name": "Limassol",
        "slug": "limassol"
      }
    ]
  },
  {
    "name": "Albania",
    "slug": "albania",
    "currency": "USD",
    "timezone": "Europe/Tirane",
    "cities": [
      {
        "name": "Tirana",
        "slug": "tirana"
      },
      {
        "name": "Durres",
        "slug": "durres"
      }
    ]
  },
  {
    "name": "Bosnia and Herzegovina",
    "slug": "bosnia-and-herzegovina",
    "currency": "USD",
    "timezone": "Europe/Sarajevo",
    "cities": [
      {
        "name": "Sarajevo",
        "slug": "sarajevo"
      },
      {
        "name": "Mostar",
        "slug": "mostar"
      }
    ]
  },
  {
    "name": "Serbia",
    "slug": "serbia",
    "currency": "USD",
    "timezone": "Europe/Belgrade",
    "cities": [
      {
        "name": "Belgrade",
        "slug": "belgrade"
      },
      {
        "name": "Novi Sad",
        "slug": "novi-sad"
      }
    ]
  },
  {
    "name": "Montenegro",
    "slug": "montenegro",
    "currency": "USD",
    "timezone": "Europe/Podgorica",
    "cities": [
      {
        "name": "Podgorica",
        "slug": "podgorica"
      },
      {
        "name": "Budva",
        "slug": "budva"
      }
    ]
  },
  {
    "name": "North Macedonia",
    "slug": "north-macedonia",
    "currency": "USD",
    "timezone": "Europe/Skopje",
    "cities": [
      {
        "name": "Skopje",
        "slug": "skopje"
      },
      {
        "name": "Tetovo",
        "slug": "tetovo"
      }
    ]
  },
  {
    "name": "Kosovo",
    "slug": "kosovo",
    "currency": "USD",
    "timezone": "Europe/Belgrade",
    "cities": [
      {
        "name": "Pristina",
        "slug": "pristina"
      },
      {
        "name": "Prizren",
        "slug": "prizren"
      }
    ]
  },
  {
    "name": "Moldova",
    "slug": "moldova",
    "currency": "USD",
    "timezone": "Europe/Chisinau",
    "cities": [
      {
        "name": "Chisinau",
        "slug": "chisinau"
      },
      {
        "name": "Balti",
        "slug": "balti"
      }
    ]
  },
  {
    "name": "Ukraine",
    "slug": "ukraine",
    "currency": "USD",
    "timezone": "Europe/Kyiv",
    "cities": [
      {
        "name": "Kyiv",
        "slug": "kyiv"
      },
      {
        "name": "Lviv",
        "slug": "lviv"
      }
    ]
  },
  {
    "name": "Belarus",
    "slug": "belarus",
    "currency": "USD",
    "timezone": "Europe/Minsk",
    "cities": [
      {
        "name": "Minsk",
        "slug": "minsk"
      },
      {
        "name": "Brest",
        "slug": "brest"
      }
    ]
  },
  {
    "name": "Turkey",
    "slug": "turkey",
    "currency": "USD",
    "timezone": "Europe/Istanbul",
    "cities": [
      {
        "name": "Istanbul",
        "slug": "istanbul"
      },
      {
        "name": "Ankara",
        "slug": "ankara"
      }
    ]
  },
  {
    "name": "Russia",
    "slug": "russia",
    "currency": "USD",
    "timezone": "Europe/Moscow",
    "cities": [
      {
        "name": "Moscow",
        "slug": "moscow"
      },
      {
        "name": "Saint Petersburg",
        "slug": "saint-petersburg"
      }
    ]
  },
  {
    "name": "Andorra",
    "slug": "andorra",
    "currency": "USD",
    "timezone": "Europe/Andorra",
    "cities": [
      {
        "name": "Andorra la Vella",
        "slug": "andorra-la-vella"
      },
      {
        "name": "Escaldes-Engordany",
        "slug": "escaldes-engordany"
      }
    ]
  },
  {
    "name": "Liechtenstein",
    "slug": "liechtenstein",
    "currency": "USD",
    "timezone": "Europe/Vaduz",
    "cities": [
      {
        "name": "Vaduz",
        "slug": "vaduz"
      },
      {
        "name": "Schaan",
        "slug": "schaan"
      }
    ]
  },
  {
    "name": "Monaco",
    "slug": "monaco",
    "currency": "USD",
    "timezone": "Europe/Monaco",
    "cities": [
      {
        "name": "Monaco",
        "slug": "monaco"
      }
    ]
  },
  {
    "name": "San Marino",
    "slug": "san-marino",
    "currency": "USD",
    "timezone": "Europe/San_Marino",
    "cities": [
      {
        "name": "San Marino",
        "slug": "san-marino"
      }
    ]
  },
  {
    "name": "Vatican City",
    "slug": "vatican-city",
    "currency": "USD",
    "timezone": "Europe/Vatican",
    "cities": [
      {
        "name": "Vatican City",
        "slug": "vatican-city"
      }
    ]
  },
  {
    "name": "United Arab Emirates",
    "slug": "united-arab-emirates",
    "currency": "AED",
    "timezone": "Asia/Dubai",
    "cities": [
      { "name": "Dubai", "slug": "dubai" },
      { "name": "Abu Dhabi", "slug": "abu-dhabi" },
      { "name": "Sharjah", "slug": "sharjah" },
      { "name": "Ajman", "slug": "ajman" },
      { "name": "Ras Al Khaimah", "slug": "ras-al-khaimah" },
      { "name": "Fujairah", "slug": "fujairah" },
      { "name": "Umm Al Quwain", "slug": "umm-al-quwain" }
    ]
  }
];

export const getLocation = (slug) => LOCATIONS.find((country) => country.slug === slug);
export const locationPath = (country, city) => `/locations/${country.slug}${city ? `/${city.slug}` : ""}`;
export const locationCmsSlug = (country, city) => `locations-${country.slug}${city ? `-${city.slug}` : ""}`;

export function locationFromCmsSlug(slug) {
  const state = getUsState(/^locations-united-states-(.+)$/.exec(slug || "")?.[1]);
  if (state) return { country: getLocation("united-states"), city: usStatePlace(state) };
  for (const country of LOCATIONS) {
    if (slug === locationCmsSlug(country)) return { country, city: null };
    const city = country.cities.find((c) => slug === locationCmsSlug(country, c));
    if (city) return { country, city };
  }
  return null;
}

// Country defaults are fallbacks; named cities can have a different IANA zone.
export const locationTimeZone = (country, city) => city?.timezone || country.timezone;
export const locationLocale = (country) => ({ "united-states": "en_US", "united-kingdom": "en_GB", canada: "en_CA", australia: "en_AU", "united-arab-emirates": "en_AE" }[country.slug] || "en_GB");
// "in the United Kingdom", "in the Netherlands", but "in Canada".
export const countryInName = (country) => `${/^(United |Netherlands$|Czech Republic$)/.test(country.name) ? "the " : ""}${country.name}`;
// The 22 Oct 2026 location seed saved "Online Quran classes in United Kingdom"
// (no article) as the CMS title. Only that exact generated text is corrected;
// a title staff have rewritten is shown as saved.
export function locationHeading(country, city, cmsTitle) {
  const place = city ? `${city.name}, ${country.name}` : countryInName(country);
  const generated = `Online Quran classes in ${city ? place : country.name}`;
  return !cmsTitle || cmsTitle === generated ? `Online Quran classes in ${place}` : cmsTitle;
}
export function locationSearchTitle(country, city) {
  // Search Console (18 Nov 2026): location pages rank for "arabic classes near me" and city queries
  // but earn few clicks, so the title names both services the page offers.
  return `${city ? "Quran & Arabic Classes" : "Online Quran & Arabic Classes"} in ${city?.name || countryInName(country)} | OQC`;
}
export function locationBreadcrumbs(country, city) {
  return [{ name: "Countries & cities", path: "/locations" },
    { name: country.name, path: locationPath(country) },
    ...(city ? [{ name: city.name, path: locationPath(country, city) }] : [])];
}

export function locationSearchIntro(country, city) {
  return `Online Quran and Arabic classes in ${city?.name || countryInName(country)} for kids and adults, live and one-to-one: Noorani Qaida, Tajweed, Hifz and Quranic Arabic, ${city ? `on ${city.name} time` : "at an hour on your own clock"}.`;
}

// Pathway decision (26–28 Oct 2026): only the country hubs for approved markets
// are indexed by default. City pages and other countries stay noindex,follow
// unless the CMS row explicitly says otherwise (after local proof is added).
// Last substantive change to the shared location-page template (guides, FAQs, intros,
// schema). Update when that code changes so sitemap lastmod reflects the visible page.
export const LOCATION_TEMPLATE_UPDATED = "2026-12-25";
export const locationLastModified = (page, guideUpdatedAt) => [page?.updated_at, LOCATION_TEMPLATE_UPDATED, guideUpdatedAt].filter(Boolean).map((d) => new Date(d)).filter((d) => !Number.isNaN(d.getTime())).sort((a, b) => b - a)[0].toISOString();
export const INDEXED_MARKETS = ["united-kingdom", "united-states", "australia", "canada", "united-arab-emirates"];
// hreflang for the five country hubs: same service, one English page per market, so
// Google can show the UK hub in the UK, the Australia hub in Australia, and so on.
// x-default is the country directory. Only hubs carry these tags, and every hub lists
// all five (the tags must be reciprocal).
export const MARKET_HREFLANG = { "united-kingdom": "en-GB", "united-states": "en-US", canada: "en-CA", australia: "en-AU", "united-arab-emirates": "en-AE" };
export function marketHreflang(siteUrl) {
  const languages = Object.fromEntries(INDEXED_MARKETS.map((slug) => [MARKET_HREFLANG[slug], `${siteUrl}/locations/${slug}`]));
  return { ...languages, "x-default": `${siteUrl}/locations` };
}
export const defaultLocationNoindex = (country, city) => Boolean(city) || !INDEXED_MARKETS.includes(country.slug);
// Places without a page of their own (owner, 29 Dec 2026: remove the pages that hold the site back). Nobody found these
// through search or registered from them, and their text was the shared template. next.config.mjs sends an old link to
// the country page, or to Europe on /locations when the whole country is on this list. The places stay in LOCATIONS, so
// a family there can still choose its country on the forms. To bring a page back: take it off this list and publish its
// CMS row (locations-{country}[-{city}]) again.
export const RETIRED_COUNTRIES = ["albania", "andorra", "belarus", "bosnia-and-herzegovina", "bulgaria", "croatia", "cyprus", "estonia", "greece", "hungary", "iceland", "kosovo", "latvia", "liechtenstein", "lithuania", "luxembourg", "moldova", "monaco", "montenegro", "north-macedonia", "portugal", "romania", "san-marino", "serbia", "slovakia", "slovenia", "vatican-city"];
export const RETIRED_CITIES = ["austria/graz", "czechia/brno", "czechia/prague", "denmark/copenhagen", "finland/tampere", "france/lyon", "france/marseille", "france/paris", "france/toulouse", "germany/berlin", "germany/hamburg", "italy/milan", "italy/rome", "malta/valletta", "netherlands/amsterdam", "norway/bergen", "norway/oslo", "poland/krakow", "poland/warsaw", "russia/saint-petersburg", "spain/madrid", "sweden/gothenburg", "turkey/ankara", "ukraine/kyiv", "ukraine/lviv"];
const isRetired = (path) => RETIRED_COUNTRIES.includes(path.split("/")[0]) || RETIRED_CITIES.includes(path);
const LOCATION_PATHS = LOCATIONS.flatMap((country) => [
  ...(INDEXED_MARKETS.includes(country.slug) ? [] : [country.slug]),
  ...country.cities.map((city) => `${country.slug}/${city.slug}`),
]).sort();
export const RETIRED_LOCATION_PATHS = LOCATION_PATHS.filter(isRetired);
// Every other country and city has a live page at its own address. Being live and being open to search are separate: the
// five target-market hubs are indexable by default, any other page only after the CMS says seo_noindex=false, which needs
// text that is true for that place alone. The rest stays noindex and out of the sitemap. Every page says that classes
// are online and claims no local branch.
export const RESTORED_LOCATION_PATHS = LOCATION_PATHS.filter((path) => !isRetired(path));
const RESTORED_SET = new Set(RESTORED_LOCATION_PATHS);
export const isRestoredLocation = (country, city) => RESTORED_SET.has(`${country.slug}${city ? `/${city.slug}` : ""}`);
export const isLiveLocation = (country, city) => (!city && INDEXED_MARKETS.includes(country.slug)) || isRestoredLocation(country, city);
/** The page that answers for a retired place. Every retired country is in Europe. */
export const retiredLocationTarget = (country) => (isLiveLocation(country, null) ? locationPath(country) : "/locations#europe-lessons");
export const APPROVED_CITY_PAGES = [];
export const isApprovedCityPage = (country, city) => Boolean(city) && APPROVED_CITY_PAGES.includes(`${country.slug}/${city.slug}`);
export const locationIndexRecord = (page, country, city) => ({
  ...(page || {}),
  // The published CMS decision is authoritative. Without an explicit approval,
  // city and non-hub country pages default to noindex; the five market hubs default
  // to indexable. This same record is used by page metadata and sitemap generation.
  seo_noindex: page?.seo_noindex ?? defaultLocationNoindex(country, city),
});

// Internal links between live location pages so none depends on a single inbound link: the parent country,
// the live cities of the same country, and the next three pages in the sorted restored list (a ring, so
// every restored page receives at least three extra links). Hubs link to their live cities only.
// City pages open to search (`ring: false`, 25 Dec 2026) leave the ring out: it sent New York readers to Vatican City
// and Albania. In Europe they link to the other cities that have their own guide.
const EUROPE_CITY_GUIDES = ["ireland/dublin", "belgium/brussels", "belgium/antwerp", "austria/vienna", "sweden/stockholm", "spain/barcelona"];
export function relatedLocationLinks(country, city, { ring = true } = {}) {
  const self = `${country.slug}${city ? `/${city.slug}` : ""}`;
  const toLink = (path) => {
    const [cs, ci] = path.split("/");
    const c = getLocation(cs), ct = ci ? c?.cities.find((x) => x.slug === ci) : null;
    return c && (!ci || ct) ? { name: ct ? `${ct.name}, ${c.name}` : c.name, path: locationPath(c, ct) } : null;
  };
  const live = (c, ct) => isLiveLocation(c, ct);
  const paths = [];
  if (city && live(country, null)) paths.push(country.slug);
  paths.push(...RESTORED_LOCATION_PATHS.filter((p) => p.startsWith(`${country.slug}/`) && p !== self));
  if (!ring && EUROPE_CITY_GUIDES.includes(self)) paths.push(...EUROPE_CITY_GUIDES);
  if (ring && isRestoredLocation(country, city)) {
    const i = RESTORED_LOCATION_PATHS.indexOf(self);
    for (let k = 1; k <= 3; k++) paths.push(RESTORED_LOCATION_PATHS[(i + k) % RESTORED_LOCATION_PATHS.length]);
  }
  const seen = new Set([self]);
  return paths.filter((p) => !seen.has(p) && seen.add(p)).map(toLink).filter(Boolean).slice(0, 8);
}
