import { plateVisual } from "./plates.js";

// The plate beside a page title, and the picture other sites show for a page without one of its own.
export function heroArt(key = "") {
  if (/contact/.test(key)) return plateVisual("salam");
  if (/^\/blog(?:\?|$)/.test(key)) return plateVisual("tajweed-line");
  if (/trial/.test(key)) return plateVisual("trial-questions");
  if (/pricing/.test(key)) return plateVisual("fees-list");
  if (/ramadan-2027/.test(key)) return plateVisual("chart-ramadan-dates");
  if (/faq|privacy|terms|refund|policy|certificate|review/.test(key)) return plateVisual("zidni-ilma");
  if (/teacher|career/.test(key)) return plateVisual("hadith-best");
  return plateVisual("letters-to-ayah");
}
