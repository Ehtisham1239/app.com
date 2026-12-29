// "Tap all the letters" for the guides to one group of letters. Names and reasons come from makharij.js, which is tested against
// the rules in tajweed.js, so the test and the guide cannot disagree.
import { LETTERS, letterFacts } from "../makharij.js";

/** The 28 letters as buttons. The alif is left out: it is a vowel sign or carries a hamza, and none of these rules asks about it. */
export const TEST_LETTERS = LETTERS.filter(({ letter }) => letter !== "ا").map(({ letter, name }) => ({ letter, name }));

const AFTER_NOON = "After a noon at rest or a tanween";
const MIXED = { href: "/blog/noon-sakinah-and-tanween-rules#test-yourself", label: "Now mix all four noon rules" };
export const LETTER_TESTS = {
  ikhfa: { letters: "تثجدذزسشصضطظفقك", task: "Tap every letter that hides a noon standing before it.", about: AFTER_NOON, next: MIXED },
  izhar: { letters: "ءهعحغخ", task: "Tap every letter before which the noon stays clear.", about: AFTER_NOON, next: MIXED },
  idgham: { letters: "يرملون", task: "Tap every letter that a noon merges into.", about: AFTER_NOON, next: MIXED },
  qalqalah: { letters: "قطبجد", task: "Tap every letter that echoes when it has a sukoon.", about: "With a sukoon", otherwise: "It does not echo.", next: { href: "/blog/heavy-letters-in-arabic#test-yourself", label: "Next: the seven heavy letters" } },
  heavy: { letters: "خصضغطقظ", task: "Tap every letter that is always heavy.", about: "Heavy or light", next: { href: "/blog/qalqalah-letters#test-yourself", label: "Next: the five letters that echo" } },
  sun: { letters: "تثدذرزسشصضطظلن", task: "Tap every letter that silences the l of al-.", about: "After al-", next: { href: "/blog/heavy-letters-in-arabic#test-yourself", label: "Next: the seven heavy letters" } },
};

/** Does the letter belong to the group, and what does it do? */
export function letterAnswer(set, letter) {
  const test = LETTER_TESTS[set], fact = letterFacts(letter).find(({ label }) => label === test.about);
  return { right: test.letters.includes(letter), why: fact?.text ?? test.otherwise };
}
