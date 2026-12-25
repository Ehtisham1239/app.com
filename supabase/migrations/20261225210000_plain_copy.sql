-- Owner, 25 Dec 2026: the site should read as if people wrote it. This migration rewrites the texts that still sounded
-- like a form letter: the About page, the learning guides, two US state pages, the six Quran courses and the questions.
-- Facts are unchanged, apart from two corrections: 145 hidden place pages told families to ask for fees in euros, francs or
-- other currencies the college does not quote (that paragraph goes, the pages stay), and the two state pages now carry
-- their own school dates and sunset times.
-- Every change applies only while the old sentence is still there, so nothing an editor has changed since is overwritten.

-- Home page headline and short lists
update public.settings set value = value || jsonb_build_object('title', 'Learn Quran online with live one-to-one classes')
where key = 'site.hero' and value->>'title' = 'Learn the Quran online with live one-to-one classes';

update public.settings set value = value || jsonb_build_object('badges', jsonb_build_array('3 days free on every plan except Weekend', 'No card needed'))
where key = 'site.hero' and value->'badges' = '["3-day free trial on eligible plans", "No card needed on eligible plans"]'::jsonb;

update public.settings set value = jsonb_set(value, '{description}', to_jsonb('Live one-to-one online classes in Quran reading, Tajweed, Hifz, Arabic and Islamic studies, for children and adults. You can ask for a female teacher and choose an hour on your own clock.'::text))
where key = 'site.identity' and value->>'description' like '%with teacher preferences and flexible timings. Teacher availability is confirmed before enrolment.';

update public.settings set value = jsonb_set(value, '{contact_success}', to_jsonb('Thank you. Your message has reached us, and a coordinator will reply by email or WhatsApp.'::text))
where key = 'site.forms' and value->>'contact_success' like '%Our coordinator will review it and contact you using the details you provided.';

update public.settings set value = value || jsonb_build_object('text', 'Three days of free lessons on every plan except Weekend. No card needed.')
where key = 'site.announcement' and value->>'text' like '3-day free trial on eligible plans%Weekend plan excluded. No card needed for eligible plans.';

update public.settings set value = value || jsonb_build_object('hours', 'We agree the hour with you. Write to us at any time.')
where key = 'site.contact' and value->>'hours' = 'Send enquiries anytime; coordinators confirm response times and available class slots';

update public.pricing_plans set features = array_replace(features, 'Teacher availability confirmed before enrolment', 'You can ask for a female teacher')
where 'Teacher availability confirmed before enrolment' = any(features);

-- Pages
update public.pages set excerpt = $oqc$We teach the Quran live and one-to-one, from the first Arabic letters to Tajweed, Hifz and Islamic studies. Children and adults learn at home, with a teacher who listens to every line.$oqc$,
  body_html = $oqc$<h2>One teacher, one learner</h2>
<p>Every lesson is a live video call between one teacher and one learner. A child may be sounding out the first letters. An adult may read well and want the Tajweed put right. The teacher listens, corrects what needs correcting and says what to practise before the next lesson.</p>
<h2>What a lesson is like</h2>
<p>A lesson lasts 30 minutes. The teacher opens the Qaida or the mushaf on the screen, you read aloud, and mistakes are put right as they come up. Before you finish, you agree what to practise at home. There are no books to buy, because the teacher shares PDF copies.</p>
<h2>What you can study</h2>
<p>Our <a href="/courses">courses</a> are Noorani Qaida, Quran reading with Tajweed, Hifz, Arabic, Quran translation and Tafseer, and Hadith and Islamic studies. If you can’t read Arabic yet, you begin with the Qaida. If you are not sure where you stand, the teacher hears you read in the trial and tells you.</p>
<h2>How you join</h2>
<ol>
<li>Send the <a href="/free-trial">free-trial form</a> with the learner’s age, the course and the hours that suit you.</li>
<li>Admissions looks for a teacher who is free then, writes to you and agrees the time.</li>
<li>You have three days of live lessons, and no card is needed. The Weekend plan is the only one without a trial.</li>
<li>If you want to carry on, you choose a <a href="/pricing">monthly plan</a>. You can cancel at any time.</li>
</ol>
<h2>Asking for a female teacher</h2>
<p>Choose “Female teacher” on the form. Admissions checks who is available for your course, your language and your hour, and tells you before any lesson is arranged. You are welcome to ask what the teacher is qualified in and whom she has taught before.</p>
<h2>Lessons on your own clock</h2>
<p>We book lessons in the time of the place where you live. There are pages with lesson hours, clock changes and fees for the <a href="/locations/united-kingdom">United Kingdom</a>, the <a href="/locations/united-states">United States</a>, <a href="/locations/canada">Canada</a>, <a href="/locations/australia">Australia</a> and the <a href="/locations/united-arab-emirates">United Arab Emirates</a>. We teach online only, so there is no building to visit.</p>
<h2>Anything else?</h2>
<p>Missed classes, payment and certificates are covered on the <a href="/faq">questions page</a>. For everything else, <a href="/contact">write to us</a> or call.</p>$oqc$
where slug = 'about' and position($oqc$Here’s what a lesson and the practice afterwards can look like.$oqc$ in body_html) > 0;

update public.pages set excerpt = $oqc$When to start, what to look for in the first lesson, and how to tell whether your child is getting on.$oqc$,
  body_html = $oqc$<h2>When can a child start?</h2>
<p>Usually from about 4½ to 5 years old. What matters more than the birthday is whether your child can sit with a teacher for a short while, look at the screen and repeat a sound. If they can, try it. If they can’t yet, a few months make a big difference at that age.</p>
<h2>Noorani Qaida or Quran reading?</h2>
<p>Show your child a line of Arabic. If the letters are new, or they know them one by one but can’t join them, start with <a href="/courses/noorani-qaida">Noorani Qaida</a>. If they can already read a joined word, even slowly, <a href="/courses/quran-nazara">Quran reading with Tajweed</a> is usually the next step.</p>
<p><a href="/courses/hifz-quran">Hifz</a> comes after that. A child who memorises before reading well memorises the mistakes as well, and they are hard to remove later.</p>
<h2>Before the first lesson</h2>
<ul>
<li>Fill in the form yourself, as the parent or guardian, with your own contact details.</li>
<li>Find a quiet corner, charge the tablet or laptop and test the microphone.</li>
<li>Tell us which language your child follows best and what helps them settle with someone new. Please leave medical or school records out of the form.</li>
<li>Stay in the room. The first hello is easier when a parent makes it.</li>
</ul>
<p>There is a longer <a href="/blog/prepare-child-first-online-quran-trial">checklist for the first trial</a> if you would like one.</p>
<h2>What to look for in the trial</h2>
<p>Does your child understand the teacher? After a mistake, is there time to try again? Can your child tell you afterwards what they learned? One letter said properly is a good first lesson. If something did not feel right, tell the coordinator, who can look for a different teacher or a different hour.</p>
<h2>Practice at home</h2>
<p>Ask the teacher for one small thing to practise, and do it on most days at about the same time. Ten minutes is plenty for a young child. Listen while they read, but leave the corrections to the teacher if you are not sure of the sound yourself.</p>
<h2>How to tell that it is working</h2>
<p>Every few weeks, ask your child to read a line they learned a while ago. If it comes more easily than it did, the lessons are doing their job. That tells you more than the number of pages. Ask the teacher how new lines and revision are shared out, and say so if the homework is becoming too much.</p>
<h2>Choosing the hour</h2>
<p>Straight after school suits some children and is the worst moment for others. Think about food, homework and tiredness before you suggest an hour. The pages for the <a href="/locations/united-kingdom">UK</a>, the <a href="/locations/united-states">USA</a>, <a href="/locations/canada">Canada</a> and <a href="/locations/australia">Australia</a> show what the clock changes and Maghrib do to an after-school lesson. The fees, with the discount for brothers and sisters, are on the <a href="/pricing">fees page</a>.</p>$oqc$
where slug = 'learning-quran-for-kids' and position($oqc$Share that starting point with the coordinator instead of choosing a course only by age.$oqc$ in body_html) > 0;

update public.pages set excerpt = $oqc$Starting from the alphabet, or coming back after years away: how lessons work for adults and how to fit them around a job.$oqc$,
  body_html = $oqc$<h2>Where you begin</h2>
<p>Quran classes for beginners start from what you can already do, even if that is nothing. One sentence is enough: “I don’t know the letters”, “I learned as a child and have forgotten most of it”, or “I can read, but nobody has corrected me for years.” In the trial you read a line or two, and the teacher tells you where to start.</p>
<table><thead><tr><th scope="col">If you…</th><th scope="col">Start with</th></tr></thead><tbody>
<tr><td>don’t know the letters, or only some of them</td><td><a href="/courses/noorani-qaida">Noorani Qaida</a></td></tr>
<tr><td>can read slowly and want to read better</td><td><a href="/courses/quran-nazara">Quran reading with Tajweed</a></td></tr>
<tr><td>read well but are unsure of the rules</td><td><a href="/courses/tajweed">Tajweed classes</a></td></tr>
<tr><td>want to know what the verses mean</td><td><a href="/courses/quran-translation">Quran translation and Tafseer</a></td></tr>
<tr><td>want to understand the Arabic itself</td><td><a href="/courses/arabic-language">Arabic language</a></td></tr>
</tbody></table>
<p>You may well want more than one of these. Choose the one that matters most now and keep the others for later, because two courses at once means twice the practice.</p>
<h2>Nobody else is listening</h2>
<p>Many adults put this off because they don’t want to be heard getting it wrong. In a one-to-one lesson you can say ع twenty times and only your teacher hears. If an explanation makes no sense to you, ask for it in another way. At the end, name one thing you worked on and one thing to practise.</p>
<h2>Practising around work and family</h2>
<p>Ten or fifteen minutes on most days is easier to keep up than an hour on Sunday. Decide when it will happen: on the train, in a lunch break, after the children are asleep. Read what the teacher set, and mark the words you are unsure of instead of guessing. If the homework does not fit your week, say so and agree something smaller.</p>
<p>Our article on the <a href="/blog/adult-quran-beginner-first-month">first month for an adult beginner</a> shows one way to plan it. People move at different speeds, so treat it as an example and not as a target.</p>
<h2>Before you enrol</h2>
<p>Settle four things: the language your teacher explains in, the hour on your own clock, the monthly fee, and what happens when you have to move a class. Your teacher may live in another country, but the lesson is always booked in your local time. The planners for the <a href="/locations/united-kingdom">UK</a>, the <a href="/locations/united-states">USA</a> and <a href="/locations/australia">Australia</a> allow for the clock changes.</p>$oqc$
where slug = 'learning-quran-for-adults' and position($oqc$You do not need a formal assessment result to describe what you find difficult.$oqc$ in body_html) > 0;

update public.pages set excerpt = $oqc$What children learn in Islamic studies lessons, how to tell whether it has gone in, and what to ask before you choose.$oqc$,
  body_html = $oqc$<h2>What children learn</h2>
<p>Islamic studies for children is part of our <a href="/courses/hadith-translation">Hadith and Islamic Studies course</a>. Lessons are live, one-to-one and in English. For younger learners they cover:</p>
<ul>
<li>the steps of Wudu and Salah</li>
<li>daily duas</li>
<li>stories of the Prophets</li>
<li>good manners at home and with other people</li>
</ul>
<p>Older children also read Hadith from collections such as Sahih al-Bukhari, Sahih Muslim and Riyad as-Salihin, with an English translation and what it means for daily life.</p>
<p>Tell the coordinator your child’s age and what they know already. Ask which topics would come first, so that you are not paying for things you have taught at home.</p>
<h2>Does my child need to read Arabic?</h2>
<p>No. Everything is explained in English. If you would like your child to read the Quran as well, <a href="/courses/noorani-qaida">Noorani Qaida</a> is a separate course, and a child can take both. Think about the week first: two courses, school and homework are a lot for one small person.</p>
<h2>Has it gone in?</h2>
<p>Ask your child to show you instead of telling you. Can they make wudu in the right order? Do they remember the dua before eating when food is actually in front of them? Can they tell you what a story was about in their own words? A good lesson also leaves room for the questions children ask, so ask the teacher how those are handled.</p>
<h2>What to ask us first</h2>
<ul>
<li>Which topics would you start with at my child’s age?</li>
<li>Which books or materials do you use?</li>
<li>Our family follows a particular madhhab. Can Salah be taught that way?</li>
<li>Can I sit in, and how will I hear from the teacher?</li>
<li>Who do I speak to if something worries me?</li>
</ul>
<p>There are more <a href="/blog/questions-before-quran-course-enrolment">questions to ask before you enrol</a>, and a separate <a href="/learn/quran-for-kids">guide to Quran classes for kids</a>.</p>$oqc$
where slug = 'learning-islamic-studies-for-kids' and position($oqc$This guide does not create a separate children’s curriculum$oqc$ in body_html) > 0;

update public.pages set excerpt = $oqc$Live one-to-one Quran lessons with a female teacher for sisters, girls and young children, at an hour that suits your family.$oqc$,
  body_html = $oqc$<p>Yes, you can learn with a female Quran teacher online. Lessons are live and one-to-one, for sisters, girls and young children. Choose “Female teacher” on the free-trial form, and the coordinator tells you who is available for your course, your language and your hour before any lesson is arranged.</p>
<h2>How to ask for a female teacher</h2>
<p>Pick it on the <a href="/free-trial">free-trial form</a>. You don’t have to give a reason. If other things matter to you as well, write them in the same message: whether you want your camera on, who will be in the room, or that you will sit beside your daughter. Two or three possible hours make it much easier to find someone than one.</p>
<h2>Who asks for one</h2>
<ul>
<li>Women who would rather learn with a woman, for comfort or for privacy.</li>
<li>Mothers who want a lesson of their own while the children have theirs.</li>
<li>Parents of girls and of younger children.</li>
</ul>
<p>In a family, each person has a separate lesson. The coordinator can check whether the same teacher is free for a mother and her children, one after the other. The <a href="/pricing">fees page</a> has the plans and the discount for brothers and sisters.</p>
<h2>What to ask before regular classes</h2>
<ol>
<li>What is the teacher qualified in, and whom has she taught?</li>
<li>Which language does she explain in?</li>
<li>Which days and hours is she free in my time zone?</li>
<li>How will I hear about my daughter’s progress?</li>
<li>What happens when we have to move a lesson?</li>
</ol>
<h2>Questions about learning with a female Quran teacher</h2>
<h3>Can I choose a male or female Quran teacher for my child?</h3>
<p>You can ask for either on the free-trial form. The coordinator checks who is available for your child’s course, language and lesson times, and confirms it with you before classes begin. We can’t promise one particular hour, so it helps to give a few that would work.</p>
<h3>Are there online Quran classes with female teachers for girls?</h3>
<p>Yes. Girls can learn with a female teacher in live one-to-one lessons, as long as one is free for the course and the hour. Our articles on <a href="/blog/online-quran-classes-for-women-and-girls">Quran classes for women and girls</a> and on <a href="/blog/online-quran-teacher-qualifications-child-safety-checks">teacher and child safety checks</a> list what to ask first.</p>
<h3>Which courses can I study with a female teacher?</h3>
<p>You can ask for a female teacher for <a href="/courses/noorani-qaida">Noorani Qaida</a>, <a href="/courses/quran-nazara">Quran reading with Tajweed</a>, <a href="/courses/hifz-quran">Hifz</a>, <a href="/courses/arabic-language">Arabic</a>, <a href="/courses/quran-translation">Quran translation</a> and <a href="/courses/hadith-translation">Islamic studies</a>. Name the course when you write to us, because availability differs from one to the next. The <a href="/courses/tajweed">Tajweed page</a> shows what happens in a lesson.</p>
<h3>Can I try a lesson with a female teacher before enrolling?</h3>
<p>Yes, when a suitable teacher is available. The free trial lasts three days and no card is needed; only the Weekend plan is excluded. Use it to see whether you understand her, whether the pace suits you and whether the hour works in a normal week.</p>$oqc$
where slug = 'learning-female-quran-teacher' and position($oqc$A preference does not need a reason.$oqc$ in body_html) > 0;

update public.pages set excerpt = $oqc$Start with the letters, with the meaning, or with the surahs you need for prayer. One teacher, no class, and time for every question.$oqc$,
  body_html = $oqc$<p>Wanting to read the Quran for yourself is one of the most natural things after becoming Muslim. The script can look impossible at first, and everyone around you may seem to have known it for ever. They learned it one letter at a time, and so will you.</p>
<h2>Start with the letters</h2>
<p><a href="/courses/noorani-qaida">Noorani Qaida</a> teaches the Arabic letters, their sounds and how they join. You don’t need any Arabic beforehand. You have the teacher to yourself, and you move on when you are ready, not when a class is.</p>
<h2>Or start with the meaning</h2>
<p>Some people want to know what the Quran says before they can read it aloud. That is a course of its own: <a href="/courses/quran-translation">Quran translation and Tafseer</a>, taught in English. <a href="/courses/hadith-translation">Islamic studies</a> covers practical things such as Wudu and Salah. Choose what matters most to you now; you can change later.</p>
<h2>Short surahs for prayer</h2>
<p>If you need a few surahs for salah soon, say so at the start. The teacher recites, you repeat, and your pronunciation is corrected as you go. That works better than reading a transliteration, because English letters can’t show every Arabic sound. For a question about a ruling, ask a scholar you trust.</p>
<h2>Sounds that English doesn’t have</h2>
<p>Letters such as ع and ح are new to most English speakers. A book or a video can’t tell you whether you said them correctly, and a teacher can. Nobody else is in the lesson, so you can try ten times without feeling watched. <a href="/courses/tajweed">Tajweed lessons</a> build on the same work later.</p>
<h2>The first weeks</h2>
<p>You meet your teacher, say where you are starting from, and spend the first lessons on letters and their sounds. Ten or fifteen minutes of practice on most days is easier to keep up than one long session. People move at very different speeds, so we don’t promise a date by which you will read fluently.</p>
<h2>Lessons around the rest of your life</h2>
<p>You may be working or studying, and your family may not share your faith. Lessons are online, so any quiet place will do, at an hour on your own clock. You can ask for a female teacher, and say which language you follow best. If a week goes wrong, tell the coordinator and move the lesson; there is no need to disappear.</p>
<h2>Common worries</h2>
<h3>“I am too old to learn a new script.”</h3>
<p>Starting as an adult is very common. You ask better questions than a child does, and you practise on purpose.</p>
<h3>“I am afraid of making mistakes.”</h3>
<p>That is what the lesson is for. The teacher hears the mistake and helps you put it right.</p>
<h3>“I don’t know which course I need.”</h3>
<p>Ask yourself what you want first: to read, to understand, or to pray with confidence. Tell us that, and the coordinator suggests the course. There is also a shorter article, <a href="/blog/quran-study-for-new-muslims">Quran study for new Muslims</a>.</p>
<h2>What lessons can’t replace</h2>
<p>A Quran teacher helps you read, recite and understand. For rulings you need a scholar you trust, and for company you need other Muslims near you. With both, you are much less alone in this.</p>
<h2>What to ask a teacher</h2>
<ol>
<li>Have you taught someone who had never seen Arabic letters?</li>
<li>Which language will you explain in?</li>
<li>How do you correct mistakes?</li>
<li>Can I change my goal later, for example from reading to meaning?</li>
<li>What happens if I need to move a lesson?</li>
</ol>
<p>The <a href="/free-trial">free trial</a> is a good time to ask. It lasts 3 days and no card is needed; only the Weekend plan is excluded. For lesson hours where you live, see the pages for the <a href="/locations/united-kingdom">United Kingdom</a>, the <a href="/locations/united-states">USA</a>, <a href="/locations/canada">Canada</a> and <a href="/locations/australia">Australia</a>. The <a href="/learn/quran-for-adults">guide for adult beginners</a> says more about practice around work and family.</p>$oqc$
where slug = 'learning-quran-for-reverts' and position($oqc$It can also feel like standing at the bottom of a very tall staircase$oqc$ in body_html) > 0;

update public.pages set excerpt = $oqc$Live one-to-one Quran lessons at home in Maryland, for children and adults. Start with the Arabic letters, work on your Tajweed or memorise, at an hour that suits you in Eastern Time.$oqc$,
  body_html = $oqc$<p>Online Quran classes in Maryland are the same whether you live in Baltimore, Silver Spring, Rockville, Gaithersburg or College Park. You, or your child, sit down at home and meet one teacher on a live video call. There is no centre to drive to and no other student waiting for a turn.</p>
<h2>Eid falls on two different school days</h2>
<p>Eid al-Fitr is expected on Tuesday, March 9, 2027. Montgomery County has no school for students that day. Prince George’s County closes a day later, on Wednesday, March 10. Cousins in Rockville and College Park may be free on different days, so check your own county before you move a lesson.</p>
<p>In both counties students are out from March 26 to April 2, and again on Monday, May 17, the date Prince George’s County gives for Eid al-Adha. Teachers don’t follow Maryland’s school calendar, so tell the coordinator which weeks you want off and which ones you would like to use for extra practice.</p>
<h2>After school, before or after Maghrib</h2>
<p>These are sunset times for Baltimore, rounded to five minutes. Rockville and Gaithersburg are a few minutes later.</p>
<table><thead><tr><th scope="col">Time of year</th><th scope="col">Sunset (about)</th><th scope="col">What suits a half-hour lesson</th></tr></thead><tbody>
<tr><td>Early December</td><td>4:45 pm</td><td>4 pm, finished before Maghrib, or 5:30 pm after it</td></tr>
<tr><td>First days of Ramadan, from about February 8</td><td>5:35 pm</td><td>4 or 4:30 pm, so that iftar is not rushed</td></tr>
<tr><td>From March 14, when the clocks go forward</td><td>7:10 pm</td><td>Any time from 4 to 6:30 pm</td></tr>
<tr><td>Late June</td><td>8:35 pm</td><td>Any time after school or work</td></tr>
</tbody></table>
<p>For the prayer itself, follow your mosque’s timetable.</p>
<h2>If you commute to Washington or Baltimore</h2>
<p>Count from the minute you are home, not from the minute you finish work. If you come back on the Red Line or up I-95, a lesson at 7:30 or 8 pm is safer than one at 6. Early mornings work too, if you would rather read before the day starts.</p>
<h2>Where to begin</h2>
<p>A child who doesn’t know the letters starts with <a href="/courses/noorani-qaida">Noorani Qaida</a>, usually from about 4½ to 5 years old, and so does an adult who never learned them. If you can read a little, go on to <a href="/courses/quran-nazara">Quran reading with Tajweed</a>. <a href="/courses/hifz-quran">Hifz</a> is for learners who already read well. Arabic, Quran translation and Islamic studies are among our <a href="/courses">other courses</a>. If you are unsure, the teacher hears you read in the trial and tells you.</p>
<h2>What it costs</h2>
<p>Fees are in US dollars and depend on the plan and on how many lessons you take a week. They are all on the <a href="/pricing?currency=USD">fees page</a>, with the discount for brothers and sisters. Every plan except the Weekend plan starts with a <a href="/free-trial">three-day free trial</a>, and no card is needed.</p>
<h2>Questions about online Quran classes in Maryland</h2>
<h3>Do you teach all over Maryland?</h3>
<p>Yes. Lessons are online, so it makes no difference whether you live in Baltimore, in the Washington suburbs or on the Eastern Shore. Give your hours in Eastern Time.</p>
<h3>Is there a Quran centre I can visit in Maryland?</h3>
<p>No. We teach online only and have no classroom in Maryland. If you want a class with other people in the room, ask at your local mosque.</p>
<h3>Can I ask for a female Quran teacher?</h3>
<p>Yes, on the trial form. Admissions checks who is available for your course and your hour and tells you before any lesson is arranged.</p>
<h3>Can my two children share a lesson?</h3>
<p>No, each child has a lesson of their own. If they share a laptop, book one lesson after the other with a few minutes between.</p>
<h3>What do we need for a lesson?</h3>
<p>A laptop, tablet or phone with a camera and microphone, a steady internet connection and a quiet corner. The teacher shows the Qaida or the mushaf on the screen, so there is no book to buy.</p>
<h2>Family in other states?</h2>
<p>There are pages for <a href="/locations/united-states/new-york">New York</a>, <a href="/locations/united-states/chicago">Chicago</a>, <a href="/locations/united-states/houston">Houston</a>, <a href="/locations/united-states/dallas">Dallas</a>, <a href="/locations/united-states/los-angeles">Los Angeles</a> and <a href="/locations/united-states/massachusetts">Massachusetts</a>, and one for <a href="/locations/united-states">the whole United States</a>.</p>
<p>School dates are from the 2026–27 calendars of <a href="https://www.montgomeryschoolsmd.org/siteassets/district/calendar/2026/0775.26_2026-27_SchoolCalendar.pdf">Montgomery County Public Schools</a> and <a href="https://pgcps.org/about-pgcps/school-calendar/2026-2027-school-year-calendar-as-a-grid">Prince George’s County Public Schools</a>, checked on December 25, 2026. Ramadan and Eid dates can move by a day with the moon.</p>$oqc$
where slug = 'locations-united-states-maryland' and position($oqc$There are five practical benefits of online Quran lessons:$oqc$ in body_html) > 0;

update public.pages set excerpt = $oqc$Live one-to-one Quran lessons at home in Massachusetts, for children and adults. Start with the Arabic letters, work on your Tajweed or memorise, at an hour that suits you in Eastern Time.$oqc$,
  body_html = $oqc$<p>Online Quran classes in Massachusetts are live video lessons with one teacher and one learner. Families in Boston, Worcester, Springfield, Cambridge and Quincy join from home, and so can anyone in a town with no weekend Quran school nearby.</p>
<h2>Winter evenings start early</h2>
<p>In early December the sun sets in Boston at about 4:10 pm. That is ten minutes before Chicago and almost twenty before New York, and many children are not home yet. Choose one hour for the dark months and another for spring, and agree both with the coordinator at the start.</p>
<table><thead><tr><th scope="col">Time of year</th><th scope="col">Sunset in Boston (about)</th><th scope="col">What suits a half-hour lesson</th></tr></thead><tbody>
<tr><td>Early December</td><td>4:10 pm</td><td>From 5 pm, after Maghrib</td></tr>
<tr><td>First days of Ramadan, from about February 8</td><td>5:05 pm</td><td>4 pm, finished well before iftar, or later in the evening</td></tr>
<tr><td>From March 14, when the clocks go forward</td><td>6:50 pm</td><td>Any time from 4 to 6 pm</td></tr>
<tr><td>Late June</td><td>8:25 pm</td><td>Any time after school or work</td></tr>
</tbody></table>
<p>Worcester is about five minutes later than Boston and Springfield about ten. For the prayer itself, follow your mosque’s timetable.</p>
<h2>Two vacation weeks</h2>
<p>Massachusetts schools usually take one week off in February and another in April, where other states have a single spring break. In 2027 Boston, Brookline, Hopkinton, Quincy and Springfield are all out from February 15 to 19 and from April 19 to 23.</p>
<p>The February week falls inside Ramadan, which is expected to begin around February 8. With no school run, a lesson in the late morning is possible while everyone still has some energy. The April week is a good time to begin: three days of trial lessons fit into it without touching homework.</p>
<h2>Eid and school in 2027</h2>
<p>Eid al-Fitr is expected on Tuesday, March 9, 2027. Brookline closes its schools that day and Hopkinton on Wednesday, March 10. The calendars of Boston, Quincy and Springfield don’t list it as a day off, so if you live there, ask the school early. Whichever it is, tell us and we move the lesson.</p>
<h2>Where to begin</h2>
<p>If the Arabic letters are new, begin with <a href="/courses/noorani-qaida">Noorani Qaida</a>. Children usually start from about 4½ to 5 years old, and adults use the same Qaida. If you can read but slowly, <a href="/courses/quran-nazara">Quran reading with Tajweed</a> is the next step, and <a href="/courses/hifz-quran">Hifz</a> comes after that. Quran translation, Arabic and Islamic studies are on the page with <a href="/courses">all our courses</a>.</p>
<h2>What it costs</h2>
<p>You pay in US dollars. The fee depends on the plan and on how many lessons you take a week, and all the plans are on the <a href="/pricing?currency=USD">fees page</a>. Each one except the Weekend plan starts with a <a href="/free-trial">three-day free trial</a>, and no card is needed.</p>
<h2>Questions about online Quran classes in Massachusetts</h2>
<h3>Do you teach outside Boston?</h3>
<p>Yes. Lessons are online, so they reach Worcester, Springfield, the Cape and the Berkshires in the same way. Tell us your town and give your hours in Eastern Time.</p>
<h3>Do you have a school in Massachusetts?</h3>
<p>No. We teach online only, so there is no classroom to visit. For a class with other people in the room, ask at a mosque near you.</p>
<h3>Can I have a female Quran teacher?</h3>
<p>You can ask for one on the trial form. Admissions checks who is available for your course and your hour and tells you before any lesson is arranged.</p>
<h3>Can I study while I am at college?</h3>
<p>Yes. Pick one hour that stays free all semester and a second one as a reserve. Tell the coordinator when your exams are, so that lessons can be moved in time.</p>
<h3>How do I start?</h3>
<p>Send the trial form with the learner’s age, what they can read now and two hours that would work, or call our US team on +1 (786) 964-5678.</p>
<h2>Family in other states?</h2>
<p>There are pages for <a href="/locations/united-states/new-york">New York</a>, <a href="/locations/united-states/chicago">Chicago</a>, <a href="/locations/united-states/houston">Houston</a>, <a href="/locations/united-states/dallas">Dallas</a>, <a href="/locations/united-states/los-angeles">Los Angeles</a> and <a href="/locations/united-states/maryland">Maryland</a>, and one for <a href="/locations/united-states">the whole United States</a>.</p>
<p>School dates are from the districts’ 2026–27 calendars, checked on December 25, 2026. Ramadan and Eid dates can move by a day with the moon.</p>$oqc$
where slug = 'locations-united-states-massachusetts' and position($oqc$Students from five key Massachusetts communities can request suitable online learning arrangements:$oqc$ in body_html) > 0;

update public.pages set body_html = replace(body_html, '<p>Would your child benefit from one-to-one feedback? <a href="/free-trial">Request a free trial</a> (three days on eligible plans; the Weekend plan is excluded).</p>',
  '<p>Would you like a teacher to listen as well? The <a href="/free-trial">free trial</a> is three days of live one-to-one lessons, on every plan except the Weekend plan.</p>')
where slug = 'free-quran-learning-resources' and body_html like '%Would your child benefit from one-to-one feedback?%';

-- The same paragraph on 143 hidden country and city pages (and a similar one on two), with fees in a currency we do not quote.
update public.pages set body_html = ''
where slug like 'locations-%' and seo_noindex and length(body_html) < 900 and (
  (body_html like '%We will help arrange a teacher and an online trial suitable for your family%' and body_html like '%Request approved fees in %')
  or body_html like '%Preparing for online Quran lessons in %');

-- Courses
update public.courses set description_html = $oqc$<p>Noorani Qaida is the classic first book for anyone who wants to read the Quran. In our online classes the teacher starts with the Arabic letters and where each one is made (<em>makharij</em>), then goes on to joined letters, short and long vowels and the first Tajweed rules, until you can read whole verses.</p>
<h3>Who is it for?</h3>
<p>Complete beginners with no Arabic. Noorani Qaida for kids usually starts from about 4½ to 5 years old. Adults take the same course, whether they are learning to read from scratch or want to correct their pronunciation.</p>
<h3>How classes work</h3>
<p>Every lesson is live and one-to-one. The teacher opens a digital Qaida on the screen, so you don’t need a book, and shares PDF copies for practice at home. You can ask for a female teacher.</p>
<h3>How long does it take?</h3>
<p>Children who take three classes a week usually finish in about four to six months. Adults often get there faster, depending on how much they practise.</p>
<h3>Which page do we start on?</h3>
<p>Not always the first one. If your child already knows some letters, the teacher finds out in the trial where to begin. Not sure whether the Qaida is right at all? Compare <a href="/blog/noorani-qaida-or-quran-reading">Noorani Qaida and Quran reading</a>, or look at the <a href="/learn#course-comparison">starting points for all our courses</a>.</p>$oqc$
where slug = 'noorani-qaida' and position($oqc$until you can read complete verses with confidence$oqc$ in description_html) > 0;

update public.courses set description_html = $oqc$<p>Online Quran reading with Tajweed, also called Nazara, means reading the Quran aloud from the page while a teacher listens and corrects your pronunciation. At Online Quran College, lessons are live and one-to-one, for children and adults who already recognise the Arabic letters and want to read more accurately and fluently.</p>
<p>You begin slowly and correctly. A steady rhythm and good breath control come with practice, and each Tajweed rule is explained when it turns up in your reading.</p>
<h3>Who is it for?</h3>
<p>Children and adults who know the letters, whether they want to learn to read the Quran fluently or to polish a recitation they learned years ago. Sisters and young children can ask for a female teacher.</p>
<h3>How classes work</h3>
<p>You meet your teacher on a live video call, with the page on the screen and a whiteboard for examples. The pace is yours, and classes can be booked at any time of day.</p>
<h2>Questions about online Quran reading with Tajweed</h2>
<h3>What does Nazara Quran mean?</h3>
<p>Nazara means reading the Quran by looking at the page, rather than reciting it from memory. In a Nazara course you read aloud to a teacher, who corrects your pronunciation and explains the Tajweed rules as they appear in the text. It usually follows Noorani Qaida, and it prepares you well if you want to begin <a href="/courses/hifz-quran">Hifz</a> later.</p>
<h3>Do I need to finish Noorani Qaida before starting Nazara?</h3>
<p>You should be able to recognise the Arabic letters before you start. If you can’t read them confidently yet, <a href="/courses/noorani-qaida">Noorani Qaida</a> is the better first step. If you can read slowly, Nazara is usually the next course. The teacher hears you in the trial and confirms the level. Our article on <a href="/blog/noorani-qaida-or-quran-reading">choosing between Qaida and Quran reading</a> helps you judge beforehand.</p>
<h3>Can adults take online Quran reading classes?</h3>
<p>Yes. The course is for children and adults alike, whether you are learning to read fluently or polishing your recitation. Lessons are private, so you read only to your teacher. Tell the coordinator what you can read now and which hours suit your week.</p>
<h3>How should I practise between Quran reading lessons?</h3>
<p>Read the passage your teacher set, slowly, and work on the one or two corrections you were given. If you are unsure of a word, mark it and bring it to the next lesson instead of guessing. Our article on <a href="/blog/tajweed-practice-with-feedback">practising a Tajweed correction</a> shows how to keep a simple list of them.</p>$oqc$
where slug = 'quran-nazara' and position($oqc$Our Nazara course takes you from careful reading to fluent, beautiful recitation.$oqc$ in description_html) > 0;

update public.courses set description_html = $oqc$<p>Our online Hifz classes follow the way Hifz has long been taught: something new, something recent and something old, recited to a teacher. Each student has a plan of their own, for the whole Quran, one Juz or a few chosen surahs.</p>
<h3>Who is it for?</h3>
<p>Children and adults who want to learn Hifz ul Quran and can already read Arabic correctly, with basic Tajweed. You don’t need to speak Arabic. If your reading is not there yet, start with <a href="/courses/noorani-qaida">Noorani Qaida</a> or <a href="/courses/quran-nazara">Quran reading with Tajweed</a>, because a mistake you have memorised is hard to remove later.</p>
<h3>Sabaq, Sabqi and Manzil</h3>
<ul><li><strong>Sabaq</strong> is the new lesson, recited every day.</li><li><strong>Sabqi</strong> is revision of what you memorised in the last seven days.</li><li><strong>Manzil</strong> is a steady round through everything you memorised before that.</li></ul>
<p>The teacher also tests you on older portions, so that they stay as strong as the new ones.</p>
<h3>How long does it take?</h3>
<p>The whole Quran usually takes two to four years. It depends on the student, on how many classes they take each week and on how much they revise at home. If school comes first, read about <a href="/blog/hifz-revision-with-school">fitting revision around school</a> before you decide on the pace.</p>$oqc$
where slug = 'hifz-quran' and position($oqc$proven memorisation techniques and a disciplined revision system$oqc$ in description_html) > 0;

update public.courses set description_html = $oqc$<p>Learn the language of the Quran, so that you can understand verses, duas and classical texts for yourself. The course covers vocabulary, grammar (<em>Nahw</em> and <em>Sarf</em>), pronunciation and conversation, and every lesson uses verses from the Quran.</p>
<h3>Who is it for?</h3>
<p>All levels. If Arabic is new to you, you start with the alphabet and pronunciation. If you have studied before, you go straight to grammar and sentence structure.</p>
<h3>Materials</h3>
<p>PDF worksheets, vocabulary lists and grammar guides, all free. You use them in class and keep them for revision.</p>
<h3>How long until I understand verses?</h3>
<p>With three classes a week, most students understand simple Quranic vocabulary and sentences within three to six months.</p>
<h3>Arabic or Quran translation?</h3>
<p>They are different courses. Here you learn the language itself. In <a href="/courses/quran-translation">Quran translation and Tafseer</a> you study the meaning in English. Our article on <a href="/blog/quran-translation-and-arabic-difference">how the two differ</a> helps you choose.</p>$oqc$
where slug = 'arabic-language' and position($oqc$so you can understand verses, duas and classical texts directly$oqc$ in description_html) > 0;

update public.courses set summary = $oqc$Read verses with a teacher, study their meaning in English and see how the Tafseer explains them.$oqc$,
  description_html = $oqc$<p>In online Quran translation and Tafseer classes at Online Quran College, you read verses with a teacher, follow their meaning in English and discuss how Tafseer explains the context. Lessons are live and one-to-one, and the course is designed for English speakers with little or no Arabic.</p>
<p>You go through the Quran verse by verse, and there is time to talk about what a passage means for everyday life.</p>
<h3>Sources</h3>
<p>Classes draw on established translations such as Sahih International, <em>The Clear Quran</em> by Dr Mustafa Khattab and Pickthall, together with the classical Tafseer of Ibn Kathir.</p>
<h3>How long does it take?</h3>
<p>An overview of the main themes and chapters takes about six to twelve months. A detailed Tafseer, verse by verse, takes longer and goes at your pace.</p>
<h2>Questions about online Quran translation and Tafseer classes</h2>
<h3>Are online Tafseer classes taught in English?</h3>
<p>Yes. The teacher explains the meaning of the Quran in simple English and stops at important Arabic terms as they come up. If your family would prefer another language, say so on the free-trial form and the coordinator will check who teaches in it.</p>
<h3>What is the difference between Quran translation and Tafseer?</h3>
<p>A translation gives the meaning of the Arabic verses in another language. Tafseer goes further and explains a passage through its context and the work of recognised scholars. In this course you study both: you read the translation first and then discuss the explanation with your teacher. Our guide to <a href="/blog/quran-translation-tafseer-beginners">Quran translation and Tafseer for beginners</a> shows how to start.</p>
<h3>What happens in an online Tafseer lesson?</h3>
<p>You meet your teacher in a live video class with the text on the screen. You read a passage together, go through the translation, discuss the explanation and ask whatever comes to mind. Short notes make it easier to look back before the next lesson. There is a fuller outline in <a href="/blog/online-tafseer-classes-what-you-learn">what you learn in online Tafseer classes</a>.</p>
<h3>Can I try a Tafseer class before enrolling?</h3>
<p>Yes. Every plan except the Weekend plan starts with a 3-day free trial, and no card is needed. <a href="/free-trial">Register for the trial</a> and tell us which surah or theme interests you. You will see whether the explanations are at the right level for you and whether the hour works. The plans are on the <a href="/pricing">fees page</a>.</p>$oqc$
where slug = 'quran-translation' and position($oqc$this course explains the meaning of the Quran verse by verse$oqc$ in description_html) > 0;

update public.courses set description_html = $oqc$<p>In these online Hadith classes you study the teachings of the Prophet Muhammad ﷺ from collections such as Sahih al-Bukhari, Sahih Muslim and Riyad as-Salihin. You read each Hadith with its English translation, learn its background and talk about what it means for daily life.</p>
<p>Younger learners begin with the essentials of practice: the steps of Wudu and Salah, daily duas, stories of the Prophets and Islamic manners.</p>
<h3>Who is it for?</h3>
<p>Children, teens and adults. You don’t need advanced Arabic, because everything is explained step by step in English.</p>
<h3>Choosing it for a child</h3>
<p>Our page on <a href="/learn/islamic-studies-for-kids">Islamic studies for kids</a> lists what the lessons cover and what to ask us first.</p>$oqc$
where slug = 'hadith-translation' and position($oqc$with translation, historical context and practical lessons for daily life$oqc$ in description_html) > 0;

update public.courses set summary = replace(replace(summary, 'online english tuition', 'online English tuition'), 'online urdu tuition', 'online Urdu tuition'),
  seo_description = replace(replace(seo_description, 'online english tuition', 'online English tuition'), 'online urdu tuition', 'online Urdu tuition')
where slug in ('english-tuition', 'urdu-tuition') and (summary ~ 'online (english|urdu) tuition' or seo_description ~ 'online (english|urdu) tuition');

-- Questions (the course ones match src/lib/course-support.js)
update public.faqs f set question = n.new_question, answer = n.new_answer
from (values
  ($oqc$How do online classes work?$oqc$, $oqc$Every class is live and one-to-one with $oqc$, $oqc$How do online classes work?$oqc$, $oqc$You and your teacher meet on a live video call, one-to-one. The teacher shares the page on the screen, writes on a whiteboard and listens while you read. All you need is a laptop, tablet or phone with a camera and microphone, and a steady internet connection.$oqc$),
  ($oqc$Can I reschedule a class?$oqc$, $oqc$Yes. Let us know at least 4 hours before$oqc$, $oqc$Can I reschedule a class?$oqc$, $oqc$Yes. Tell us at least 4 hours before the class and we arrange a make-up class, to be taken within 30 days. With less notice, the class is lost.$oqc$),
  ($oqc$Can we request a class after school in the USA?$oqc$, $oqc$Yes, you can suggest an after-school tim$oqc$, $oqc$Can my child have a lesson after school?$oqc$, $oqc$Yes. Give us your city, the day and the hour, and a second choice. We check which teacher is free and agree the time with you before anything is booked.$oqc$),
  ($oqc$How should we describe a US lesson time?$oqc$, $oqc$Use a city, date and local time, such as$oqc$, $oqc$How do I give you a time in the USA?$oqc$, $oqc$Name your city, the date and the hour, for example 6 pm in Chicago. “US time” could mean six different hours. The planner on this page allows for the clock change on the date you choose.$oqc$),
  ($oqc$Which time zone should an Australian family choose?$oqc$, $oqc$Choose the learner’s city where it is li$oqc$, $oqc$Which city should I choose in the planner?$oqc$, $oqc$The one whose clock you live by. Sydney, Adelaide, Brisbane and Perth keep different times, and only some of them change for daylight saving. If your town is not listed, choose the nearest city in your state and write your town on the form.$oqc$),
  ($oqc$Can the lesson stay at the same local time when clocks change?$oqc$, $oqc$Ask the coordinator to confirm this for $oqc$, $oqc$Does our lesson move when the clocks change?$oqc$, $oqc$Not on your clock, if you agree it that way with the coordinator at the start. The planner shows the difference for any date, but it does not book a teacher.$oqc$),
  ($oqc$Can I choose a female teacher?$oqc$, $oqc$You can request a female teacher on the $oqc$, $oqc$Can I choose a female teacher?$oqc$, $oqc$Yes, you can ask for one on the free-trial form. Admissions checks which female teacher is available for your course, your language and your hour, and tells you before any lesson is arranged.$oqc$),
  ($oqc$Are the fees below in US dollars?$oqc$, $oqc$Yes. Fees for families in the USA are pu$oqc$, $oqc$Are the fees in US dollars?$oqc$, $oqc$Yes. Families in the USA pay in US dollars. The coordinator confirms your plan and the amount before you enrol.$oqc$),
  ($oqc$Is this a physical Quran school in the USA?$oqc$, $oqc$No. OQC teaches online only: lessons are$oqc$, $oqc$Is there a school we can visit in the USA?$oqc$, $oqc$No. We teach online only. Lessons are live video classes that you join from home, so there is no US campus or branch.$oqc$),
  ($oqc$Are AUD fees automatically converted from USD?$oqc$, $oqc$Yes, approximately. Australian dollar fi$oqc$, $oqc$Where do the AUD figures come from?$oqc$, $oqc$We convert our US dollar fees at the latest daily exchange rate and mark the result with ≈, so it is a close guide and not the final price. The coordinator confirms the fee and the currency you pay in before you enrol.$oqc$),
  ($oqc$Do you have a teaching centre in Australia?$oqc$, $oqc$No. All lessons are live one-to-one onli$oqc$, $oqc$Do you have a school in Australia?$oqc$, $oqc$No. Every lesson is live, one-to-one and online, and you join from home. There is no office or branch to visit in Australia.$oqc$),
  ($oqc$How long does it take to memorise the Quran?$oqc$, $oqc$Every learner is different. Many full-Hi$oqc$, $oqc$How long does it take to memorise the Quran?$oqc$, $oqc$It varies a lot. Many full-Hifz students take several years. The teacher gives you an estimate after hearing you read and seeing how many classes a week you choose. You can also memorise a single Juz or selected surahs. No finishing date is promised.$oqc$),
  ($oqc$What happens if we miss a class?$oqc$, $oqc$Teachers wait for 10 minutes after the s$oqc$, $oqc$What happens if we miss a class?$oqc$, $oqc$The teacher waits for 10 minutes after the start time. After that the class is marked as missed. Missed classes are not refunded and are not automatically made up.$oqc$),
  ($oqc$Do you offer a family discount?$oqc$, $oqc$Yes. Additional children from the same h$oqc$, $oqc$Do you offer a family discount?$oqc$, $oqc$Yes. Each additional child from the same household gets a 15% sibling discount.$oqc$),
  ($oqc$How do we choose a reading starting point?$oqc$, $oqc$Tell the coordinator what letters, sound$oqc$, $oqc$Qaida or Quran reading: which one first?$oqc$, $oqc$If the letters are new, or your child knows them but can’t join them into words, start with Noorani Qaida. If they can already read a short word slowly, Quran reading with Tajweed may suit them better. The teacher hears them read in the trial and tells you.$oqc$),
  ($oqc$Can an adult ask about Noorani Qaida?$oqc$, $oqc$Yes. Noorani Qaida is for adults as well$oqc$, $oqc$Is Noorani Qaida only for children?$oqc$, $oqc$No. Adults use the same Qaida. Tell us whether you are starting from the alphabet or coming back to it after a break, and the teacher finds the right page to begin at in the trial.$oqc$),
  ($oqc$What should we ask after a reading trial?$oqc$, $oqc$Ask which skill to practise, how correct$oqc$, $oqc$What should I ask the teacher after the trial?$oqc$, $oqc$Ask which mistake they would work on first, what to practise before the next lesson and how you will hear about progress. Then agree the days and the monthly plan with the coordinator.$oqc$),
  ($oqc$How is Tajweed connected to Quran reading?$oqc$, $oqc$Tajweed is the set of rules for pronounc$oqc$, $oqc$How is Tajweed connected to Quran reading?$oqc$, $oqc$Tajweed is how each letter of the Quran should be pronounced. In this course you read from the page, and the teacher explains a rule when it comes up in your line, so you learn both together.$oqc$),
  ($oqc$How should we balance Hifz and school commitments?$oqc$, $oqc$Share the learner's weekly school routin$oqc$, $oqc$Can my child do Hifz alongside school?$oqc$, $oqc$Yes. Tell us what the school week looks like. The teacher then plans how much is new (sabaq) and how much is revision, and changes the plan as you go. No finishing date is promised.$oqc$),
  ($oqc$Does every learner finish Hifz in the same time?$oqc$, $oqc$No. Pace depends on the starting level, $oqc$, $oqc$Does everyone finish Hifz in the same time?$oqc$, $oqc$No. It depends on how well you read at the start, how much you revise at home and how many lessons you take each week. The teacher gives you an estimate after hearing you.$oqc$),
  ($oqc$What should an adult ask before starting Arabic?$oqc$, $oqc$Ask about the starting-level assessment,$oqc$, $oqc$Can I start Arabic if I can’t read the script?$oqc$, $oqc$Yes. Complete beginners start with the alphabet and pronunciation. If you also want to read the Quran aloud, ask about Noorani Qaida, which is made for that.$oqc$),
  ($oqc$Does reading Arabic script mean the learner is fluent?$oqc$, $oqc$No. Reading Arabic script (Noorani Qaida$oqc$, $oqc$I can read the Quran but I don’t understand it. Is this the right course?$oqc$, $oqc$Yes, if you want to understand the Arabic itself. Reading the script means you can pronounce the words; this course teaches the vocabulary and grammar behind them. If you would rather go through the meaning in English, look at Quran Translation & Tafseer.$oqc$),
  ($oqc$Is Quran Translation the same as Arabic Language?$oqc$, $oqc$No. Quran Translation & Tafseer explains$oqc$, $oqc$Is Quran Translation the same as Arabic Language?$oqc$, $oqc$No. Here you go through the meaning of the Quran in simple English. The Arabic Language course teaches vocabulary and grammar (Nahw and Sarf), so that you can understand the Arabic yourself.$oqc$),
  ($oqc$Which course should a new reader discuss first?$oqc$, $oqc$If you cannot yet read the Arabic letter$oqc$, $oqc$Do I have to read Arabic first?$oqc$, $oqc$No. The course is for English speakers with little or no Arabic: you read the translation with your teacher. If you would also like to read the Quran in Arabic, Noorani Qaida is where that begins.$oqc$),
  ($oqc$Is this course suitable for every child?$oqc$, $oqc$Most children can start from about 4½ to$oqc$, $oqc$At what age can a child start?$oqc$, $oqc$Most children can start from about 4½ to 5 years old. Tell us your child’s age and the language they follow best, and the teacher sees in the trial whether the lessons suit them.$oqc$),
  ($oqc$Can parents ask what Islamic learning topics are available?$oqc$, $oqc$Yes. Our Hadith & Islamic Studies course$oqc$, $oqc$What will my child learn?$oqc$, $oqc$The steps of Wudu and Salah, daily duas, stories of the Prophets and good manners, and selected Hadith with an English translation. Ask the coordinator which topics come first at your child’s age.$oqc$)
) as n(old_question, old_start, new_question, new_answer)
where f.question = n.old_question and left(f.answer, 40) = n.old_start;
