// What the trial form writes in the notes of a request. Admissions reads them in the email and in the admin panel, and the
// CRM takes the package from the first line (PACKAGE_NOTE in src/lib/server/highlevel-trial.js), so the package stays on top.
const TEACHER_CHOICES = ["Female teacher", "Male teacher", "No preference"];

export function trialNotes({ plan, teacher, words = "", preferences = "", teacherChoice } = {}) {
  return [
    plan ? `Package of interest: ${plan}` : "",
    teacher ? `Teacher asked for: ${teacher}. Availability to be confirmed.` : "",
    words.trim(),
    preferences,
    TEACHER_CHOICES.includes(teacherChoice) ? `Teacher preference: ${teacherChoice}. Availability to be confirmed.` : "",
  ].filter(Boolean).join("\n");
}
