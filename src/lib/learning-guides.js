export const LEARNING_GUIDES = [
  { slug: "learning-tajweed", topic: "tajweed", path: "/courses/tajweed", title: "Online Tajweed classes", course: "quran-nazara", audience: "Recitation" },
  { slug: "learning-quran-for-kids", topic: "quran-for-kids", path: "/learn/quran-for-kids", title: "Online Quran classes for kids", course: "noorani-qaida", audience: "Parents" },
  { slug: "learning-quran-for-adults", topic: "quran-for-adults", path: "/learn/quran-for-adults", title: "Online Quran classes for adults", course: "noorani-qaida", audience: "Adults" },
  { slug: "learning-islamic-studies-for-kids", topic: "islamic-studies-for-kids", path: "/learn/islamic-studies-for-kids", title: "Online Islamic studies for kids", course: "hadith-translation", audience: "Parents" },
  { slug: "learning-female-quran-teacher", topic: "female-quran-teacher", path: "/learn/female-quran-teacher", title: "Online Quran classes with a female teacher", course: "quran-nazara", audience: "Sisters & families" },
  { slug: "learning-quran-for-reverts", topic: "quran-for-reverts", path: "/learn/quran-for-reverts", title: "Quran classes for reverts and new Muslims", course: "noorani-qaida", audience: "New Muslims" },
];
export const guideForSlug = (slug) => LEARNING_GUIDES.find((guide) => guide.slug === slug);
