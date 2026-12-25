import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const read = (path) => readFileSync(new URL(path, import.meta.url), "utf8");
const homePage = read("../src/app/(site)/page.jsx");
const teacherPage = read("../src/app/(site)/teachers/page.jsx");
const trialPage = read("../src/app/(site)/free-trial/page.jsx");
const trialIntro = read("../src/components/site/trial-intro.jsx");
const searchIntent = read("../src/lib/search-intent.js");
const llms = read("../src/app/llms.txt/route.js");
const learningGuide = read("../src/app/(site)/learn/page.jsx");
const usaLanding = read("../public/usa-quran-classes/index.html");
const cmsPage = read("../src/components/site/cms-page.jsx");

test("public teacher copy does not imply both teacher genders are currently available", () => {
  for (const [name, source] of [
    ["teacher page", teacherPage],
    ["free-trial page", trialPage],
    ["free-trial promises", trialIntro],
    ["search intent", searchIntent],
    ["LLM summary", llms],
    ["learning guide", learningGuide],
    ["USA campaign landing page", usaLanding],
  ]) {
    assert.doesNotMatch(source, /female and male teachers|male and female teachers|female or male teacher|male teachers for brothers/i, name);
  }
});

test("teacher preference is presented as a request with availability confirmation", () => {
  assert.match(teacherPage, /whether you would like a female teacher\. Admissions checks who is free and gets back to you/);
  assert.match(teacherPage, /Admissions checks who is free at your hour and in your language, and tells you before any lesson is arranged/);
  assert.match(trialPage, /request a female teacher on the form\. Admissions checks who is free for your course, language and hour, and tells you before any lesson is arranged/i);
  assert.match(trialIntro, /Ask for a female teacher[\s\S]*Admissions checks who is free at your hour and in your language/i);
  assert.match(llms, /share a teacher preference when booking[\s\S]*Admissions confirms availability/i);
  assert.match(learningGuide, /You can ask for a female teacher; Admissions checks who is free for your course and hour/i);
  assert.match(usaLanding, /Ask for a female teacher when you book\. Admissions confirms whether one is available at your hour/);
  assert.doesNotMatch(usaLanding, /Morning, afternoon and evening slots are available across US time zones/i);
});


test("homepage trial CTA confirms availability instead of promising a teacher or start date", () => {
  assert.match(homePage, /Register for a 3-day free trial\. Admissions checks which teacher is available at your hour and agrees the time with you/);
  assert.doesNotMatch(homePage, /journey this week|We will match you with a teacher/i);
});

test("default CMS-page CTA does not promise same-week teacher availability", () => {
  assert.match(cmsPage, /Only the Weekend plan is excluded\. Admissions finds a teacher who is free at your hour and agrees the time with you\./);
  assert.doesNotMatch(cmsPage, /meet your teacher this week|start this week/i);
});
