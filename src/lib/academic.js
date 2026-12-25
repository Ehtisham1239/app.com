// Academic tuition (school and college subjects) is a separate CMS course category. It stays out of the
// Quran course lists (menu, home, location pages) and is shown on /academic-subjects instead.
export const ACADEMIC_CATEGORY = "academic";
// School work on the writing board. The other plates carry Arabic or Quran text, so academic pages must not use them.
export const ACADEMIC_HERO = { src: "/images/plates/school-board-v1-1200.webp", alt: "A green board with school work in chalk: a quadratic in brackets, a right-angled triangle, a water molecule and a sentence with its parts named" };
export const isAcademicCourse = (course) => course?.category === ACADEMIC_CATEGORY;
