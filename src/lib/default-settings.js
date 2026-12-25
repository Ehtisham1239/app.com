// Shared editable defaults without database loaders or the content snapshot.
import { REVIEWS_BUTTON_DEFAULTS } from "./reviews-button.js";
export const DEFAULT_SETTINGS = {
  "site.identity": {
    name: "Online Quran College",
    legal_name: "Online Quran College LTD",
    tagline: "Live one-to-one Quran lessons for children and adults, wherever you live.",
    established: "",
    description:
      "Live one-to-one online Quran, Tajweed, Hifz, Arabic and Islamic studies classes for children and adults, with teacher preferences and flexible timings. Teacher availability is confirmed before enrolment.",
  },
  "site.contact": {
    email: "info@onlinequrancollege.com",
    phone: "+44 7864 710821",
    whatsapp: "447864710821",
    location: "United Kingdom",
    hours: "Send enquiries anytime; coordinators confirm response times and available class slots",
  },
  "site.social": {
    facebook: "https://www.facebook.com/OnlineQuranCollegeLtdUK",
    x: "https://x.com/OnlineQuranClg",
    instagram: "https://www.instagram.com/online_quran_college",
    youtube: "",
    tiktok: "",
    trustpilot: "",
  },
  "site.hero": {
    title: "Learn the Quran online with live one-to-one classes",
    subtitle: "One teacher, one learner. Start with the Arabic letters, read with Tajweed or begin memorising, at an hour that suits your family.",
    primary_label: "Register for free",
    secondary_label: "Explore courses",
    badges: ["3-day free trial on eligible plans", "No card needed on eligible plans", "Teacher preference discussed", "Class times confirmed with admissions"],
  },
  "site.benefits": [
    { title: "Ask for a female teacher", text: "Say so on the trial form. Admissions tells you who is free at your hour before anything is arranged." },
    { title: "Lessons in English or Arabic", text: "Some teachers also teach in Urdu. Check the language with Admissions before you book." },
    { title: "Nothing to buy", text: "The Qaida or the mushaf is on your screen, and the teacher shares PDF copies for practice at home." },
    { title: "When a class has to move", text: "Tell us at least 4 hours before it starts and we arrange a make-up class within 30 days." },
    { title: "Brothers and sisters", text: "Ask about the sibling discount: each additional child pays less." },
    { title: "A certificate at the end", text: "Students receive one after finishing a course and its final assessment." },
  ],
  "site.steps": [
    { title: "Send the trial form", text: "Tell us the learner’s level, your city and the times that suit you." },
    { title: "Meet a teacher", text: "Admissions agrees a time with you and sends the class link. The Weekend plan has no free trial; every other plan does." },
    { title: "Pick a plan", text: "Choose the days and the number of lessons a week, and confirm the fee with the coordinator." },
  ],
  "site.announcement": { enabled: true, text: "3-day free trial on eligible plans. Weekend plan excluded. No card needed on eligible plans.", link_label: "Request a trial", link: "/free-trial" },
  "site.family_discount": {
    enabled: true,
    name: "Sibling Discount",
    percent: 15,
    applies_to: "each_additional_child",
    max_learners: 5,
    billing_period: "monthly",
    eligible_plan_ids: [
      "9f191bbd-42de-4fa6-8b34-613e60925d44",
      "cec03624-ecdf-4287-bc99-6c4fea2f813e",
      "7af44c20-9142-4502-a0a3-640a1fea0be7",
      "70b36488-a881-4499-8d49-026ddb17231f",
      "b7f3114c-e499-4621-a6e3-cd45062bb2b6",
      "a89c9944-595f-4599-8d49-026ddb17231f",
    ],
  },
  "site.reviews_button": { ...REVIEWS_BUTTON_DEFAULTS },
  "site.forms": {
    consent_version: "2026-10-13",
    consent_text:
      "I agree that Online Quran College may contact me by email, phone or WhatsApp about this request and store my details as described in the privacy policy.",
    trial_success: "JazakAllah khair! Your free-trial request is in. Our admissions team will contact you by WhatsApp or email to arrange your class.",
    contact_success: "Thank you — your message has reached our team. Our coordinator will review it and contact you using the details you provided.",
  },
  "site.chat": { enabled: true, widget_key: "BZrCMwoaC3UYn9OpkcSASivkWFYm5A0B" },
  "site.analytics": { enabled: true, ga4_measurement_id: "G-57TGPTDNT4", gtm_container_id: "GTM-W7CMZS53" },
  "site.seo": {
    title: "Online Quran College — Live 1-on-1 Online Quran Classes",
    description:
      "Learn Quran online with live one-to-one classes for children and adults. Explore Noorani Qaida, Tajweed, Hifz and Arabic, and request a 3-day trial on eligible plans.",
  },
};
