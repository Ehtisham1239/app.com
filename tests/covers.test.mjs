import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { contentVisual, courseVisual, ownPlacePicture, pageVisual, placeVisual, withCover } from "../src/lib/covers.js";
import { PLATE_NAMES, plateVisual } from "../src/lib/plates.js";
import { LOCATIONS } from "../src/lib/locations.js";
import { heroArt } from "../src/lib/hero-art.js";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
const manifest = JSON.parse(read("src/lib/image-manifest.json"));
const seed = JSON.parse(read("src/lib/seed-content.json"));
const plateOf = ({ src }) => src.match(/\/plates\/(.+)-v\d+-1200\.webp$/)?.[1];

test("every plate a page can choose has its files and says the same as the picture list", () => {
  for (const name of PLATE_NAMES) {
    const { src, alt } = plateVisual(name), asset = manifest.find((image) => image.name === `plate-${name}`);
    assert.ok(asset, name);
    assert.equal(src, asset.url, name);
    assert.equal(alt, asset.alt, name);
    for (const { url } of [...asset.variants, ...asset.avif]) assert.ok(existsSync(new URL(`../public${url}`, import.meta.url)), url);
  }
});

test("the article index and courses have their own artwork, including paged article indexes", () => {
  assert.equal(plateOf(heroArt("/blog")), "article-library");
  assert.equal(plateOf(heroArt("/blog?page=2")), "article-library");
  assert.equal(plateOf(heroArt("/courses")), "course-paths");
  assert.equal(plateOf(heroArt("/pricing")), "fees-list");
});

// Owner, 25 Dec 2026: the site should look less like AI.
test("generated scenes from October give way to a lesson plate; a picture an editor uploads stays", () => {
  const slug = "tajweed-rules-for-beginners", plate = contentVisual({ slug });
  assert.match(plate.src, /^\/images\/plates\//);
  for (const cover_url of ["/images/learning/blog-tajweed-recitation-r2-1200.webp", "/images/blog-20261028/choose-online-quran-classes-kids-1200.webp", "/images/islamic/islamic-library-v1-1200.webp", "https://assets.example.org/media/regenerated/2026-10/map-australia-melbourne-r2-1200.webp"]) {
    assert.deepEqual(contentVisual({ slug, cover_url, cover_alt: "Old description" }), plate, cover_url);
  }
  assert.deepEqual(contentVisual({ slug, cover_url: "/new-cover.webp", cover_alt: "New image description" }), { src: "/new-cover.webp", alt: "New image description" });
  assert.deepEqual(contentVisual({ slug, cover_url: "  " }), plate);
});

test("an article's plate follows its subject", () => {
  const plate = (slug) => plateOf(contentVisual({ slug }));
  assert.equal(plate("quran-lessons-australia-time-zones"), "clock-australia");
  assert.equal(plate("online-quran-classes-europe-time-zones"), "clock-europe");
  assert.equal(plate("family-quran-learning-multiple-children"), "siblings");
  assert.equal(plate("online-quran-class-fees-uk-comparison"), "fees-list");
  assert.ok(["hifz-lines", "juz-amma"].includes(plate("memorization-techniques-for-beginners")));
  assert.ok(PLATE_NAMES.includes(plate("a-subject-nobody-has-written-about")));
  for (const post of seed.posts) assert.ok(PLATE_NAMES.includes(plate(post.slug)), post.slug);
});

test("editing the title changes the automatic cover for the same page address", () => {
  const post = { slug: "lesson-guide" };
  assert.equal(plateOf(contentVisual({ ...post, title: "How much do Quran lessons cost?" })), "fees-list");
  assert.ok(["hifz-lines", "juz-amma"].includes(plateOf(contentVisual({ ...post, title: "A plan to memorise the Quran" }))));
  const upload = { ...post, cover_url: "/uploads/my-cover.webp", cover_alt: "A teacher at a desk" };
  assert.equal(contentVisual({ ...upload, title: "How much do Quran lessons cost?" }).src, upload.cover_url);
});

test("courses, guides and countries have a plate, policies have none", () => {
  for (const course of seed.courses) assert.ok(PLATE_NAMES.includes(plateOf(courseVisual({ slug: course.slug }))), course.slug);
  assert.equal(plateOf(courseVisual({ slug: "gcse-maths", category: "academic" })), "school-board");
  assert.equal(plateOf(pageVisual({ slug: "learning-tajweed" })), "tajweed-line");
  assert.equal(pageVisual({ slug: "privacy-policy" }), null);
  for (const country of LOCATIONS) assert.ok(PLATE_NAMES.includes(plateOf(placeVisual(country))), country.slug);
  const row = withCover({ slug: "about", cover_url: null, title: "About" }, pageVisual);
  assert.equal(row.title, "About");
  assert.equal(row.cover_alt, plateVisual("hadith-best").alt);
  assert.equal(withCover(null, pageVisual), null);
});

test("a place page draws its own clocks unless an editor uploaded a picture for it", () => {
  const uk = LOCATIONS.find((country) => country.slug === "united-kingdom");
  const page = (cover_url, cover_alt) => withCover({ slug: "locations-united-kingdom", cover_url, cover_alt }, pageVisual);
  assert.equal(ownPlacePicture(null, uk), null);
  assert.equal(ownPlacePicture(page(null), uk), null);
  assert.equal(ownPlacePicture(page("/images/learning/oqc-learning-united-kingdom-v3-1200.webp"), uk), null);
  assert.deepEqual(ownPlacePicture(page("/uploads/open-day.webp", "Families at our open day"), uk), { src: "/uploads/open-day.webp", alt: "Families at our open day" });
});
