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
    title: "Fitting Quran lessons around UK family life",
    sections: [
      { title: "The same hour when the clocks change", text: "Give us the day and the time in the UK, say Tuesday at 5 p.m. after school. The UK moves between GMT and British Summer Time, and you will want the lesson at 5 p.m. on both sides of the change. Ask the coordinator to agree it that way from the start.", path: "/free-trial?country=United+Kingdom&currency=GBP", link: "Register for a trial in UK time" },
      { title: "Which course to start with", text: "Children usually begin with the Arabic letters and Noorani Qaida, then go on to Quran reading with Tajweed. Adults start wherever they are, even at the first letter. The coordinator confirms the monthly fee in pounds before you enrol.", path: "/courses", link: "Compare Quran courses" },
      { title: "Can siblings take lessons with the same academy?", text: "Yes. Each child has their own lesson, because brothers and sisters seldom read at the same level. If they share a laptop, book the lessons one after the other with a few minutes between. The sibling discount is on the fees page.", path: "/blog/family-quran-learning-multiple-children", link: "Plan Quran lessons for siblings" },
      { title: "What should I share when booking for a child?", text: "Fill in the form yourself, with your own email or phone number. Tell us what your child can read, which hours work after school, which language they follow best and whether you would like a female teacher.", path: "/privacy-policy", link: "Read the privacy policy" }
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
    title: "Quran lessons across US time zones",
    sections: [
      { title: "Give us your city and a date", text: "Six o’clock in New York is three o’clock in Los Angeles, and Hawaii and most of Arizona don’t change their clocks at all. So send us the learner’s city, a date and two times that would work. If you join the first lesson from another state, go by the learner’s clock.", path: "/free-trial?country=United+States&currency=USD", link: "Register for a trial in your US time zone" },
      { title: "The course and the teacher", text: "Tell us what the learner can read now and what you are hoping for: the letters with Noorani Qaida, reading with Tajweed, Hifz, Arabic or translation. You can ask for a female teacher. We check who is available at your hour, and you know the teacher and the monthly fee in USD before you enrol.", path: "/courses", link: "Compare Quran courses" },
      { title: "What should a parent check in the first trial?", text: "Listen for one mistake that your child understands and then puts right. Afterwards, ask the teacher where they would start and what to practise this week. You should come away knowing both.", path: "/blog/prepare-child-first-online-quran-trial", link: "Prepare for your child’s first trial" },
      { title: "How do Houston families plan a trial in Central Time?", text: "Go by the clock in Houston, and give us the date as well as the time. If Wednesday at 5 p.m. suits you, say that you want it to stay at 5 p.m. after the clocks change, so nobody has to work it out again in March.", path: "/locations/united-states/houston", link: "Online Quran classes in Houston" }
    ],
    sources: [
      { name: "US Department of Transportation: daylight saving time", url: "https://www.transportation.gov/regulations/daylight-saving-time" },
      { name: "FTC: COPPA frequently asked questions", url: "https://www.ftc.gov/business-guidance/resources/complying-coppa-frequently-asked-questions", business: true },
      { name: "FTC: CAN-SPAM compliance guide", url: "https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business", business: true }
    ]
  },
  canada: {
    updatedAt: "2026-12-25",
    title: "Quran lessons across Canada’s time zones",
    sections: [
      { title: "Go by the learner’s city", text: "Canada has several time zones, and the rules for changing the clocks differ from one province to the next. If the learner is in Vancouver and you join from Toronto, book in Vancouver time and check the hour on both phones before the first lesson.", path: "/free-trial?country=Canada&currency=USD", link: "Register for a trial in your Canadian time zone" },
      { title: "The course and the fee", text: "Tell us whether the learner is starting with the letters, working on Tajweed, memorising, or studying Arabic or the meaning. We tell you which teacher is available and which language they explain in. Fees are quoted in USD, and the coordinator confirms yours before you enrol.", path: "/courses", link: "Compare Quran courses" },
      { title: "What happens in an online Tajweed lesson?", text: "You read a short passage. The teacher stops you, says the word or the sound correctly, and you read it again. By the end you should have one correction to remember and a few lines to practise before the next class.", path: "/blog/tajweed-practice-with-feedback", link: "See how Tajweed feedback works" },
      { title: "How do I compare a Canadian class fee?", text: "Ask for the monthly total in USD, how many lessons it covers and what happens when you have to move one. Then ask your bank or card provider what it charges to convert the payment from Canadian dollars.", path: "/pricing?currency=USD", link: "Compare published USD packages" }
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
    title: "Quran lessons across Australia’s time zones",
    sections: [
      { title: "Daylight saving depends on your state", text: "Sydney, Melbourne and Adelaide change their clocks. Brisbane, Perth and Darwin don’t, so Sydney and Brisbane are an hour apart all summer. The planner works it out for the date you choose. If your trial falls in the school holidays, tell us an hour that works in term time as well.", path: "/free-trial?country=Australia&currency=AUD", link: "Register for a trial in your Australian time zone" },
      { title: "Arrange online Quran classes from Perth", text: "Western Australia stays on AWST (UTC+8) all year, so your lesson hour in Perth never moves. For a child, suggest an hour after school; adults can choose one around work. Tell us whether the learner is starting with Noorani Qaida, working on Tajweed or memorising. The coordinator finds out which teacher is available and confirms the fee in AUD.", path: "/free-trial?country=Australia&currency=AUD&city=Perth", link: "Register for a free trial from Perth" },
      { title: "After school, evening or weekend", text: "Tell us which of them suits your family, what the learner can read now and whether a parent will sit in on the trial. Admissions replies with a teacher who is available at that hour and with the fee in AUD, so you can see both before you decide.", path: "/courses", link: "Compare Quran courses" },
      { title: "What should I ask an online Quran teacher?", text: "Read a few lines and see what the teacher does with the first mistake. Do you understand the correction, and can you do it yourself the second time? Then ask what you should practise next and which language the lessons are explained in.", path: "/blog/quran-teacher-online-in-australia", link: "Compare online Quran teachers in Australia" },
      { title: "What should the AUD fee quote include?", text: "The currency you will really pay in, the total for a month, how many lessons that covers and what happens when you have to move one. All our plans start with a free trial except the Weekend plan.", path: "/pricing?currency=AUD", link: "Compare packages in AUD" }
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
    title: "Quran lessons in the UAE",
    sections: [
      { title: "One clock for all seven emirates", text: "Dubai, Abu Dhabi, Sharjah, Ajman, Ras Al Khaimah, Fujairah and Umm Al Quwain are all on Gulf Standard Time (UTC+4), and the clocks never change. Once a lesson hour is agreed, it stays the same on your clock all year. Tell us which hours are realistic after school, work and family.", path: "/free-trial?country=United+Arab+Emirates&currency=AED", link: "Register for a trial in Gulf Standard Time" },
      { title: "The course and the fee in AED", text: "Tell us whether the learner is starting with Noorani Qaida, working on Tajweed, memorising, or studying Arabic or translation. The coordinator confirms the monthly fee in AED before you enrol. Sending the form does not book a teacher yet; we agree the teacher and the hour with you first.", path: "/courses", link: "Compare Quran courses" },
      { title: "Can adults start Tajweed classes in the UAE?", text: "Yes. Lessons are live and online, so you have them at home. Read the teacher a few lines, or say which letters you know, and they tell you where to start. If the script is new to you, that will be Noorani Qaida.", path: "/blog/online-tajweed-classes-adults-uae", link: "Explore online Tajweed for UAE adults" },
      { title: "How can a child fit Hifz around the school week?", text: "Start from the school timetable. Tell us when school and activities finish, and ask the teacher how much new memorisation and how much revision goes into one week. Choose an amount your child can still manage on a school night.", path: "/blog/online-hifz-classes-uae-routine", link: "Plan a UAE Hifz routine" }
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
  "united-states": { path: "/blog/online-quran-lessons-usa-time-zones", label: "Online Quran lessons in the USA: choosing a time in your zone" },
  canada: { path: "/blog/online-quran-lessons-canada-time-zones", label: "Online Quran lessons in Canada: time zones and clock changes" },
  australia: { path: "/blog/quran-lessons-australia-time-zones", label: "Online Quran lessons in Australia: time zones and clock changes" },
  "united-arab-emirates": { path: "/blog/online-quran-lessons-uae-families", label: "Online Quran lessons for UAE families" },
};
