import manifest from "../image-manifest.json" with { type: "json" };

// The pictures of the surah pages, drawn by scripts/lesson-plates/surah-plates.mjs. The manifest knows their files and descriptions.
const picture = (name) => { const found = manifest.find((image) => image.name === `plate-${name}`); return found ? { src: found.url, alt: found.alt } : null; };
/** The first ayahs on a page of the Quran. */
export const surahPicture = ({ slug }) => picture(`surah-${slug}`);
/** A short surah with its reading and meaning, to save. The longer ones have none. */
export const surahCard = ({ slug }) => picture(`surah-${slug}-card`);
