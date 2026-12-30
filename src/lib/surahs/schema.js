import { SITE_URL } from "../config.js";
import { topicThing } from "../topic-entities.js";

/** A free lesson page about one text. It teaches a skill, so it says which one and to whom. */
export function lessonSchema({ path, name, description, teaches, updated, image, type = "Colour-coded text with notes" }) {
  return {
    "@context": "https://schema.org", "@type": "LearningResource", "@id": `${SITE_URL}${path}#lesson`, url: `${SITE_URL}${path}`, name, description,
    learningResourceType: type, educationalLevel: "Beginner", inLanguage: ["en-GB", "ar"], isAccessibleForFree: true, teaches, dateModified: updated,
    ...(image ? { image: new URL(image, SITE_URL).href } : {}),
    about: [topicThing("quran"), topicThing("tajweed")], provider: { "@id": `${SITE_URL}/#organization` },
  };
}
