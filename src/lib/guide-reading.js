// Articles to go on with from each learning guide. The guides are the pages parents and search engines reach first, so
// they are also the way in to articles that nothing else on the main pages led to (Search Console, 26 Dec 2026: 15 of
// 178 pages were not indexed, every one of them an article that only other articles linked to).
const READING = {
  "quran-for-kids": [
    ["What age can a child start online Quran classes?", "/blog/what-age-start-online-quran-classes"],
    ["What happens in a one-to-one lesson for a child", "/blog/online-quran-classes-for-children-with-personalised-one-to-one-learning"],
    ["When a child needs a Tajweed teacher", "/blog/how-to-choose-an-online-tajweed-teacher-for-your-child"],
    ["A parent’s checklist for choosing classes", "/blog/choose-online-quran-classes-kids"],
    ["Quran classes for teenagers: let them run it", "/blog/online-quran-classes-for-teenagers-in-australia"],
    ["Ten minutes of Noorani Qaida at home", "/blog/noorani-qaida-home-practice-checklist"],
    ["Juz Amma: which surah should a child learn first?", "/blog/juz-amma-surahs"],
    ["What each lesson of Noorani Qaida teaches", "/blog/noorani-qaida-lessons"],
  ],
  "quran-for-adults": [
    ["Six questions to ask an online Quran teacher", "/blog/how-to-choose-an-online-quran-teacher-as-an-adult-learner"],
    ["What your first three reading lessons should look like", "/blog/online-quran-reading-lessons-for-adults-choosing-a-teacher"],
    ["Which Tajweed lessons do you need? A ten-minute self-check", "/blog/how-adults-can-choose-the-right-online-tajweed-lessons"],
    ["An adult beginner’s first month", "/blog/adult-quran-beginner-first-month"],
    ["Returning to the Quran after a long break", "/blog/returning-to-quran-study-adults"],
    ["Noorani Qaida for adults", "/blog/noorani-qaida-for-adults-online"],
    ["The Arabic vowel signs on one page", "/blog/arabic-harakat"],
    ["Short surahs to learn by heart", "/blog/juz-amma-surahs"],
  ],
  "islamic-studies-for-kids": [
    ["A weekly Quran routine for the whole family", "/blog/family-quran-learning-weekly-routine"],
    ["Online classes or mosque classes?", "/blog/online-quran-classes-or-mosque-classes"],
    ["A Ramadan 2027 Quran plan for families", "/blog/ramadan-quran-plan-for-families"],
    ["How to help your child: seven small habits", "/blog/help-your-kids-learn-quran-online"],
  ],
  "female-quran-teacher": [
    ["Tajweed with a female teacher: what she can see and hear", "/blog/female-quran-teachers-for-online-reading-and-tajweed-lessons"],
    ["How to choose a female teacher for women and girls", "/blog/female-quran-teacher-online-for-women-and-girls"],
    ["Finding a female Quran teacher from the USA", "/blog/female-quran-teacher-online-usa"],
    ["What to ask before you start", "/blog/online-quran-classes-for-women-and-girls"],
    ["Girls’ classes with a female teacher in Australia", "/blog/online-quran-classes-for-girls-with-female-teachers-in-australia"],
  ],
  "quran-for-reverts": [
    ["New to Islam: who can help you with what?", "/blog/online-quran-classes-for-reverts-finding-the-right-learning-support"],
    ["Quran study for new Muslims: first steps", "/blog/quran-study-for-new-muslims"],
    ["Learning when you cannot read Arabic yet", "/blog/online-quran-learning-for-adults-who-cannot-read-arabic"],
    ["What you learn in online Tafseer classes", "/blog/online-tafseer-classes-what-you-learn"],
    ["Adults and new Muslims in the USA: where to start", "/blog/online-quran-classes-adults-reverts-usa"],
    ["The Quran in numbers: surahs, ayahs, juz", "/blog/how-many-surahs-in-the-quran"],
  ],
  tajweed: [
    ["Noon sakinah and tanween rules", "/blog/noon-sakinah-and-tanween-rules"],
    ["Makharij chart: where each letter comes from", "/blog/makharij-explained-for-beginners"],
    ["Seven common Tajweed mistakes", "/blog/common-tajweed-mistakes"],
    ["A checklist for your trial lesson", "/blog/what-to-look-for-in-one-to-one-online-tajweed-lessons"],
    ["What good recitation feedback sounds like", "/blog/online-quran-recitation-classes-with-personalised-feedback"],
    ["Which Tajweed lessons do you need as an adult?", "/blog/how-adults-can-choose-the-right-online-tajweed-lessons"],
    ["Izhar letters", "/blog/izhar-letters"],
    ["Idgham letters", "/blog/idgham-letters"],
    ["Iqlab", "/blog/iqlab-letter-and-examples"],
    ["What an ijazah is, and who Hafs was", "/blog/ijazah-and-hafs-an-asim"],
  ],
};

export const guideReading = (topic) => (READING[topic] ?? []).map(([label, href]) => ({ label, href }));
