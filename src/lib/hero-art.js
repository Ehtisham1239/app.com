import { plateVisual } from "./plates.js";
import { topicVisual } from "./covers.js";

// The plate beside a page title, and the picture other sites show for a page without one of its own.
export function heroArt(key = "", title) {
  if (/contact/.test(key)) return plateVisual("salam");
  if (/^\/blog(?:\?|$)/.test(key)) return plateVisual("article-library");
  if (key === "/courses") return plateVisual("course-paths");
  if (/trial/.test(key)) return plateVisual("trial-questions");
  if (/pricing/.test(key)) return plateVisual("fees-list");
  if (/ramadan-2027/.test(key)) return plateVisual("chart-ramadan-dates");
  if (/faq|privacy|terms|refund|policy|certificate|review/.test(key)) return plateVisual("zidni-ilma");
  if (/teacher|career/.test(key)) return plateVisual("hadith-best");
  return title ? topicVisual(title, key) : plateVisual("letters-to-ayah");
}
