import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { COURSE_QUESTIONS, supplementalCourseFaqs } from '../src/lib/course-support.js';
import { isTrialEligible } from '../src/lib/trial-eligibility.js';
import config from '../next.config.mjs';

const seed = JSON.parse(readFileSync(new URL('../src/lib/seed-content.json', import.meta.url)));
test('every course has two questions of its own for when the CMS has none', () => {
  assert.deepEqual(Object.keys(COURSE_QUESTIONS).sort(), seed.courses.map((c) => c.slug).sort());
  for (const slug of Object.keys(COURSE_QUESTIONS)) {
    const faqs = supplementalCourseFaqs(slug);
    assert.equal(faqs.length, 2, slug);
    assert.ok(faqs.every((f) => f.question.endsWith('?') && f.answer.length > 60), slug);
    assert.equal(supplementalCourseFaqs(slug, faqs).length, 0, 'deduplicate editor-supplied questions');
  }
});
test('Weekend and trial-ineligible packages cannot advertise a trial; default enquiry keeps trial choice', () => {
  assert.equal(isTrialEligible(), true);
  assert.equal(isTrialEligible({ name: 'Package 1', trial_days: 3 }), true);
  assert.equal(isTrialEligible({ name: 'Weekend', trial_days: 3 }), false);
  assert.equal(isTrialEligible({ name: 'Other package', trial_days: 0 }), false);
  assert.equal(isTrialEligible({ name: 'Other package', trial_days: 7 }), false);
  assert.equal(isTrialEligible({ name: 'Other package' }), false);
});
test('verified Hifz legacy alias is a single direct permanent route without a redirect chain', async () => {
  const rules = await config.redirects();
  const rule = rules.find(r => r.source === '/hifz-ul-quran-course');
  assert.equal(rule.destination, '/courses/hifz-quran');
  assert.equal(rule.permanent, true);
  assert.equal(rules.some(r => r.source === rule.destination), false);
});
