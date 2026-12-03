// The careers page saves applications as contact messages with this subject
// (src/app/(site)/careers/page.jsx). They belong to the hiring funnel, not to
// student admissions, so CRM sync routes them separately.
export const CAREERS_SUBJECT = "Careers & Opportunities";

export function isCareersLead(lead) {
  return lead?.lead_type === "contact" && typeof lead.subject === "string" && lead.subject.trim() === CAREERS_SUBJECT;
}

// HighLevel form key for a saved contact message: careers applications get
// their own tags and never enter the Student Acquisition workflow.
export function contactFormKey(lead) {
  return isCareersLead(lead) ? "careers" : "contact";
}
