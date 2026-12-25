export const UK_CITY_BOOKING_TIPS = {
  london: "If a parent and child join from different places, choose a UK time when both can be available and share the same lesson link once Admissions confirms it.",
  birmingham: "If the learner has after-school activities, suggest one regular weekday and a backup. Include the date and UK time for the first lesson.",
  manchester: "If siblings share a laptop, ask for separate lesson times with a short gap. Tell Admissions what each child can read so the teacher can plan both trials.",
  leeds: "If you study around university or work, share two times you can keep each week. Tell the teacher if you are starting with Arabic letters or returning to recitation.",
  glasgow: "If the first lesson falls in a school holiday, also share a time that will work once school resumes. Ask Admissions to confirm both times on the UK clock.",
  bradford: "If an adult learner works shifts, propose two dates and times and ask what happens when a lesson needs moving. Confirm the rescheduling terms before enrolling.",
  leicester: "If you are unsure whether to choose Noorani Qaida or Tajweed, say what the learner can read now. Ask the teacher to listen to a short sample during the trial.",
  wolverhampton: "If lessons need to fit around the school run, propose a time that still works on your busiest weekday and ask Admissions to confirm it on the UK clock.",
};

// City guidance with its own wording and questions. Classes are online: no local office or branch is claimed.
export const UK_CITY_GUIDES = {
  wolverhampton: {
    title: "Quran classes for Wolverhampton families, taught live online",
    intro: "If you are searching for Quran classes in Wolverhampton or Quran classes near me, these lessons happen at home: one learner and one teacher on a live video call, with no travel across the city.",
    sections: [
      { title: "Quran classes for kids", text: "Young learners usually begin with Arabic letters and Noorani Qaida (from age 4½). A child who already reads can ask about Quran reading with Tajweed. A parent can join the trial and hear how the teacher corrects mistakes.", href: "/courses/noorani-qaida", label: "See the Noorani Qaida course" },
      { title: "Female Quran teacher online", text: "You can ask for a female teacher for a daughter, a son or yourself. Add the request to the trial form; Admissions confirms availability for the course and time before you enrol.", href: "/learn/female-quran-teacher", label: "Read about requesting a female teacher" },
      { title: "Tajweed, Hifz and adults", text: "Adults and older children can work on recitation with Tajweed or plan Hifz with regular revision. Say what you can read today so the teacher can suggest a starting point.", href: "/courses/hifz-quran", label: "See the Hifz course" },
    ],
    faqs: [
      { question: "Are there Quran classes near me in Wolverhampton?", answer: "Lessons are live and online, so a learner in Wolverhampton joins from home. There is no classroom to travel to." },
      { question: "Can my child have a female Quran teacher online?", answer: "You can request one on the trial form. Admissions confirms whether a female teacher is available for your course and preferred UK time." },
    ],
  },
};

// Country-specific guidance for online learners. Fees, offers and teacher availability are coordinator-confirmed.
// Sources marked `business` are rules the college itself follows (advertising, spam, licensing).
// They stay on record here and in llms.txt, but the country pages show families only the useful ones.
export const familySources = (guide) => guide.sources.filter((source) => !source.business);
export const MARKET_GUIDES = {
  "united-kingdom": {
    updatedAt: "2026-12-25",
    title: "Planning online Quran lessons around UK family life",
    sections: [
      { title: "Plan around UK local time", text: "Give Admissions your preferred weekday and a time in the UK, then use the lesson planner to check the date. The UK switches between GMT and British Summer Time. If Tuesday at 5 p.m. works after school, ask the coordinator to check that it can stay at 5 p.m. UK time when clocks change.", path: "/free-trial?country=United+Kingdom&currency=GBP", link: "Request a trial in UK time" },
      { title: "Choose a learning pathway", text: "Children can begin with Arabic letters and Noorani Qaida or continue with Quran reading and Tajweed. Adults can explain their current reading level and learning goals. Ask for the written GBP fee, lesson duration, weekly frequency, teacher preference and rescheduling terms before enrolling.", path: "/courses", link: "Compare Quran courses" },
      { title: "Can siblings take lessons with the same academy?", text: "Yes. Share each child’s starting level and choose separate lesson times if they share a device. Ask Admissions to confirm a timetable around school pickup, homework and any other activities, and to list each learner’s fee in GBP.", path: "/blog/family-quran-learning-multiple-children", link: "Plan Quran lessons for siblings" },
      { title: "What should I share when booking for a child?", text: "A parent or guardian should send the request and use their own contact details. Share what the child can currently read, the local times that work and any teacher or teaching-language preference.", path: "/privacy-policy", link: "Read the privacy policy" }
    ],
    sources: [
      { name: "GOV.UK: when the clocks change", url: "https://www.gov.uk/when-do-the-clocks-change" },
      { name: "GOV.UK: school term and holiday dates", url: "https://www.gov.uk/school-term-holiday-dates" },
      { name: "ICO: direct marketing and PECR", url: "https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/", business: true },
      { name: "ICO: marketing to children", url: "https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/childrens-information/children-and-the-uk-gdpr/can-we-use-children-s-personal-information-for-direct-marketing-purposes/", business: true },
      { name: "ICO: cookies and similar technologies", url: "https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/guide-to-pecr/cookies-and-similar-technologies/", business: true },
      { name: "ASA/CAP: testimonials and endorsements", url: "https://www.asa.org.uk/advice-online/testimonials-and-endorsements.html", business: true }
    ]
  },
  "united-states": {
    updatedAt: "2026-12-25",
    title: "Planning online Quran lessons across US time zones",
    sections: [
      { title: "Choose your city and actual lesson date", text: "The United States spans multiple time zones. Most locations observe daylight saving time, while Hawaii and most of Arizona do not; local exceptions also exist. Send the learner’s city, a date and two times that could work. If a parent joins the first lesson from another time zone, share the same calendar invitation after Admissions confirms the slot.", path: "/free-trial?country=United+States&currency=USD", link: "Discuss a US lesson time" },
      { title: "Select the right course and teacher", text: "Share the learner's current reading level and whether the goal is Noorani Qaida, Quran reading with Tajweed, Hifz with revision, Arabic or translation. You may request a male or female teacher and preferred lesson window; the team confirms availability before enrolment. Confirm the written USD fee and rescheduling terms.", path: "/courses", link: "Compare Quran courses" },
      { title: "What should a parent check in the first trial?", text: "Listen for one example of a correction your child understands and can repeat. Ask the teacher for one short practice task and for a clear starting point, such as recognising Arabic letters or reading a short passage with feedback.", path: "/blog/prepare-child-first-online-quran-trial", link: "Prepare for your child’s first trial" },
      { title: "How do Houston families plan a trial in Central Time?", text: "Use Houston’s local Central Time and give Admissions the date as well as the time. If your preferred slot is Wednesday at 5 p.m., ask whether future lessons can stay at 5 p.m. on the Houston clock when daylight saving changes.", path: "/locations/united-states/houston", link: "See Houston course and time options" }
    ],
    sources: [
      { name: "US Department of Transportation: daylight saving time", url: "https://www.transportation.gov/regulations/daylight-saving-time" },
      { name: "FTC: COPPA frequently asked questions", url: "https://www.ftc.gov/business-guidance/resources/complying-coppa-frequently-asked-questions", business: true },
      { name: "FTC: CAN-SPAM compliance guide", url: "https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business", business: true }
    ]
  },
  canada: {
    updatedAt: "2026-12-25",
    title: "Planning online Quran lessons across Canadian time zones",
    sections: [
      { title: "Use the learner's province, city and date", text: "Canada spans several time zones and daylight-saving rules vary by province and territory. If the learner is in Vancouver and a parent joins from Toronto, start with the Vancouver date and time. Confirm the time on both devices before the lesson.", path: "/free-trial?country=Canada&currency=USD", link: "Discuss a Canadian lesson time" },
      { title: "Confirm course fit and fees", text: "Explain whether the learner is beginning with Arabic letters, improving Quran reading and Tajweed, memorising with revision, or studying Arabic and translation. Ask which teacher and teaching language can be accommodated, then obtain the written fee (quoted in USD), lesson frequency and rescheduling terms before enrolling.", path: "/courses", link: "Compare Quran courses" },
      { title: "What happens in an online Tajweed lesson?", text: "The teacher listens to a short passage, demonstrates a sound or recitation rule, and hears the learner try it again. Ask for one clear correction and one short passage to practise before the next class.", path: "/blog/tajweed-practice-with-feedback", link: "See how Tajweed feedback works" },
      { title: "How do I compare a Canadian class fee?", text: "Ask for the total monthly fee in USD, the number of lessons it covers and what happens if a lesson needs to move. Check with your payment provider for the CAD amount or any exchange fee before enrolling.", path: "/pricing?currency=USD", link: "Compare published USD packages" }
    ],
    sources: [
      { name: "National Research Council: Canada's official time and time zones", url: "https://www.cnrc.canada.ca/en/certifications-evaluations-standards/canadas-official-time/time-zones-daylight-saving-time" },
      { name: "Government of British Columbia: year-round Pacific time", url: "https://www2.gov.bc.ca/gov/content/governments/celebrating-british-columbia/daylight-saving-time" },
      { name: "Government of Alberta: new time system", url: "https://www.alberta.ca/albertas-new-time-system-abt" },
      { name: "Government of Manitoba: time change", url: "https://www.gov.mb.ca/timechange/" },
      { name: "CRTC: CASL Act, regulations and guidelines", url: "https://crtc.gc.ca/eng/internet/anti/reg.htm", business: true },
      { name: "CRTC: CASL frequently asked questions", url: "https://crtc.gc.ca/eng/com500/faq500.htm", business: true },
      { name: "Office of the Privacy Commissioner: meaningful consent", url: "https://www.priv.gc.ca/en/privacy-topics/privacy-for-businesses/appropriate-handling-of-personal-information/collecting-personal-information-and-consent/consent/gl_omc_201805/", business: true },
      { name: "Office of the Privacy Commissioner: children's privacy code", url: "https://www.priv.gc.ca/en/privacy-topics/privacy-for-businesses/protection-of-children-for-businesses/childrens-privacy-code/children-code-final-report-2026/", business: true }
    ]
  },
  australia: {
    updatedAt: "2026-12-25",
    title: "Planning online Quran lessons across Australian time zones",
    sections: [
      { title: "Choose your state, city and lesson date", text: "Australian states and territories do not all follow the same daylight-saving rules. Sydney, Melbourne and Adelaide can change seasonal offsets, while Brisbane, Perth and Darwin do not observe daylight saving. If the trial is during a school holiday, also share a regular term-time slot. Check the date in the planner before asking Admissions to confirm it.", path: "/free-trial?country=Australia&currency=AUD", link: "Discuss an Australian lesson time" },
      { title: "Arrange online Quran classes from Perth", text: "For a child in Perth, suggest an after-school time in Perth local time. Adults can suggest a slot around work. Western Australia stays on AWST (UTC+8) all year, so use Perth in the planner when comparing times with a teacher. Share whether the learner is starting with Noorani Qaida, working on Tajweed or planning Hifz. The coordinator confirms availability and fees in AUD.", path: "/free-trial?country=Australia&currency=AUD&city=Perth", link: "Request a free trial from Perth" },
      { title: "Fit learning around school and family routines", text: "Tell Admissions whether an after-school, evening or weekend slot is preferred and whether a parent will support the learner during the trial. Explain the learner's current reading level and goals, then confirm the AUD fee, weekly frequency, lesson duration and rescheduling terms in writing.", path: "/courses", link: "Compare Quran courses" },
      { title: "What should I ask an online Quran teacher?", text: "Ask the teacher to listen to a short reading sample, show one correction and explain what to practise next. Tell Admissions when the learner is free in their Australian city and whether they need a particular teaching language.", path: "/blog/quran-teacher-online-in-australia", link: "Compare online Quran teachers in Australia" },
      { title: "What should the AUD fee quote include?", text: "Confirm the currency you will pay in, the monthly total, the length and frequency of lessons, and the rescheduling terms. Ask whether your chosen package includes a free trial before enrolling.", path: "/pricing?currency=AUD", link: "Compare packages in AUD" }
    ],
    sources: [
      { name: "Fair Work Ombudsman: daylight saving in Australia", url: "https://www.fairwork.gov.au/tools-and-resources/library/K600489_Daylight-saving-in-Australia" },
      { name: "ACMA: avoid sending spam", url: "https://www.acma.gov.au/avoid-sending-spam", business: true },
      { name: "ACMA: email and SMS unsubscribe rules", url: "https://www.acma.gov.au/sites/default/files/2024-05/Fact%20sheet%20-%20email%20and%20SMS%20unsubscribe%20rules.pdf", business: true },
      { name: "ACCC: false or misleading claims", url: "https://www.accc.gov.au/consumers/advertising-and-promotions/false-or-misleading-claims", business: true },
      { name: "ACCC: online reviews", url: "https://www.accc.gov.au/consumers/advertising-and-promotions/online-reviews-for-product-and-services", business: true },
      { name: "ACCC: buying online from overseas businesses", url: "https://www.accc.gov.au/consumers/buying-products-and-services/buying-online" }
    ]
  },
  "united-arab-emirates": {
    updatedAt: "2026-12-25",
    title: "Planning online Quran lessons across the UAE",
    sections: [
      { title: "Choose your emirate and Gulf Standard Time", text: "Dubai, Abu Dhabi, Sharjah, Ajman, Ras Al Khaimah, Fujairah and Umm Al Quwain use Asia/Dubai time (UTC+4). Share a realistic window around school, work and family commitments; the coordinator confirms teacher availability and the final recurring timetable.", path: "/free-trial?country=United+Arab+Emirates&currency=AED", link: "Discuss a UAE lesson time" },
      { title: "Choose a course and confirm AED fees", text: "Tell the team whether the learner is starting with Noorani Qaida, improving Quran reading and Tajweed, memorising with revision, or studying Arabic and translation. Ask for the written AED package, lesson duration, weekly frequency, payment and rescheduling terms before enrolling. A free-trial request does not guarantee a particular teacher or slot.", path: "/courses", link: "Compare Quran courses" },
      { title: "Can adults start Tajweed classes in the UAE?", text: "Yes. Lessons take place live online from home. Tell Admissions which Arabic letters or short passages you can read. A teacher can listen to a short sample and suggest the next step. If you are new to the script, ask about starting with Noorani Qaida.", path: "/blog/online-tajweed-classes-adults-uae", link: "Explore online Tajweed for UAE adults" },
      { title: "How can a child fit Hifz around the school week?", text: "Tell Admissions when school and activities finish in Gulf Standard Time. Ask how new memorisation and revision will fit into the same week, and start with a practice routine your child can keep on school days.", path: "/blog/online-hifz-classes-uae-routine", link: "Plan a UAE Hifz routine" }
    ],
    sources: [
      { name: "UAE Ministry of Education: school calendar for 2026-2027 and the two years after", url: "https://www.moe.gov.ae/En/MediaCenter/News/Pages/MOE-announces-the-academic-calendar-for-the-next-3-years.aspx" },
      { name: "UAE Government: licensing private educational institutes", url: "https://u.ae/en/information-and-services/education/licensing-private-educational-institutes", business: true },
      { name: "Abu Dhabi Department of Economic Development: licensing requirements", url: "https://www.added.gov.ae/en/set-up/establish-your-business/licensing-requirements", business: true },
      { name: "UAE Government: National Economic Register", url: "https://u.ae/en/information-and-services/business/important-digital-services/national-economic-register", business: true },
      { name: "UAE Media Council: Advertiser Permit", url: "https://uaemc.gov.ae/en/guidelines/", business: true },
      { name: "Google Business Profile: eligibility", url: "https://support.google.com/business/answer/13763036?hl=en", business: true }
    ]
  }
};

// One published planning article per primary market, linked visibly from its country hub.
// Slugs must exist as published CMS blog posts (checked 3 Nov 2026; USA guide 11 Nov 2026).
export const MARKET_ARTICLES = {
  "united-kingdom": { path: "/blog/online-quran-class-fees-uk-comparison", label: "Compare online Quran class fees in the UK" },
  "united-states": { path: "/blog/online-quran-lessons-usa-time-zones", label: "Planning lessons across US time zones" },
  canada: { path: "/blog/online-quran-lessons-canada-time-zones", label: "Planning lessons across Canadian time zones" },
  australia: { path: "/blog/quran-lessons-australia-time-zones", label: "Planning lessons across Australian time zones" },
  "united-arab-emirates": { path: "/blog/online-quran-lessons-uae-families", label: "Online Quran lessons for UAE families" },
};
