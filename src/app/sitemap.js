import { TRIAL_GUIDE_VIDEO } from "@/lib/trial-guide-video";
import { isVideoPageSlug, pageVideo, videoSitemapEntry } from "@/lib/page-video";
import { guideForSlug } from "@/lib/learning-guides";
import { AUSTRALIA_REGION_PLACES } from "@/lib/australia-regions";
import { isAcademicCourse } from "@/lib/academic";
import { INDEXED_MARKETS, RESTORED_LOCATION_PATHS, getLocation, locationPath, locationCmsSlug, locationIndexRecord, locationLastModified } from "@/lib/locations";
import { MARKET_GUIDES } from "@/lib/market-guides";
import { PLACE_GUIDES, PLACE_GUIDES_UPDATED } from "@/lib/place-guides";
import { US_STATES, usStatePath } from "@/lib/us-states";
import { RAMADAN_CHECKED, RAMADAN_COUNTRIES_UPDATED, RAMADAN_HUB, RAMADAN_PATHS } from "@/lib/ramadan";
import { getPublishedPageVideos, getPublishedSlugs } from "@/lib/site-data";
import { LAST_TEN_PATH, SURAHS, SURAHS_PATH, SURAHS_UPDATED, surahPath } from "@/lib/surahs";
import { surahCard, surahPicture } from "@/lib/surahs/picture";
import { SITE_URL } from "@/lib/config";
import { shouldIncludeInSitemap, STATIC_PAGES_REVIEWED } from "@/lib/seo";
import { authorPath } from "@/lib/blog-seo";
import { publicImageUrl } from "@/lib/seo-metadata";
import { heroArt } from "@/lib/hero-art";
const imageUrl = (src) => new URL(publicImageUrl(src), SITE_URL).href;
// Pages with a picture beside the title. The section pages and the country, city and state pages open on the board instead.
const fixedImages = {
  "": "/brand/oqc-home-hero-v3-640.webp",
  ...Object.fromEntries(["/courses", "/quran-study", "/blog", "/free-trial", "/pricing"].map((path) => [path, heroArt(path).src])),
};
export const revalidate = 3600;

// The day a page last changed, which Google uses only while it is true for the whole file. A list page changes with the newest
// row it shows; the other fixed pages change with STATIC_PAGES_REVIEWED. 17 of 178 addresses had no date (26 Dec 2026).
const newest = (...dates) => dates.filter(Boolean).map((date) => new Date(date).toISOString()).sort().at(-1);
const lastChange = (rows) => newest(...rows.map((row) => row.updated_at));
// The profiles show the outline of the teacher's own courses since this day, whatever the row says.
const TEACHER_PROFILE_CHANGED = "2026-12-29";

export default async function sitemap() {
  const [{ courses, posts, pages, teachers }, videoPages] = await Promise.all([getPublishedSlugs(), getPublishedPageVideos()]);
  const shown = { "": lastChange([...posts, ...courses]), "/courses": lastChange(courses), "/teachers": lastChange(teachers), "/blog": lastChange(posts), "/learn": lastChange(pages.filter((page) => guideForSlug(page.slug))),
    // Changed after STATIC_PAGES_REVIEWED.
    ...Object.fromEntries(["/glossary", "/free-trial"].map((path) => [path, "2026-12-28"])),
    ...Object.fromEntries(["/locations", "/quran-study", "/academic-subjects", "/usa-quran-classes", "/trial-video", "/verify-certificate"].map((path) => [path, "2026-12-29"])) };
  const videos = new Map(videoPages.filter((page) => page.template === "standard" && isVideoPageSlug(page.slug) && !guideForSlug(page.slug)).map((page) => [page.slug, pageVideo(page.video)]));
  const fixed = ["", "/courses", "/pricing", "/free-trial", "/teachers", "/blog", "/faq", "/contact", "/careers", "/locations", "/learn", "/quran-study", "/reviews", "/verify-certificate", "/at-a-glance", "/glossary", "/usa-quran-classes", ...(courses.some(isAcademicCourse) ? ["/academic-subjects"] : [])].map((path) => ({ url: `${SITE_URL}${path}`, ...(fixedImages[path] ? { images: [imageUrl(fixedImages[path])] } : {}), lastModified: newest(STATIC_PAGES_REVIEWED, shown[path]), changeFrequency: path === "" ? "weekly" : "monthly", priority: path === "" ? 1 : 0.7 }));
  // Ramadan 2027: pages for the USA and Australia (owner, 26 Dec 2026) and the general page above them (28 Dec 2026).
  const ramadan = [RAMADAN_HUB, ...RAMADAN_PATHS].map((path) => ({ url: `${SITE_URL}${path}`, lastModified: path === RAMADAN_HUB ? RAMADAN_CHECKED : RAMADAN_COUNTRIES_UPDATED, changeFrequency: "weekly", priority: 0.7 }));
  // Surahs in Arabic, Latin letters and English (30 Dec 2026), each with the pictures drawn for it.
  const surahs = [[SURAHS_PATH, []], [LAST_TEN_PATH, []], ...SURAHS.map((surah) => [surahPath(surah), [surahPicture(surah), surahCard(surah)].filter(Boolean)])]
    .map(([path, pictures]) => ({ url: `${SITE_URL}${path}`, lastModified: SURAHS_UPDATED, ...(pictures.length ? { images: pictures.map(({ src }) => imageUrl(src)) } : {}), changeFrequency: "monthly", priority: 0.7 }));
  // Every place page is open to search (owner, 29 Dec 2026). Staff can still close one in the CMS, and then it leaves this file too.
  const locationPages = new Map(pages.map((p) => [p.slug, p]));
  const places = [...INDEXED_MARKETS, ...RESTORED_LOCATION_PATHS].map((place) => {
    const [countrySlug, citySlug] = place.split("/"), country = getLocation(countrySlug);
    return [country, citySlug ? country.cities.find((city) => city.slug === citySlug) : null];
  });
  const locations = [...places, ...AUSTRALIA_REGION_PLACES.map((region) => [getLocation("australia"), region])].flatMap(([country, city]) => {
    const path = locationPath(country, city), page = locationPages.get(locationCmsSlug(country, city));
    const guide = PLACE_GUIDES[path.replace("/locations/", "")] ? PLACE_GUIDES_UPDATED : MARKET_GUIDES[city ? "" : country.slug]?.updatedAt;
    return shouldIncludeInSitemap(locationIndexRecord(page), path, SITE_URL) ? [{ url: `${SITE_URL}${path}`, lastModified: locationLastModified(page, guide), changeFrequency: "monthly", priority: city ? 0.5 : 0.7 }] : [];
  });
  const usStates = US_STATES.flatMap((state) => {
    const path = usStatePath(state.slug), page = locationPages.get(`locations-united-states-${state.slug}`);
    const guide = PLACE_GUIDES[`united-states/${state.slug}`] && PLACE_GUIDES_UPDATED;
    return shouldIncludeInSitemap(locationIndexRecord(page), path, SITE_URL) ? [{ url: `${SITE_URL}${path}`, lastModified: newest(page?.updated_at, guide, "2026-12-04"), changeFrequency: "monthly", priority: 0.6 }] : [];
  });
  const content = (rows, prefix, priority) => rows.flatMap((row) => {
    const path = prefix === "" && guideForSlug(row.slug) ? guideForSlug(row.slug).path : `${prefix}/${row.slug}`;
    const video = prefix === "" ? videos.get(row.slug) : null;
    const cover = row.cover_url;
    return shouldIncludeInSitemap(row, path, SITE_URL) ? [{ url: `${SITE_URL}${path}`, lastModified: row.updated_at, ...(cover ? { images: [imageUrl(cover)] } : {}), ...(video?.primary ? { videos: [videoSitemapEntry(video)] } : {}), priority }] : [];
  });
  const trialVideo = { url: `${SITE_URL}/trial-video`, lastModified: newest(STATIC_PAGES_REVIEWED, shown["/trial-video"]), videos: [videoSitemapEntry(pageVideo(TRIAL_GUIDE_VIDEO))] };
  const writers = [...new Set(posts.map((post) => authorPath(post.author_name)))].filter((path) => path.startsWith("/authors/"))
    .map((path) => ({ url: `${SITE_URL}${path}`, lastModified: lastChange(posts.filter((post) => authorPath(post.author_name) === path)), priority: 0.4 }));
  return [...fixed, ...ramadan, trialVideo, ...surahs, ...writers, ...locations, ...usStates, ...content(courses.filter((course) => !isAcademicCourse(course)), "/courses", 0.8), ...content(pages.filter((p) => !p.slug.startsWith("locations-")), "", 0.5), ...content(posts, "/blog", 0.6), ...content(teachers.map((row) => ({ ...row, updated_at: newest(row.updated_at, TEACHER_PROFILE_CHANGED) })), "/teachers", 0.5)];
}
