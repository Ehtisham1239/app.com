import { readFile } from "node:fs/promises";
import { join } from "node:path";

// The board of the lesson plates with the home page's words and its page of Surah Al-Falaq (scripts/lesson-plates, "share-home").
export const alt = "Online Quran College: learn the Quran online, one-to-one, beside a page of Surah Al-Falaq with Tajweed colours";
export const size = { width: 1200, height: 630 };
export const contentType = "image/jpeg";
export default async function OpengraphImage() {
  return new Response(await readFile(join(process.cwd(), "public/images/plates/share-home.jpg")), { headers: { "Content-Type": contentType } });
}
