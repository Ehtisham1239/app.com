import { AUSTRALIA_REGION_PLACES } from "./australia-regions.js";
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
export const locationCmsSlug = (country, city) => `locations-${country.slug}${city ? `-${city.slug.replace("/", "-")}` : ""}`;

export function locationFromCmsSlug(slug) {
  const state = getUsState(/^locations-united-states-(.+)$/.exec(slug || "")?.[1]);
  if (state) return { country: getLocation("united-states"), city: usStatePlace(state) };
  const australia = getLocation("australia"), region = AUSTRALIA_REGION_PLACES.find((place) => slug === locationCmsSlug(australia, place));
  if (region) return { country: australia, city: region };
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
// "in Sydney", but "in the Northern Territory".
export const placeInName = (country, city) => city ? `${/Territory$/.test(city.name) ? "the " : ""}${city.name}` : countryInName(country);
// The 22 Oct 2026 location seed saved "Online Quran classes in United Kingdom"
// (no article) as the CMS title. Only that exact generated text is corrected;
// a title staff have rewritten is shown as saved.
export function locationHeading(country, city, cmsTitle) {
  const place = city ? `${placeInName(country, city)}, ${country.name}` : countryInName(country);
  const generated = `Online Quran classes in ${city ? `${city.name}, ` : ""}${country.name}`;
  return !cmsTitle || cmsTitle === generated ? `Online Quran classes in ${place}` : cmsTitle;
}
export function locationSearchTitle(country, city) {
  // Search Console (18 Nov 2026): location pages rank for "arabic classes near me" and city queries
  // but earn few clicks, so the title names both services the page offers.
  return `${city ? "Quran & Arabic Classes" : "Online Quran & Arabic Classes"} in ${placeInName(country, city)} | OQC`;
}
export function locationBreadcrumbs(country, city) {
  return [{ name: "Countries & cities", path: "/locations" },
    { name: country.name, path: locationPath(country) },
    ...(city ? [{ name: city.name, path: locationPath(country, city) }] : [])];
}

export function locationSearchIntro(country, city) {
  return `Online Quran and Arabic classes in ${placeInName(country, city)} for kids and adults, live and one-to-one: Noorani Qaida, Tajweed, Hifz and Quranic Arabic, ${city ? `on ${city.name} time` : "at an hour on your own clock"}.`;
}

// Last substantive change to the shared location-page template (guides, FAQs, intros,
// schema). Update when that code changes so sitemap lastmod reflects the visible page.
export const LOCATION_TEMPLATE_UPDATED = "2026-12-29";
export const locationLastModified = (page, guideUpdatedAt) => [page?.updated_at, LOCATION_TEMPLATE_UPDATED, guideUpdatedAt].filter(Boolean).map((d) => new Date(d)).filter((d) => !Number.isNaN(d.getTime())).sort((a, b) => b - a)[0].toISOString();
export const INDEXED_MARKETS = ["united-kingdom", "united-states", "australia", "canada", "united-arab-emirates"];
// hreflang for the five country hubs: same service, one English page per market, so
// Google can show the UK hub in the UK, the Australia hub in Australia, and so on.
// x-default is the country directory. The hubs and the directory carry these tags (src/lib/market-alternates.js),
// and each lists all five plus x-default (the tags must be reciprocal; the directory too since 31 Dec 2026).
export const MARKET_HREFLANG = { "united-kingdom": "en-GB", "united-states": "en-US", canada: "en-CA", australia: "en-AU", "united-arab-emirates": "en-AE" };
export function marketHreflang(siteUrl) {
  const languages = Object.fromEntries(INDEXED_MARKETS.map((slug) => [MARKET_HREFLANG[slug], `${siteUrl}/locations/${slug}`]));
  return { ...languages, "x-default": `${siteUrl}/locations` };
}
// Places without a page of their own (owner, 29 Dec 2026: remove the pages that hold the site back). Nobody found these
// through search or registered from them, and their text was the shared template. next.config.mjs sends an old link to
// the country page, or to Europe on /locations when the whole country is on this list. The places stay in LOCATIONS, so
// a family there can still choose its country on the forms. To bring a page back: take it off this list and publish its
// CMS row (locations-{country}[-{city}]) again.
export const RETIRED_COUNTRIES = ["albania", "andorra", "belarus", "bosnia-and-herzegovina", "bulgaria", "croatia", "cyprus", "estonia", "greece", "hungary", "iceland", "kosovo", "latvia", "liechtenstein", "lithuania", "luxembourg", "moldova", "monaco", "montenegro", "north-macedonia", "portugal", "romania", "san-marino", "serbia", "slovakia", "slovenia", "vatican-city"];
export const RETIRED_CITIES = ["austria/graz", "czechia/brno", "czechia/prague", "denmark/copenhagen", "finland/tampere", "france/lyon", "france/marseille", "france/paris", "france/toulouse", "germany/berlin", "germany/hamburg", "italy/milan", "italy/rome", "malta/valletta", "netherlands/amsterdam", "norway/bergen", "norway/oslo", "poland/krakow", "poland/warsaw", "russia/saint-petersburg", "spain/madrid", "sweden/gothenburg", "turkey/ankara", "ukraine/kyiv", "ukraine/lviv",
  // The UAE page answers for the seven emirates: one clock and one set of lesson hours for all of them. City pages there need the
  // owner's written approval (AGENTS.md).
  "united-arab-emirates/dubai", "united-arab-emirates/abu-dhabi", "united-arab-emirates/sharjah", "united-arab-emirates/ajman", "united-arab-emirates/ras-al-khaimah", "united-arab-emirates/fujairah", "united-arab-emirates/umm-al-quwain"];
const isRetired = (path) => RETIRED_COUNTRIES.includes(path.split("/")[0]) || RETIRED_CITIES.includes(path);
const LOCATION_PATHS = LOCATIONS.flatMap((country) => [
  ...(INDEXED_MARKETS.includes(country.slug) ? [] : [country.slug]),
  ...country.cities.map((city) => `${country.slug}/${city.slug}`),
]).sort();
export const RETIRED_LOCATION_PATHS = LOCATION_PATHS.filter(isRetired);
// Every other country and city has a page at its own address, open to search, with a text that is true for that place alone: the CMS
// page's own, or a guide in src/lib/place-guides (owner, 29 Dec 2026: no page is hidden from search). A place without such a text
// belongs on the lists above. Every page says that classes are online and claims no local branch.
export const RESTORED_LOCATION_PATHS = LOCATION_PATHS.filter((path) => !isRetired(path));
const RESTORED_SET = new Set(RESTORED_LOCATION_PATHS);
export const isLiveLocation = (country, city) => (!city && INDEXED_MARKETS.includes(country.slug)) || RESTORED_SET.has(`${country.slug}${city ? `/${city.slug}` : ""}`);
/** The page that answers for a retired place. Every retired country is in Europe. */
export const retiredLocationTarget = (country) => (isLiveLocation(country, null) ? locationPath(country) : "/locations#europe-lessons");
/** The CMS row of a place as metadata and the sitemap read it. Staff can still close a page with seo_noindex = true. */
export const locationIndexRecord = (page) => ({ ...(page || {}), seo_noindex: page?.seo_noindex ?? false });

// Where a family looks next: the country, its other cities, then the countries around it. No page hangs on a single link.
const EUROPE_NEIGHBOURS = {
  austria: ["germany", "switzerland", "czechia", "italy"], belgium: ["netherlands", "ireland", "france", "germany"], czechia: ["germany", "austria", "poland", "ukraine"],
  denmark: ["sweden", "norway", "germany"], finland: ["sweden", "norway", "denmark"], france: ["belgium", "switzerland", "spain", "italy"],
  germany: ["austria", "netherlands", "switzerland", "denmark", "poland"], ireland: ["united-kingdom", "netherlands", "belgium"], italy: ["switzerland", "austria", "malta", "france"],
  malta: ["italy", "spain", "united-kingdom"], netherlands: ["belgium", "ireland", "germany", "denmark"], norway: ["sweden", "denmark", "finland"],
  poland: ["germany", "czechia", "ukraine"], russia: ["turkey", "finland", "germany"], spain: ["france", "italy", "malta"], sweden: ["norway", "denmark", "finland"],
  switzerland: ["germany", "france", "austria", "italy"], turkey: ["germany", "austria", "russia", "ukraine"], ukraine: ["poland", "czechia", "turkey"],
};
export function relatedLocationLinks(country, city) {
  const here = [...country.cities.filter((other) => isLiveLocation(country, other)), ...(country.slug === "australia" ? AUSTRALIA_REGION_PLACES : [])]
    .filter((other) => other.slug !== city?.slug).map((other) => [country, other]);
  const around = (EUROPE_NEIGHBOURS[country.slug] ?? []).map(getLocation);
  const nearCities = INDEXED_MARKETS.includes(country.slug) ? [] : around.filter((near) => !INDEXED_MARKETS.includes(near.slug)).flatMap((near) => near.cities.filter((other) => isLiveLocation(near, other)).map((other) => [near, other]));
  return [...(city ? [[country, null]] : []), ...here, ...around.map((near) => [near, null]), ...nearCities].slice(0, 9)
    .map(([c, place]) => ({ name: place ? `${place.name}, ${c.name}` : c.name, path: locationPath(c, place) }));
}
