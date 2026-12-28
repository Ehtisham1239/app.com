// Short, direct answers for the learning guides (shown on the page and as FAQPage data).
// Same rule as the course FAQs: state only what is true for every learner; no promised
// timelines, prices or results. Each answer opens with the direct answer for AI/search snippets.
export const GUIDE_FAQS = {
  tajweed: [
    ["What is Tajweed?", "Tajweed is the set of rules for pronouncing the Quran correctly: where each letter is produced, its qualities, and rules such as lengthening and merging. It is learned by listening to a teacher, reciting, and correcting one point at a time."],
    ["Can I learn Tajweed online?", "Yes. In a live one-to-one lesson the teacher hears every letter you recite and corrects it straight away, which is how Tajweed is usually taught. A clear microphone and a quiet room help the teacher hear small differences."],
    ["Do I need to finish Noorani Qaida before Tajweed?", "Not always. If you can already read Arabic letters and join them, the teacher may start you on Quran reading with Tajweed. If letters or joining are unsure, Noorani Qaida comes first. The 3-day free trial is used to check the starting point."],
    ["How long does it take to learn Tajweed?", "It depends on your starting level, how many lessons a week you take and how much you practise between them. The teacher sets the next rule to practise each lesson and reviews progress with you rather than promising a fixed finish date."],
  ],
  "quran-for-kids": [
    ["What age can a child start online Quran classes?", "Usually from about 4½ to 5 years old, once they can sit with a teacher for a short lesson and follow simple instructions. The teacher sees in the trial whether your child is ready, and it helps a young child to have a parent beside them."],
    ["Should my child start with Noorani Qaida?", "Yes, if the Arabic letters are new or your child can’t join them yet. Noorani Qaida teaches the letters, their sounds and how they join. A child who already reads can go to Quran reading with Tajweed once the teacher has heard them."],
    ["How long is one lesson for a child?", "30 minutes, with a teacher for your child alone. Two lessons a week are a good start for most children, and there are plans with three and four."],
    ["How can parents help between lessons?", "Ask the teacher for one page and one correction to practise. Keep it short, do it on most days and listen while your child reads it back to you. If something was hard, tell the teacher at the next lesson."],
  ],
  "quran-for-adults": [
    ["Is it too late to learn Quran as an adult?", "No. Adults can start from the first letters with Noorani Qaida or return after a long break. Lessons are one-to-one and go at your pace, and you can ask for a female teacher if you prefer."],
    ["Where should an adult beginner start?", "If you cannot yet read Arabic letters, start with Noorani Qaida. If you can read but are unsure of rules, start with Quran reading with Tajweed. In the 3-day free trial the teacher hears you read and tells you which it should be."],
    ["How much time do adult learners need each week?", "Two to four lessons of 30 minutes, depending on the plan you choose, and a short practice in between. Ten minutes on most days usually helps more than one long session at the weekend."],
    ["Do adults and children share a class?", "No. Every lesson is one-to-one, so you are the only learner in it. If your children learn with us as well, each of you has a lesson of your own."],
  ],
  "female-quran-teacher": [
    ["Can I choose a female Quran teacher?", "Yes. Choose “Female teacher” on the free-trial form. The coordinator tells you who is available for your course, your language and your hour before any lesson is booked."],
    ["Are online lessons with a female teacher one-to-one?", "Yes. Every lesson is live and one-to-one, so there are no other students in the class. A parent can sit beside a young child, and it is worth telling us beforehand who will be in the room."],
    ["Can a mother and her children learn with the same teacher?", "Often, but it depends on her timetable. Each of you has a separate lesson, and the coordinator checks whether the same teacher is free at hours that suit all of you. Tell us which hours are possible for each person."],
  ],
  "quran-for-reverts": [
    ["I am a new Muslim with no Arabic. Where do I start?", "With Noorani Qaida, which teaches the Arabic letters, their sounds and how they join. The teacher goes at your pace, and you can add Quran translation lessons whenever you want to study the meaning."],
    ["Can I learn about the Quran before I can read Arabic?", "Yes. Quran translation lessons explain meaning in a language you understand. To recite the Quran itself, learning to read the Arabic letters with a teacher is the usual first step."],
    ["Can I ask for a female or male teacher?", "Yes. Say so on the free-trial form, and tell us which language you follow best. The coordinator checks who is available and tells you who your teacher will be before lessons begin."],
  ],
  "islamic-studies-for-kids": [
    ["What do Islamic studies classes for children cover?", "The steps of Wudu and Salah, daily duas, stories of the Prophets, good manners and, for older children, Hadith with an English translation. Tell the coordinator your child’s age and ask which topics come first."],
    ["Can Islamic studies be taken alongside Quran reading?", "Yes. They are separate courses, so a child can take both. Talk to the coordinator about the week first, so that it does not become too much for a child who also has school and homework."],
  ],
};

export function guideFaqs(topic) {
  return (GUIDE_FAQS[topic] || []).map(([question, answer], i) => ({ id: `guide-${topic}-${i}`, question, answer }));
}
