import { LEARNING_GUIDES } from "./learning-guides.js";

// Words for a link to one of our own pages whose text is only its address,
// "https://www.onlinequrancollege.com/free-trial". The editor turns a pasted address into such a link.
// Lighthouse marks it "Links do not have descriptive text" (SEO 92 on 31 Dec 2026, 22 published pages,
// 75 links), and a reader or a search engine learns nothing from it. The page's own title says where it goes.

// Pages whose title is not in the CMS. The words are the H1 of each page.
export const FIXED_LINK_TITLES = Object.freeze({
  "/free-trial": "Free 3-day trial of online Quran classes",
  "/pricing": "Online Quran class fees and sibling pricing",
  "/glossary": "Words you meet in lessons, explained",
  "/surahs": "Surahs with every rule in colour, transliteration and meaning",
});

/** Map of "/blog/x", "/courses/x" and the guide pages to the title of that published page. */
export function linkTitleIndex({ posts = [], courses = [] } = {}) {
  const titles = new Map(Object.entries(FIXED_LINK_TITLES));
  for (const guide of LEARNING_GUIDES) titles.set(guide.path, guide.title);
  for (const course of courses) if (course?.slug && course?.title) titles.set(`/courses/${course.slug}`, course.title);
  for (const post of posts) if (post?.slug && post?.title) titles.set(`/blog/${post.slug}`, post.title);
  return titles;
}
