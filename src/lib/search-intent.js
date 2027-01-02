// Original, offering-matched topics. Query demand and ranking positions are unverified.
export const SEARCH_INTENTS = {
  // 2 Jan 2027: Search Console showed the home page for "online quran classes" (position 19) and hardly for "learn quran
  // online" (2 impressions, position 68), which /blog/how-to-learn-quran-online answers. The home page takes the head term.
  "/": {
    "phrase": "online Quran classes",
    "heading": "Live one-to-one online Quran classes",
    "intro": "Online Quran classes with a teacher of your own. Start with the Arabic letters, work on your reading or begin to memorise."
  },
  "/learn/quran-for-kids": {
    "phrase": "online Quran classes for kids",
    "heading": "One teacher, one child",
    "intro": "In our online Quran classes for kids nobody waits for a turn. The teacher hears every letter, and you can sit beside your child. Come along to the trial and see how it goes."
  },
  "/learn/female-quran-teacher": {
    "phrase": "online Quran classes with a female teacher",
    "heading": "Find a female Quran teacher online",
    "intro": "Our online Quran classes with a female teacher are one-to-one, for sisters, girls and young children. Choose “Female teacher” when you book, and the coordinator tells you who is available at your hour and in your language."
  },
  "/learn/quran-for-reverts": {
    "phrase": "Quran classes for reverts",
    "heading": "Learn the Quran as a new Muslim",
    "intro": "You don’t need any Arabic to begin. Learn the letters with a teacher, study the meaning in English and ask whatever you like. In our Quran classes for reverts nobody expects you to know anything already."
  },
  "/learn/quran-for-adults": {
    "phrase": "online Quran classes for adults",
    "heading": "Learn Quran online as an adult",
    "intro": "In our online Quran classes for adults you read to one teacher, and nobody else hears you. Say in one sentence what you can do today, and the lessons start from there."
  },
  "/courses/noorani-qaida": {
    "phrase": "learn Noorani Qaida online",
    "heading": "Learn Noorani Qaida online",
    "intro": "Start by saying Arabic letters and short vowels aloud. Your teacher helps you hear the difference between sounds before you move on to joined words."
  },
  "/courses/quran-nazara": {
    "phrase": "online Quran reading with Tajweed",
    "heading": "Online Quran reading with Tajweed",
    "intro": "You read aloud and your teacher listens. The Tajweed rules come up in the lines you are reading, and you read them again once a mistake is put right."
  },
  "/courses/hifz-quran": {
    "phrase": "online Quran memorization",
    "heading": "Online Quran memorization",
    "intro": "Decide with your teacher how much to memorise each week and what to revise. Start with a routine you can keep between lessons."
  },
  "/courses/arabic-language": {
    "phrase": "learn Quranic Arabic online",
    "heading": "Learn Quranic Arabic online",
    "intro": "Learn the words and sentence patterns that come up again and again in the Quran. Tell your teacher what you already recognise and start from there."
  },
  "/courses/quran-translation": {
    "phrase": "online Quran translation and Tafseer",
    "heading": "Online Quran translation and Tafseer",
    "intro": "Read the verses in English with a teacher, stop where something is unclear, and see what the Tafseer says about it."
  },
  "/teachers": {
    "phrase": "female Quran teacher online",
    "heading": "Meet our online Quran teachers",
    "intro": "Read the profiles to see what each teacher teaches and which languages they use. If you’d prefer a female Quran teacher online, let Admissions know so they can check availability for your course and time."
  },
  "/locations/united-arab-emirates": {
    "phrase": "online Quran classes in the UAE",
    "heading": "Online Quran classes in the UAE",
    "description": "Live one-to-one online Quran classes in the UAE for children and adults. Compare courses, arrange lessons in Gulf Standard Time and ask for an AED quote.",
    "intro": "Our online Quran classes in the UAE are live and one-to-one, for children and adults in Dubai, Abu Dhabi, Sharjah and every other emirate. Pick an hour after school or work, in Gulf Standard Time. Start with Noorani Qaida, work on Tajweed or memorise, and see the fees in AED."
  },
  "/locations/united-kingdom": {
    "phrase": "online Quran classes in the UK",
    "heading": "Online Quran classes in the UK",
    "description": "Live one-to-one online Quran classes in the UK for children and adults. Plan around GMT or BST, compare courses and ask for a written GBP fee quote.",
    "intro": "Learn Quran online in the UK with a teacher who listens to your recitation. Our online Quran classes in the UK are live and one-to-one, for children and adults. Start with Noorani Qaida, work on Tajweed or plan Hifz, at an hour that suits you in UK time and with fees shown in pounds."
  },
  "/locations/canada": {
    "phrase": "online Quran classes in Canada",
    "heading": "Online Quran classes in Canada",
    "intro": "Our online Quran classes in Canada are live and one-to-one, for children and adults. Tell us your city and we plan the lesson in your own time zone, from St. John’s to Vancouver. Fees are quoted in USD, so check what your card provider would charge in Canadian dollars."
  },
  "/locations/australia": {
    "phrase": "online Quran classes in Australia",
    "heading": "Online Quran classes in Australia",
    "description": "Live one-to-one online Quran classes in Australia for kids and adults. Pick an hour in your own city, see the approximate fees in AUD and try 3 days free.",
    "intro": "Our online Quran classes in Australia are live and one-to-one, at a time after school or work. Choose Sydney, Melbourne, Brisbane, Adelaide or Perth and the planner allows for daylight saving on your date. Compare estimated fees in AUD, then request a trial."
  },
  "/locations/united-states": {
    "phrase": "online Quran classes in the USA",
    "heading": "Online Quran classes in the USA",
    "description": "Live one-to-one online Quran classes in the USA for kids and adults. See the monthly fees in USD and choose a lesson hour in your own time zone.",
    "intro": "Find online Quran classes in the USA with live one-to-one lessons from home. See the monthly fees in US dollars, then pick an hour after school or work in Eastern, Central, Mountain or Pacific time."
  },
  "/courses/hadith-translation": {"phrase": "online Hadith translation classes", "heading": "Online Hadith translation classes", "intro": "Read Hadith from al-Bukhari, Muslim and Riyad as-Salihin with a teacher, in English. Younger learners begin with Wudu, Salah and the daily duas."},
  "/courses/tajweed": {"phrase": "learn Tajweed online", "heading": "Learn Tajweed online, one correction at a time", "intro": "You recite, a teacher listens, and one mistake at a time is put right. In the 3-day free trial the teacher hears you read and tells you where to start. Only the Weekend plan is excluded."},
  "/learn/islamic-studies-for-kids": {"phrase": "Islamic studies for kids", "heading": "Wudu, Salah, duas and stories", "intro": "Islamic studies for kids, taught one-to-one in English: the practical things first, then the stories of the Prophets and good manners."},
  "/courses": {"phrase": "online Quran courses", "heading": "Online Quran courses for children and adults", "intro": "Six courses, from the first Arabic letters to Hifz. Pick the one that matches what you can read today."},
  "/learn": {"phrase": "Quran learning guides", "heading": "Quran learning guides for families and adults", "intro": "Where to begin with the letters, with a child, as an adult or with Tajweed."},
  "/pricing": {"phrase": "online Quran class fees", "heading": "Online Quran class fees and packages", "intro": "What a month costs for two, three or four lessons a week."},
  "/free-trial": {"phrase": "free online Quran trial", "heading": "Request a free online Quran trial", "intro": "Three days of live one-to-one lessons, at an hour that suits you."},
  "/contact": {"phrase": "contact Online Quran College", "heading": "Contact Online Quran College", "intro": "Ask about a course, a teacher, the fees or a lesson time."},
  "/faq": {"phrase": "questions about online Quran classes", "heading": "Questions about online Quran classes", "intro": "The trial, the teachers, lesson times, payment and missed classes."},
  "/locations": {"phrase": "online Quran classes by country", "heading": "Online Quran classes by country", "intro": "Choose your country to see lesson hours on your own clock and what the fees look like."},
  "/blog": {"phrase": "Quran learning articles", "heading": "Quran learning articles for learners and parents", "intro": "Letters, rules and practice plans, for families and for adults learning on their own."}
};
