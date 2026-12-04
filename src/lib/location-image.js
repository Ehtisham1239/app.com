import manifest from "./image-manifest.json";

export function locationImage(country, city) {
  const name = `map-${country.slug}${city ? `-${city.slug}` : ""}`;
  // A city without its own artwork uses its country's image rather than another market's.
  const asset = manifest.find(image => image.name === name) || (city && manifest.find(image => image.name === `map-${country.slug}`));
  return asset || { url: "/images/learning/oqc-learning-united-states-v3-1200.webp", alt: "A family joining an online Quran lesson from a calm home study" };
}
