-- 29 Dec 2026 (owner, written request in chat: work through the open points of the site check and take the result live).
-- Each article now links a claim to the place it comes from: the study, the school calendar, the official page on clock changes or
-- on police checks, the hadith, or the two classical poems on Tajweed (al-Jazariyyah and Tuhfat al-Atfal, copied from the files of the
-- Open Islamicate Texts Initiative). Where a paragraph said more than its source, the paragraph was toned down. Some articles
-- gain a table or a worked example, and headings that ask what people type into a search are answered in the next sentence.
-- /editorial-standards says what was checked and when; scripts/check-quran-quotes.mjs repeats the check of the Quran examples.
-- Each row names a place in a text and the words that go after it or in its stead ("swap"). A text changes only while
-- the known place stands and the words are not there yet; earlier versions stay in content_revisions.

do $m$
declare edit record; result text;
begin
  for edit in select * from (values
    ('online-quran-classes-for-children-with-personalised-one-to-one-learning', 'after', $l$No</td></tr>
</tbody></table>
<p>$l$, $l$How much does it bring to have the teacher to yourself? For school subjects somebody has counted. The Education Endowment Foundation in Britain puts it at <a href="https://educationendowmentfoundation.org.uk/education-evidence/teaching-learning-toolkit/one-to-one-tuition">about five months of extra progress</a> on average, and the best results came from short, regular lessons: about 30 minutes, three to five times a week. Nobody has measured it for the Quran, but teachers will tell you that it sounds familiar.</p>
<p>$l$),
    ('best-online-tajweed-classes-in-australia', 'after', $l$have a good one, keep going.</p>$l$, $l$
<p>In school subjects the two have been compared. One-to-one lessons did <a href="https://educationendowmentfoundation.org.uk/education-evidence/teaching-learning-toolkit/one-to-one-tuition">about as well through a screen as in the room</a>, says the Education Endowment Foundation in Britain. There is no such study for Tajweed, so let the trial decide.</p>$l$),
    ('how-to-compare-online-quran-reading-and-tajweed-programmes', 'after', $l$is what you are paying for.</p>$l$, $l$
<p>A longer lesson isn’t worth more just because it is longer. In the studies of one-to-one teaching that the Education Endowment Foundation compared, <a href="https://educationendowmentfoundation.org.uk/education-evidence/teaching-learning-toolkit/one-to-one-tuition">about 30 minutes, three to five times a week</a>, came out best.</p>$l$),
    ('online-quran-class-fees-uk-comparison', 'after', $l$minutes one-to-one may give twenty.$l$, $l$ At school, having a teacher to oneself is worth <a href="https://educationendowmentfoundation.org.uk/education-evidence/teaching-learning-toolkit/one-to-one-tuition">about five extra months of progress</a>, by the count of the Education Endowment Foundation.$l$),
    ('online-quran-lessons-for-siblings-individual-or-shared-classes', 'after', $l$Yes</td></tr>
</tbody></table>
<$l$, $l$p>Studies of school lessons speak for the left-hand column. Pupils who have the teacher to themselves make <a href="https://educationendowmentfoundation.org.uk/education-evidence/teaching-learning-toolkit/one-to-one-tuition">about five months more progress</a> than others on average.</p>
<$l$),
    ('best-online-quran-classes-for-kids-in-australia', 'after', $l$child better than one long one$l$, $l$. <a href="https://educationendowmentfoundation.org.uk/education-evidence/teaching-learning-toolkit/one-to-one-tuition">Studies of one-to-one teaching</a> favour half an hour, several times a week$l$),
    ('how-long-to-learn-noorani-qaida', 'after', $l$Three lessons a week and not two.$l$, $l$ One-to-one lessons at school work best that way as well: <a href="https://educationendowmentfoundation.org.uk/education-evidence/teaching-learning-toolkit/one-to-one-tuition">short, and three to five times a week</a>.$l$),
    ('what-age-start-online-quran-classes', 'after', $l$<p>Our lessons last 30 minutes$l$, $l$, the length that also <a href="https://educationendowmentfoundation.org.uk/education-evidence/teaching-learning-toolkit/one-to-one-tuition">did best in studies of one-to-one lessons at school</a>$l$),
    ('online-quran-classes-for-women-and-girls', 'after', $l$door</td></tr>
</tbody></table>
<p>$l$, $l$Does a lesson lose something on a screen? With one teacher and one learner, hardly anything: for school subjects the effect was <a href="https://educationendowmentfoundation.org.uk/education-evidence/teaching-learning-toolkit/one-to-one-tuition">broadly the same online</a>.</p>
<p>$l$),
    ('private-quran-tutor-or-online-quran-academy-for-adult-learners', 'after', $l$example because a screen tires you.$l$, $l$ For the learning itself it <a href="https://educationendowmentfoundation.org.uk/education-evidence/teaching-learning-toolkit/one-to-one-tuition">makes little difference</a>, if school subjects are a guide.$l$),
    ('how-can-parents-monitor-their-child-s-online-quran-learning-progress', 'after', $l$should end with something nice.</p>$l$, $l$
<p>Ten minutes sound like very little. Yet children whose parents take part in their learning are <a href="https://educationendowmentfoundation.org.uk/education-evidence/teaching-learning-toolkit/parental-engagement">about four months ahead</a> on average, says the Education Endowment Foundation in Britain, and most of its evidence is about reading at home.</p>$l$),
    ('online-quran-classes-for-boys-in-australia', 'after', $l$then, but don’t answer for him.</p>$l$, $l$
<p>It is not a small thing. Of all the ways in which parents can help with reading, <a href="https://educationendowmentfoundation.org.uk/education-evidence/teaching-learning-toolkit/parental-engagement">one parent working with one child</a> usually brings the most.</p>$l$),
    ('how-to-keep-children-engaged-during-online-quran-lessons', 'swap', $l$Ten minutes with you are a better reward than sweets. Let your child read you the best line of the day.$l$, $l$Not with sweets. Ten minutes with you are a better reward: let your child read you the best line of the day. It helps the reading as well: at school, <a href="https://educationendowmentfoundation.org.uk/education-evidence/teaching-learning-toolkit/parental-engagement">reading with one parent</a> does more for children than a book handed out as a present.$l$),
    ('noorani-qaida-home-practice-checklist', 'after', $l$lesson so that you have heard it.$l$, $l$ Parents help most when they know <a href="https://educationendowmentfoundation.org.uk/education-evidence/teaching-learning-toolkit/parental-engagement">exactly what to do tonight</a>, and for that you don’t need the alphabet.$l$),
    ('family-quran-learning-multiple-children', 'after', $l$on, and a tick when it is done.$l$, $l$ Four minutes alone with you are worth more than they look: with school reading, too, <a href="https://educationendowmentfoundation.org.uk/education-evidence/teaching-learning-toolkit/parental-engagement">one parent and one child</a> is what works best.$l$),
    ('parent-teacher-quran-progress-review', 'after', $l$discuss them over their heads.</p>$l$, $l$
<p>Schools have tried something similar. Messages home that <a href="https://educationendowmentfoundation.org.uk/education-evidence/teaching-learning-toolkit/parental-engagement">celebrate a success and name the next goal</a> can get parents and children talking about learning.</p>$l$),
    ('online-quran-reading-lessons-for-children-with-qualified-teachers', 'after', $l$it is going well.</li>
</ul>
<p>$l$, $l$It looks too small to matter. But one adult and one child over one line is <a href="https://educationendowmentfoundation.org.uk/education-evidence/teaching-learning-toolkit/parental-engagement">the help that counts most</a> in studies of children who are learning to read.</p>
<p>$l$),
    ('family-quran-learning-weekly-routine', 'after', $l$Wednesdays, take Wednesday out.</p>$l$, $l$
<p>One missed day costs you nothing. Researchers at University College London watched people start a new habit. It took them <a href="https://www.ucl.ac.uk/news/2009/aug/how-long-does-it-take-form-habit">66 days on average</a>, and a single gap made no real difference.</p>$l$),
    ('online-quran-classes-for-adults-usa', 'after', $l$will have something to read.</p>$l$, $l$
<p><strong>“I never keep anything up.”</strong> Nobody does in the first weeks. In a British study a new habit took <a href="https://www.ucl.ac.uk/news/2009/aug/how-long-does-it-take-form-habit">66 days on average</a> before it ran by itself, and a missed day didn’t set people back.</p>$l$),
    ('choosing-an-online-quran-learning-plan-for-your-personal-goals', 'after', $l$them needs a different week.</p>$l$, $l$
<p>Why two months? Because that is about how long it takes until something new becomes ordinary: <a href="https://www.ucl.ac.uk/news/2009/aug/how-long-does-it-take-form-habit">66 days</a>, by the count of researchers at University College London.</p>$l$),
    ('how-to-fit-quran-learning-into-a-busy-work-and-family-schedule', 'after', $l$not somebody who has stopped.</p>$l$, $l$
<p>The rule about two days in a row is not made up. People who <a href="https://www.ucl.ac.uk/news/2009/aug/how-long-does-it-take-form-habit">missed a single day</a> formed their new habit just as well, a study at University College London found. Those who kept skipping didn’t.</p>$l$),
    ('printable-weekly-quran-practice-planner', 'after', $l$is for the days in between.</li>$l$, $l$
<li>Print nine or ten sheets. It takes about that many weeks until practice runs by itself: <a href="https://www.ucl.ac.uk/news/2009/aug/how-long-does-it-take-form-habit">66 days on average</a>, in a British study of new habits.</li>$l$),
    ('one-to-one-quran-classes-for-busy-working-adults', 'after', $l$is a lesson at midnight for you.$l$, $l$ You need <a href="https://www.cdc.gov/sleep/about/index.html">at least seven hours</a> like every other adult, and no teacher can replace them.$l$),
    ('online-quran-classes-for-kids-usa', 'after', $l$of them are done with the day.$l$, $l$ That is as it should be, because a child between 6 and 12 needs <a href="https://www.cdc.gov/sleep/about/index.html">9 to 12 hours of sleep</a>.$l$),
    ('hifz-revision-with-school', 'after', $l$them.</li>
<li>Don’t touch sleep.$l$, $l$ Between the ages of 6 and 12 a child needs <a href="https://www.cdc.gov/sleep/about/index.html">nine to twelve hours</a>, and a teenager eight to ten.$l$),
    ('online-quran-classes-for-teenagers-in-australia', 'after', $l$often suits them better than four. $l$, $l$Much later is too late, because at that age they need <a href="https://www.cdc.gov/sleep/about/index.html">8 to 10 hours of sleep</a>. $l$),
    ('how-to-choose-online-quran-class-timings-for-your-children', 'after', $l$teacher</td></tr>
</tbody></table>
<$l$, $l$p>If seven o’clock tempts you for a small child, count back from the morning. At primary school a child needs <a href="https://www.cdc.gov/sleep/about/index.html">between nine and twelve hours of sleep</a>.</p>
<$l$),
    ('how-to-find-a-patient-and-experienced-quran-teacher-for-young-children', 'after', $l$children are finished for the day.$l$, $l$ Between the ages of three and five they still need <a href="https://www.cdc.gov/sleep/about/index.html">10 to 13 hours of sleep</a> a day.$l$),
    ('prepare-child-first-online-quran-trial', 'after', $l$face and not the ceiling?</li>$l$, $l$
<li>Stop the film in the next room. A video call between two people doesn’t need much, <a href="https://support.zoom.com/hc/en/article?id=zm_kb&amp;sysparm_article=KB0060748">0.6 megabits a second in each direction</a> by Zoom’s figures, but it needs it all the time.</li>$l$),
    ('online-quran-lesson-setup-accessibility', 'after', $l$screen and shares it as a PDF.</p>$l$, $l$
<p>Your internet is probably fast enough. For a clear picture between two people Zoom asks for <a href="https://support.zoom.com/hc/en/article?id=zm_kb&amp;sysparm_article=KB0060748">0.6 megabits a second in each direction</a>, and for 1.2 in HD.</p>$l$),
    ('online-quran-lesson-setup-accessibility', 'after', $l$information by colour only</td></tr>$l$, $l$
<tr><td>Keeping your place on the line</td><td>A cream page instead of a white one, more space between the lines and nothing underlined, as the <a href="https://www.bdadyslexia.org.uk/advice/employers/creating-a-dyslexia-friendly-workplace/dyslexia-friendly-style-guide">British Dyslexia Association</a> suggests</td></tr>$l$),
    ('online-quran-class-fees-usa-comparison', 'after', $l$has unlimited hours.</li>
</ul>
<$l$, $l$p>Look twice at free trials, ours included. The Federal Trade Commission tells people to find out <a href="https://consumer.ftc.gov/articles/getting-and-out-free-trials-auto-renewals-and-negative-option-subscriptions">how long the trial lasts, how to cancel and by when</a>, and to look for boxes that somebody has already checked for them.</p>
<$l$),
    ('questions-before-quran-course-enrolment', 'after', $l$something that nobody wrote down.</p>$l$, $l$
<p>Before a free trial, ask what happens on the day after it ends. <a href="https://consumer.ftc.gov/articles/getting-and-out-free-trials-auto-renewals-and-negative-option-subscriptions">How long it lasts and how you get out of it</a> are the first things to find out, says the American consumer agency FTC. Ours is over after three days. We never asked for a card, so nothing can be charged.</p>$l$),
    ('private-online-quran-lessons-for-adults', 'after', $l$have ever tried to cancel a gym.$l$, $l$ The American consumer agency FTC says the same about free trials: know <a href="https://consumer.ftc.gov/articles/getting-and-out-free-trials-auto-renewals-and-negative-option-subscriptions">how and by when you can cancel</a> before you sign up.$l$),
    ('online-quran-teacher-qualifications-child-safety-checks', 'after', $l$and Wales:</strong> a DBS check. $l$, $l$Until 2026 a private tutor could not get the higher kind, the Enhanced check. Since 21 January 2026 <a href="https://www.gov.uk/government/news/self-employed-workers-and-personal-employees-can-now-apply-for-enhanced-dbs-checks">tutors can apply for one themselves</a>, so you may ask to see it. $l$),
    ('online-quran-teacher-qualifications-child-safety-checks', 'after', $l$as the Blue Card in Queensland.$l$, $l$ <a href="https://aifs.gov.au/resources/resource-sheets/pre-employment-and-volunteer-screening-checks">Every state and territory has a law of its own</a>.$l$),
    ('online-quran-teacher-qualifications-child-safety-checks', 'swap', $l$again after a few weeks.</p>$l$, $l$again after two or three weeks.</p>$l$),
    ('online-quran-teacher-qualifications-child-safety-checks', 'swap', $l$During the <a href="/free-trial">free trial</a> use$l$, $l$The <a href="/free-trial">free trial</a> lasts three days, with lessons of 30 minutes. Use$l$),
    ('online-quran-classes-for-kids-uk', 'after', $l$to this without a discussion. $l$, $l$Since January 2026 private tutors can have an Enhanced DBS check as well, and the government explains <a href="https://www.gov.uk/guidance/private-individuals-employing-self-employed-workers-or-personal-employees">what parents should look for on it</a>. $l$),
    ('how-to-choose-a-qualified-online-quran-teacher-for-your-child-in-australia', 'swap', $l$its own check for people who work with children.$l$, $l$<a href="https://aifs.gov.au/resources/resource-sheets/pre-employment-and-volunteer-screening-checks">its own check for people who work with children</a>.$l$),
    ('quran-teacher-online-in-australia', 'after', $l$href="/blog/online-quran-teacher-qualifications-child-safety-checks">safety questions</a>.$l$, $l$ People who work with children in Australia need <a href="https://aifs.gov.au/resources/resource-sheets/pre-employment-and-volunteer-screening-checks">a check from their state or territory</a>. Ask what takes its place when a teacher lives abroad.$l$),
    ('choose-online-quran-classes-kids', 'after', $l$payment link, look elsewhere.</p>$l$, $l$
<p>For England the government has written <a href="https://www.gov.uk/government/publications/guidance-for-parents-and-carers-on-safeguarding-children-in-out-of-school-settings/using-after-school-clubs-tuition-and-community-activities">a guide for parents about tutors and clubs</a>. Most of what it tells you to ask makes sense for an online school in any country.</p>$l$),
    ('online-quran-classes-for-girls-with-female-teachers-in-australia', 'after', $l$whether lessons are recorded.</li>$l$, $l$
<li>Look at the wall behind her. The eSafety Commissioner asks parents to keep <a href="https://www.esafety.gov.au/parents/issues-and-advice/privacy-child">school uniforms, full names and locations</a> out of children’s pictures, and a video call is a picture too.</li>$l$),
    ('online-quran-classes-uk-school-schedule', 'after', $l$Maghrib is already prayed.</p>$l$, $l$
<p>The jumps in the table come from the clocks. In 2027 they <a href="https://www.gov.uk/when-do-the-clocks-change">go forward on 28 March and back on 31 October</a>.</p>$l$),
    ('online-quran-classes-for-beginners-uk', 'swap', $l$The clocks change on 28 March and 31 October 2027,$l$, $l$<a href="https://www.gov.uk/when-do-the-clocks-change">The clocks change on 28 March and 31 October 2027</a>,$l$),
    ('online-quran-classes-europe-time-zones', 'after', $l$their clocks at the same moment.$l$, $l$ The rule behind the dates is <a href="https://transport.ec.europa.eu/transport-themes/summertime_en">the last Sunday in March and the last Sunday in October</a>.$l$),
    ('online-quran-classes-new-zealand-time-zones', 'after', $l$forward one hour.</li>
</ul>
<p>$l$, $l$The rule behind these dates: daylight saving runs <a href="https://www.govt.nz/browse/recreation-and-the-environment/daylight-saving/">from the last Sunday in September to the first Sunday in April</a>.</p>
<p>$l$),
    ('online-quran-lessons-usa-time-zones', 'after', $l$the clocks change in most states.$l$, $l$ It is always <a href="https://www.nist.gov/pml/time-and-frequency-division/popular-links/daylight-saving-time-dst">the second Sunday in March and the first Sunday in November</a>.$l$),
    ('choose-online-quran-teacher-usa', 'swap', $l$American clocks change in March and November.$l$, $l$<a href="https://www.nist.gov/pml/time-and-frequency-division/popular-links/daylight-saving-time-dst">American clocks change in March and November</a>.$l$),
    ('female-quran-teacher-online-usa', 'after', $l$teachers live, and some hours fill up.$l$, $l$ When <a href="https://www.nist.gov/pml/time-and-frequency-division/popular-links/daylight-saving-time-dst">your clocks change</a> in March and November and hers don’t, the gap moves by an hour as well.$l$),
    ('online-quran-classes-for-adults-canada', 'swap', $l$British Columbia, Alberta, Saskatchewan and Manitoba$l$, $l$<a href="https://www2.gov.bc.ca/gov/content/governments/celebrating-british-columbia/daylight-saving-time">British Columbia</a>, <a href="https://www.alberta.ca/albertas-new-time-system-abt">Alberta</a>, Saskatchewan and <a href="https://www.gov.mb.ca/timechange/">Manitoba</a>$l$),
    ('online-quran-classes-for-kids-canada', 'swap', $l$The western provinces$l$, $l$<a href="https://www2.gov.bc.ca/gov/content/governments/celebrating-british-columbia/daylight-saving-time">British Columbia</a>, <a href="https://www.alberta.ca/albertas-new-time-system-abt">Alberta</a> and <a href="https://www.gov.mb.ca/timechange/">Manitoba</a>$l$),
    ('best-online-quran-reading-and-tajweed-classes-in-australia', 'swap', $l$during summer, so always give$l$, $l$during summer, because <a href="https://www.nsw.gov.au/about-nsw/daylight-saving">New South Wales moves its clocks</a> and Queensland doesn’t. So always give$l$),
    ('online-quran-classes-for-adults-australia', 'swap', $l$New South Wales, Victoria, South Australia, Tasmania$l$, $l$<a href="https://www.nsw.gov.au/about-nsw/daylight-saving">New South Wales</a>, Victoria, South Australia, <a href="https://www.dpac.tas.gov.au/about-us/daylight-saving-in-tasmania">Tasmania</a>$l$),
    ('flexible-online-quran-classes-for-children-in-australia', 'swap', $l$Some families stop,$l$, $l$Every state has <a href="https://www.australia.com/en/facts-and-planning/when-to-go/australian-school-holidays.html">holiday dates of its own</a>. Some families stop then,$l$),
    ('best-online-quran-classes-for-adults-in-australia', 'after', $l$dollars, for how many lessons?$l$, $l$ Ask your bank, too. It may add <a href="https://moneysmart.gov.au/glossary/international-transaction-fee">an international transaction fee</a>, even when the price is in Australian dollars.$l$),
    ('online-quran-classes-kids-uae-school-routine', 'after', $l$Weekends and school holidays</h2>
<p>$l$, $l$In the school year 2026–27 the <a href="https://www.moe.gov.ae/En/MediaCenter/News/Pages/MOE-announces-the-academic-calendar-for-the-next-3-years.aspx">Ministry of Education’s calendar</a> ends the winter break on 3 January, has a spring break from 5 to 11 April and closes the year on 2 July. It is for public schools and for private schools with the Ministry’s curriculum. Other schools may have other dates.</p>
<p>$l$),
    ('online-hifz-classes-uae-routine', 'after', $l$continue during travel and Eid.$l$, $l$ In the <a href="https://www.moe.gov.ae/En/MediaCenter/News/Pages/MOE-announces-the-academic-calendar-for-the-next-3-years.aspx">Ministry’s school calendar</a> the spring break of 2027 is from 5 to 11 April.$l$),
    ('sabaq-sabqi-manzil-explained', 'after', $l$students are tempted to skip.</p>$l$, $l$
<p>How often should an old page come back? Psychologists have asked the same question. More than 1,350 people learned a set of facts, and those who had to know them <a href="https://doi.org/10.1111/j.1467-9280.2008.02209.x">a year later</a> did best when they went over them again after roughly three to five weeks. A hafiz who recites one juz a day meets every page again after 30 days.</p>$l$),
    ('quranic-arabic-roadmap-first-year', 'after', $l$before you write it on a card.$l$, $l$ Go back to them after two days. When people had to know something a week later, <a href="https://doi.org/10.1111/j.1467-9280.2008.02209.x">a gap of one and a half to three days</a> between learning and repeating worked best.$l$),
    ('how-long-does-hifz-take-online', 'after', $l$and it takes longer to clean.</p>$l$, $l$
<p>The Prophet ﷺ told people to keep going back to the Quran, because it slips away more easily than a camel from its rope (Sahih al-Bukhari 5033). In these years you notice what he meant.</p>$l$),
    ('is-my-child-ready-for-hifz', 'after', $l$year feels easier than the third.$l$, $l$ The Prophet ﷺ compared somebody who knows the Quran by heart to the owner of tied camels: he keeps them as long as he keeps them tied (Sahih al-Bukhari 5031).$l$),
    ('online-hifz-classes-how-it-works', 'after', $l$the old ones go on.</li>
</ul>
<$l$, $l$p>The listening is worth more than it looks, because saying a page from memory is what makes it stay. In <a href="https://doi.org/10.1111/j.1467-9280.2006.01693.x">a well-known experiment</a>, students who tried to recall a text knew more of it a week later than students who had read it again. The second group had felt surer of themselves.</p>
<$l$),
    ('learn-quranic-arabic-online-beginners-guide', 'after', $l$back and not only the meaning.$l$, $l$ Say the meaning before you turn the card over, even if you have to guess: <a href="https://doi.org/10.1111/j.1467-9280.2006.01693.x">trying to remember</a> does more for you than reading the word again.$l$),
    ('quran-translation-tafseer-beginners', 'after', $l$its main theme in your own words.$l$, $l$ Close the book first, because <a href="https://doi.org/10.1111/j.1467-9280.2006.01693.x">what you recall by yourself</a> stays longer than what you read twice.$l$),
    ('online-quran-lessons-for-university-students-in-australia', 'after', $l$other on Fridays after Jumu’ah.$l$, $l$ You may know the trick from your exams: <a href="https://doi.org/10.1111/j.1467-9280.2006.01693.x">testing yourself</a> beats reading your notes again.$l$),
    ('online-quran-reading-lessons-for-adults-choosing-a-teacher', 'after', $l$whether it has stayed.</li>
</ul>$l$, $l$
<p>The free day does no harm. In a <a href="https://doi.org/10.1037/0033-2909.132.3.354">review of 317 experiments</a>, practice with gaps in it lasted longer than the same practice in one go.</p>$l$),
    ('noorani-qaida-for-adults-online', 'after', $l$it in the lesson repeats a lot.$l$, $l$ Your memory likes <a href="https://doi.org/10.1037/0033-2909.132.3.354">small portions on several days</a> better than one long evening, and that has been tested hundreds of times.$l$),
    ('online-quran-reading-improvement-classes-for-adults-and-children', 'after', $l$progress and keeps you spelling.</p>$l$, $l$
<p>But read it on seven days, and not seven times on Sunday. <a href="https://doi.org/10.1037/0033-2909.132.3.354">Practice spread over days</a> lasts longer than the same practice in one evening.</p>$l$),
    ('online-quran-classes-for-adults-with-flexible-timings', 'after', $l$three times, take the ordinary one.$l$, $l$ What you <a href="https://doi.org/10.1037/0033-2909.132.3.354">come back to on several days</a> stays longer than what you do in one sitting.$l$),
    ('how-adults-can-improve-their-quran-reading-with-an-online-teacher', 'after', $l$the two, keep the ten minutes.$l$, $l$ Little and often is one of <a href="https://doi.org/10.1037/0033-2909.132.3.354">the best-tested findings about learning</a>, and it doesn’t only hold for the Quran.$l$),
    ('online-tajweed-classes-adults-uae', 'after', $l$one long session at the weekend$l$, $l$, as <a href="https://doi.org/10.1037/0033-2909.132.3.354">experiments on spaced practice</a> have shown again and again$l$),
    ('how-adults-can-choose-the-right-online-tajweed-lessons', 'after', $l$repetitions and very little time.$l$, $l$ Repetitions <a href="https://doi.org/10.1037/0033-2909.132.3.354">on different days</a> do more than the same number in one evening.$l$),
    ('adult-quran-beginner-first-month', 'after', $l$the line you are on.</li>
</ul>$l$, $l$
<p>The first two minutes matter more than they look. Meeting <a href="https://doi.org/10.1037/0033-2909.132.3.354">yesterday’s letters again today</a> is what keeps them.</p>$l$),
    ('returning-to-quran-study-adults', 'after', $l$read on most of the other days.$l$, $l$ Coming back to a page <a href="https://doi.org/10.1037/0033-2909.132.3.354">on several days</a> does more than one long session.$l$),
    ('how-to-choose-an-online-quran-teacher-as-an-adult-learner', 'after', $l$own is gone by the evening.</p>$l$, $l$
<p>There is a simple test in the <a href="https://journals.sagepub.com/doi/10.3102/003465430298487">research on feedback</a>. After a correction you should know three things: what you are aiming at, how close you were, and what to do next.</p>$l$),
    ('what-to-look-for-in-one-to-one-online-tajweed-lessons', 'after', $l$you only believe it?</li>
</ul>
<$l$, $l$p>Two researchers who went through the studies on feedback say that a good correction answers <a href="https://journals.sagepub.com/doi/10.3102/003465430298487">three questions</a>: where am I going, how am I doing, and what comes next? Listen for the third, because you need it at home.</p>
<$l$),
    ('female-quran-teacher-online-for-women-and-girls', 'after', $l$her again on Thursday?</li>
</ul>$l$, $l$
<p>The second question has research behind it. <a href="https://journals.sagepub.com/doi/10.3102/003465430298487">Feedback helps</a> when it tells you what to do next. “Not quite” doesn’t.</p>$l$),
    ('online-quran-classes-adults-reverts-usa', 'after', $l$has to be understood goes faster.$l$, $l$ And the Prophet ﷺ named no age when he said that the best of you are those who learn the Quran and teach it (Sahih al-Bukhari 5027).$l$),
    ('can-i-learn-quran-by-myself', 'after', $l$nobody should stop because of them.$l$, $l$ The one who finds it hard and goes on has a double reward, the Prophet ﷺ said (Sahih al-Bukhari 4937).$l$),
    ('online-quran-classes-for-reverts-finding-the-right-learning-support', 'after', $l$try the same word eight times.$l$, $l$ The eighth try counts as well: the Prophet ﷺ promised two rewards to people who read with difficulty (Sahih al-Bukhari 4937).$l$),
    ('female-quran-teachers-for-online-reading-and-tajweed-lessons', 'after', $l$voice alone does not explain.</p>$l$, $l$
<p>Women have handed on the sound of the Quran from the beginning. How the Prophet ﷺ paused after every ayah of al-Fatihah, we know from Umm Salamah (Sunan Abi Dawud 4001).</p>$l$),
    ('arabic-for-quran-readers', 'after', $l$words look like cousins and aren’t.$l$, $l$ You can also look a word up in the <a href="https://corpus.quran.com/">Quranic Arabic Corpus</a> of the University of Leeds, which names the root of every word that has one.$l$),
    ('online-tafseer-classes-what-you-learn', 'after', $l$you can read it again at home.$l$, $l$ For a single word there is also the <a href="https://corpus.quran.com/">Quranic Arabic Corpus</a> of the University of Leeds, which shows how each word of the Quran is built.$l$),
    ('quran-translation-and-arabic-difference', 'after', $l$without help takes much longer.$l$, $l$ Where you get stuck, the <a href="https://corpus.quran.com/">Quranic Arabic Corpus</a> of the University of Leeds explains the grammar of every single word.$l$),
    ('makharij-explained-for-beginners', 'after', $l$idgham and ikhfa.</li></ol>
<h2>$l$, $l$Who counted 17 makharij?</h2>
<p>The number is in a poem that Tajweed students still learn by heart. Its author, Ibn al-Jazari, was born in Damascus and died in 1429. <a href="https://github.com/OpenITI/0850AH/blob/master/data/0833IbnJazari/0833IbnJazari.ManzumaJazariyya/0833IbnJazari.ManzumaJazariyya.Shamela0012093-ara1">His chapter on the letters</a> begins like this:</p>
<p><span lang="ar" dir="rtl">مخارج الحروف سبعة عشر … على الذي يختاره من اختبر</span></p>
<p>“The places of the letters are seventeen, in the view chosen by those who have tried them.” In his large book on the readings, an-Nashr (volume 1, pages 198 and 199), he adds that many scholars counted 16, because they gave the long vowels no place of their own, and some 14, because they also put <span lang="ar" dir="rtl">ل</span>, <span lang="ar" dir="rtl">ن</span> and <span lang="ar" dir="rtl">ر</span> together. The letters sound the same in every count.</p>
<h2>$l$),
    ('makharij-explained-for-beginners', 'swap', $l$teachers count the points slightly differently, so ask your teacher which scheme their course follows and$l$, $l$scholars counted 16 or 14, because they put neighbouring places together. The sounds are the same, so$l$),
    ('makharij-explained-for-beginners', 'after', $l$أَحْ) to hear the exact place.$l$, $l$ Ibn al-Jazari gives the same test in an-Nashr.$l$),
    ('heavy-letters-in-arabic', 'after', $l$rises towards the roof of the mouth.$l$, $l$ Students know the phrase from <a href="https://github.com/OpenITI/0850AH/blob/master/data/0833IbnJazari/0833IbnJazari.ManzumaJazariyya/0833IbnJazari.ManzumaJazariyya.Shamela0012093-ara1">a poem by Ibn al-Jazari</a>, who died in 1429.$l$),
    ('qalqalah-letters', 'after', $l$is clearest when you stop.</p>$l$, $l$
<p><a href="https://github.com/OpenITI/0850AH/blob/master/data/0833IbnJazari/0833IbnJazari.ManzumaJazariyya/0833IbnJazari.ManzumaJazariyya.Shamela0012093-ara1">Ibn al-Jazari</a>, who died in 1429, has one line about it in the poem from which students learn the phrase quṭbu jadd:</p>
<p><span lang="ar" dir="rtl">وبينن مقلقلا إن سكنا … وإن يكن في الوقف كان أبينا</span></p>
<p>Make the echo clear when the letter has no vowel. When you stop on it, it is clearer still.</p>$l$),
    ('qalqalah-letters', 'swap', $l$end in the Hafs reading.$l$, $l$end, in <a href="https://quranenc.com/en/home">the Hafs text</a>.$l$),
    ('noon-sakinah-and-tanween-rules', 'after', $l$only comes at the end of one.</p>$l$, $l$
<p>The four rules are often learned from a poem. <a href="https://github.com/OpenITI/1225AH/blob/master/data/1208SulaymanJamzuriAffandi/1208SulaymanJamzuriAffandi.TuhfatAtfal/1208SulaymanJamzuriAffandi.TuhfatAtfal.Shamela0009632-ara1">Tuhfat al-Atfal</a>, “the gift for children”, has 61 lines, and Sulayman al-Jamzuri finished it in the year 1198 (1784). After the greeting it goes straight to the noon:</p>
<p><span lang="ar" dir="rtl">للنون إن تسكن وللتنوين … أربع أحكام فخذ تبييني</span></p>
<p>“A noon without a vowel, and the tanween, have four rules. Take my explanation.” Many students still learn it by heart.</p>$l$),
    ('ikhfa-letters', 'after', $l$practise those four first.</p>
<h2>$l$, $l$One verse that holds all fifteen</h2>
<p>You don’t have to learn a list. Sulayman al-Jamzuri put the fifteen letters into one verse of <a href="https://github.com/OpenITI/1225AH/blob/master/data/1208SulaymanJamzuriAffandi/1208SulaymanJamzuriAffandi.TuhfatAtfal/1208SulaymanJamzuriAffandi.TuhfatAtfal.Shamela0009632-ara1">Tuhfat al-Atfal</a>, his poem for beginners of 1784. Take the first letter of every word:</p>
<p><span lang="ar" dir="rtl">صف ذا ثنا كم جاد شخص قد سما … دم طيبا زد في تقى ضع ظالما</span></p>
<p>The first half gives <span lang="ar" dir="rtl">ص ذ ث ك ج ش ق س</span>, the second <span lang="ar" dir="rtl">د ط ز ف ت ض ظ</span>. Eight and seven make fifteen. In English it says roughly: describe somebody worthy of praise; how generous is a person who has risen high; stay good, grow in piety, and leave the wrongdoer.</p>
<h2>$l$),
    ('izhar-letters', 'after', $l$two thirds of all of them.</p>$l$, $l$
<p>The table has the same order as <a href="https://github.com/OpenITI/1225AH/blob/master/data/1208SulaymanJamzuriAffandi/1208SulaymanJamzuriAffandi.TuhfatAtfal/1208SulaymanJamzuriAffandi.TuhfatAtfal.Shamela0009632-ara1">Tuhfat al-Atfal</a>, the poem of 1784 from which many students learn the rule:</p>
<p><span lang="ar" dir="rtl">همز فهاء ثم عين حاء … مهملتان ثم غين خاء</span></p>
<p>“Hamza, then ha; then ʿayn and ḥa, the two without dots; then ghayn and kha.”</p>$l$),
    ('idgham-letters', 'swap', $l$counts. Before <span lang="ar" dir="rtl">ل</span> and <span lang="ar" dir="rtl">ر</span> nothing is left of the noon.$l$, $l$counts: idgham with ghunnah. Before <span lang="ar" dir="rtl">ل</span> and <span lang="ar" dir="rtl">ر</span> nothing is left of the noon: idgham without ghunnah. There is a short test further down.$l$),
    ('idgham-letters', 'after', $l$nothing to merge into.</li>
</ul>$l$, $l$
<p>The first exception is in <a href="https://github.com/OpenITI/1225AH/blob/master/data/1208SulaymanJamzuriAffandi/1208SulaymanJamzuriAffandi.TuhfatAtfal/1208SulaymanJamzuriAffandi.TuhfatAtfal.Shamela0009632-ara1">Tuhfat al-Atfal</a>, the poem of 1784 from which many students learn the rules. It names two of the four words, dunya and sinwan:</p>
<p><span lang="ar" dir="rtl">إلا إذا كانا بكلمة فلا … تدغم كدنيا ثم صنوان تلا</span></p>
<p>“Except when the two are in one word. Then don’t merge, as in dunya and then sinwan.”</p>$l$),
    ('iqlab-letter-and-examples', 'after', $l$with; the length is the same.</p>
<$l$, $l$p><a href="https://github.com/OpenITI/1225AH/blob/master/data/1208SulaymanJamzuriAffandi/1208SulaymanJamzuriAffandi.TuhfatAtfal/1208SulaymanJamzuriAffandi.TuhfatAtfal.Shamela0009632-ara1">Tuhfat al-Atfal</a>, a poem for beginners from 1784, needs one line for all of it:</p>
<p><span lang="ar" dir="rtl">والثالث الإقلاب عند الباء … ميما بغنة مع الإخفاء</span></p>
<p>“The third is iqlab, before the ba: into a meem, with ghunnah and with ikhfa.”</p>
<$l$),
    ('sun-and-moon-letters', 'swap', $l$an old line: <span lang="ar" dir="rtl">ابغ حجك وخف عقيمه</span>. All the others are sun letters.$l$, $l$four words of <a href="https://github.com/OpenITI/1225AH/blob/master/data/1208SulaymanJamzuriAffandi/1208SulaymanJamzuriAffandi.TuhfatAtfal/1208SulaymanJamzuriAffandi.TuhfatAtfal.Shamela0009632-ara1">Tuhfat al-Atfal</a>, a poem from 1784: <span lang="ar" dir="rtl">ابغ حجك وخف عقيمه</span>. All the others are sun letters. The poem has a verse for them as well, in which you take the first letter of each word:</p>
<p><span lang="ar" dir="rtl">طب ثم صل رحما تفز ضف ذا نعم … دع سوء ظن زر شريفا للكرم</span>$l$),
    ('tajweed-rules-for-beginners', 'after', $l$changes in a particular position.$l$, $l$ The order is an old one: <a href="https://github.com/OpenITI/1225AH/blob/master/data/1208SulaymanJamzuriAffandi/1208SulaymanJamzuriAffandi.TuhfatAtfal/1208SulaymanJamzuriAffandi.TuhfatAtfal.Shamela0009632-ara1">Tuhfat al-Atfal</a>, the poem for beginners that al-Jamzuri wrote in 1784, also starts with the noon and ends with madd.$l$),
    ('noorani-qaida-lessons', 'after', $l$href="/courses/tajweed">Tajweed lessons</a>$l$, $l$, where many students learn <a href="https://github.com/OpenITI/1225AH/blob/master/data/1208SulaymanJamzuriAffandi/1208SulaymanJamzuriAffandi.TuhfatAtfal/1208SulaymanJamzuriAffandi.TuhfatAtfal.Shamela0009632-ara1">Tuhfat al-Atfal</a> by heart, 61 lines on the rules of noon, meem and madd$l$),
    ('tajweed-practice-with-feedback', 'after', $l$pleasure and leave the rules alone.$l$, $l$ What counts is that it happens. <a href="https://github.com/OpenITI/0850AH/blob/master/data/0833IbnJazari/0833IbnJazari.ManzumaJazariyya/0833IbnJazari.ManzumaJazariyya.Shamela0012093-ara1">Ibn al-Jazari</a>, whose poem on Tajweed has been learned by heart for six hundred years, says that nothing stands between those who have Tajweed and those who don’t except the exercise of one’s jaw:</p>
<p><span lang="ar" dir="rtl">وليس بينه وبين تركه … إلا رياضة امرئ بفكه</span>$l$),
    ('quran-reading-with-tajweed-choosing-the-right-learning-approach', 'after', $l$first. Good teachers mix them.</p>$l$, $l$
<p><a href="https://github.com/OpenITI/0850AH/blob/master/data/0833IbnJazari/0833IbnJazari.ManzumaJazariyya/0833IbnJazari.ManzumaJazariyya.Shamela0012093-ara1">Ibn al-Jazari</a>, who died in 1429, doesn’t describe Tajweed as a list of rules. He calls it giving every letter its due, and says that only practice gets you there.</p>$l$),
    ('common-tajweed-mistakes', 'after', $l$phrase <em>khuṣṣa ḍaghṭin qiẓ</em>$l$, $l$ from <a href="https://github.com/OpenITI/0850AH/blob/master/data/0833IbnJazari/0833IbnJazari.ManzumaJazariyya/0833IbnJazari.ManzumaJazariyya.Shamela0012093-ara1">Ibn al-Jazari’s poem</a>$l$),
    ('ikhfa-letters', 'swap', $l$the Hafs text,$l$, $l$<a href="https://quranenc.com/en/home">the Hafs text</a>,$l$),
    ('izhar-letters', 'swap', $l$the Hafs text,$l$, $l$<a href="https://quranenc.com/en/home">the Hafs text</a>,$l$),
    ('idgham-letters', 'swap', $l$the Hafs text.$l$, $l$<a href="https://quranenc.com/en/home">the Hafs text</a>.$l$),
    ('iqlab-letter-and-examples', 'swap', $l$the Hafs text:$l$, $l$<a href="https://quranenc.com/en/home">the Hafs text</a>:$l$),
    ('noon-sakinah-and-tanween-rules', 'swap', $l$the Hafs text,$l$, $l$<a href="https://quranenc.com/en/home">the Hafs text</a>,$l$),
    ('sun-and-moon-letters', 'swap', $l$the Hafs text$l$, $l$<a href="https://quranenc.com/en/home">the Hafs text</a>$l$),
    ('tanween-in-arabic', 'swap', $l$the Hafs text,$l$, $l$<a href="https://quranenc.com/en/home">the Hafs text</a>,$l$),
    ('arabic-harakat', 'swap', $l$the Hafs text$l$, $l$<a href="https://quranenc.com/en/home">the Hafs text</a>$l$),
    ('juz-amma-surahs', 'swap', $l$the printed Hafs text,$l$, $l$<a href="https://quranenc.com/en/home">the Hafs text</a>,$l$),
    ('best-online-tajweed-classes-in-australia', 'swap', $l$<ol>
<li><a href="/blog/makharij-explained-for-beginners">Where each letter is made</a>, and which letters are <a href="/blog/heavy-letters-in-arabic">heavy</a>.</li>
<li>The rules of <a href="/blog/noon-sakinah-and-tanween-rules">noon sakinah and tanween</a>, and those of meem.</li>
<li>Ghunnah and qalqalah.</li>
<li>The lengths of the long vowels.</li>
<li><a href="/blog/quran-stop-signs">Where to stop</a> and how to begin again.</li>
</ol>$l$, $l$<table><thead><tr><th scope="col">Topic</th><th scope="col">An example you can test</th></tr></thead><tbody>
<tr><td><a href="/blog/makharij-explained-for-beginners">Where each letter is made</a>, and which letters are <a href="/blog/heavy-letters-in-arabic">heavy</a></td><td><span lang="ar" dir="rtl">قُلْ</span> (112:1): the q comes from the very back of the tongue</td></tr>
<tr><td>The rules of <a href="/blog/noon-sakinah-and-tanween-rules">noon sakinah and tanween</a>, and those of meem</td><td><span lang="ar" dir="rtl">مِن شَرِّ</span> (113:2): the n is hidden in the nose</td></tr>
<tr><td>Ghunnah and <a href="/blog/qalqalah-letters">qalqalah</a></td><td><span lang="ar" dir="rtl">إِنَّآ</span> (108:1): the n is held for two counts</td></tr>
<tr><td>The lengths of the long vowels</td><td><span lang="ar" dir="rtl">ٱلضَّآلِّينَ</span> (1:7): the longest sound in al-Fatihah</td></tr>
<tr><td><a href="/blog/quran-stop-signs">Where to stop</a> and how to begin again</td><td><span lang="ar" dir="rtl">أَحَدٌ</span> (112:1): at the end of the ayah the vowel goes and the d bounces</td></tr>
</tbody></table>$l$),
    ('online-quran-classes-for-girls-with-female-teachers-in-australia', 'swap', $l$them. A girl who is new to the letters starts with <a href="/courses/noorani-qaida">Noorani Qaida</a>, one who reads slowly with <a href="/courses/quran-nazara">Quran reading with Tajweed</a>. If$l$, $l$them.</p>
<table><thead><tr><th scope="col">Your daughter…</th><th scope="col">Course</th></tr></thead><tbody>
<tr><td>is new to the letters</td><td><a href="/courses/noorani-qaida">Noorani Qaida</a></td></tr>
<tr><td>reads, but slowly</td><td><a href="/courses/quran-nazara">Quran reading with Tajweed</a></td></tr>
<tr><td>reads well and learns quickly by ear</td><td><a href="/courses/hifz-quran">Hifz</a>, beginning with short surahs</td></tr>
<tr><td>asks what it all means</td><td><a href="/courses/quran-translation">Quran translation and Tafseer</a></td></tr>
</tbody></table>
<p>If$l$),
    ('online-quran-classes-for-boys-in-australia', 'swap', $l$<ul>
<li>Read one line to Grandma on the phone on Friday.</li>
<li>Learn Surah al-Asr well enough to recite it in his own prayer.</li>
<li>Beat last week: the same line with one mistake fewer.</li>
<li>Later on, lead his little brother in prayer at home.</li>
</ul>$l$, $l$<table><thead><tr><th scope="col">The goal</th><th scope="col">What the lessons do for it</th></tr></thead><tbody>
<tr><td>Read one line to Grandma on the phone on Friday</td><td>The same line in every lesson of the week, until it runs</td></tr>
<tr><td>Learn Surah al-Asr (103) well enough for his own prayer</td><td>One ayah at a time. It has three</td></tr>
<tr><td>Beat last week</td><td>The same line again, with one mistake fewer. The teacher keeps the score</td></tr>
<tr><td>Later on, lead his little brother in prayer at home</td><td>Al-Fatihah and two short surahs, from beginning to end without help</td></tr>
</tbody></table>$l$),
    ('how-to-find-a-patient-and-experienced-quran-teacher-for-young-children', 'swap', $l$<ul>
<li><strong>Silence.</strong> After a question the teacher counts to five in their head before helping.</li>
<li><strong>Small steps.</strong> When a word is too hard, they go back to the letter.</li>
<li><strong>Change.</strong> Something different happens every five minutes or so.</li>
<li><strong>A face.</strong> They look at your child and not only at the page.</li>
<li><strong>A good ending.</strong> The last thing your child does is something they can do.</li>
</ul>$l$, $l$<table><thead><tr><th scope="col">Watch for</th><th scope="col">A patient teacher</th><th scope="col">An impatient one</th></tr></thead><tbody>
<tr><td>Silence</td><td>Counts to five in their head before helping</td><td>Gives the answer after one second</td></tr>
<tr><td>Small steps</td><td>Goes back to the letter when a word is too hard</td><td>Says the word again, only louder</td></tr>
<tr><td>Change</td><td>Does something different every five minutes or so</td><td>Goes through the row from beginning to end</td></tr>
<tr><td>The face</td><td>Looks at your child</td><td>Looks at the page</td></tr>
<tr><td>The ending</td><td>Finishes with something your child can do</td><td>Finishes with a mistake, because the time is up</td></tr>
</tbody></table>$l$),
    ('online-quran-reading-lessons-for-adults-choosing-a-teacher', 'after', $l$try harder, take note.</p>
<h2>$l$, $l$The same three lessons with one letter</h2>
<p>For example, you read <span lang="ar" dir="rtl">نَعْبُدُ</span> (1:5) and the ʿayn in it turns into a plain “a”. Then the three lessons can go like this:</p>
<table><thead><tr><th scope="col">Lesson</th><th scope="col">The teacher</th><th scope="col">You</th></tr></thead><tbody>
<tr><td>1</td><td>Hears it, writes it down and tells you at the end that this is where you begin</td><td>Read on. You had not noticed</td></tr>
<tr><td>2</td><td>Shows you where in the throat it is made. The letter alone, then the word, then the verse</td><td>Say it twenty times, and get it right on the fourth and the eleventh</td></tr>
<tr><td>3</td><td>Lets you read all of al-Fatihah and says nothing about it beforehand</td><td>Get it right by yourself, or not. Now you both know</td></tr>
</tbody></table>
<h2>$l$),
    ('how-adults-can-improve-their-quran-reading-with-an-online-teacher', 'swap', $l$lecture.</p>$l$, $l$lecture. One week can look like this:</p>
<table><thead><tr><th scope="col">Day</th><th scope="col">What you do</th><th scope="col">Minutes</th></tr></thead><tbody>
<tr><td>Monday</td><td>Lesson. The page you avoid, and one correction</td><td>30</td></tr>
<tr><td>Tuesday</td><td>Only the corrected line, slowly, ten times</td><td>5</td></tr>
<tr><td>Wednesday</td><td>The whole page. Does the line still hold?</td><td>10</td></tr>
<tr><td>Thursday</td><td>Lesson. The same page first, then a new one</td><td>30</td></tr>
<tr><td>Friday to Sunday</td><td>Listen once, then read. And use the correction in your prayers</td><td>10 a day</td></tr>
</tbody></table>$l$),
    ('online-quran-classes-for-boys-in-australia', 'swap', $l$a father can do$l$, $l$can a father do?$l$),
    ('online-quran-classes-for-boys-in-australia', 'swap', $l$When his voice breaks$l$, $l$What if his voice breaks?$l$),
    ('online-quran-classes-for-boys-in-australia', 'swap', $l$<h2>Where he starts</h2>
<p>If$l$, $l$<h2>Where does he start?</h2>
<p>If$l$),
    ('how-to-choose-an-online-quran-teacher-as-an-adult-learner', 'swap', $l$Being younger or older than your teacher$l$, $l$What if your teacher is younger than you?$l$),
    ('how-to-choose-an-online-quran-teacher-as-an-adult-learner', 'swap', $l$<h2>Where to look</h2>
<p>Our$l$, $l$<h2>Where can you look?</h2>
<p>Our$l$),
    ('online-quran-classes-for-teenagers-in-australia', 'swap', $l$When they want to stop$l$, $l$What if they want to stop?$l$),
    ('online-quran-classes-for-teenagers-in-australia', 'swap', $l$Years 11 and 12$l$, $l$What about Years 11 and 12?$l$),
    ('adult-quran-beginner-first-month', 'swap', $l$ten minutes look like$l$, $l$do ten minutes look like?$l$),
    ('adult-quran-beginner-first-month', 'swap', $l$If a week goes wrong$l$, $l$What if a week goes wrong?$l$),
    ('how-adults-can-choose-the-right-online-tajweed-lessons', 'swap', $l$your answers mean$l$, $l$do your answers mean?$l$),
    ('how-adults-can-choose-the-right-online-tajweed-lessons', 'swap', $l$to fit it in$l$, $l$do you fit it in?$l$),
    ('how-adults-can-choose-the-right-online-tajweed-lessons', 'swap', $l$to say to the teacher$l$, $l$do you say to the teacher?$l$),
    ('online-quran-recitation-classes-with-personalised-feedback', 'swap', $l$Not every mistake matters equally</h2>
<p>A teacher who corrects everything stops you at every word. This$l$, $l$Which mistakes come first?</h2>
<p>The ones that change a word. A teacher who corrects everything stops you at every word, so this$l$),
    ('online-quran-recitation-classes-with-personalised-feedback', 'swap', $l$to do with it at home$l$, $l$do you do with it at home?$l$),
    ('online-quran-recitation-classes-with-personalised-feedback', 'swap', $l$When feedback hurts$l$, $l$What if feedback hurts?$l$),
    ('online-quran-lessons-for-university-students-in-australia', 'swap', $l$exams.</p>
<h2>Money</h2>
<p>Two$l$, $l$exams.</p>
<h2>What does it cost a student?</h2>
<p>Two$l$),
    ('what-to-look-for-in-one-to-one-online-tajweed-lessons', 'swap', $l$Before the call$l$, $l$What should you do before the call?$l$),
    ('what-to-look-for-in-one-to-one-online-tajweed-lessons', 'swap', $l$you can’t see in one lesson$l$, $l$can’t you see in one lesson?$l$),
    ('what-to-look-for-in-one-to-one-online-tajweed-lessons', 'swap', $l$one-to-one can’t do$l$, $l$can’t one-to-one do?$l$),
    ('online-hifz-classes-uae-routine', 'swap', $l$How lessons are usually structured$l$, $l$What happens in an online Hifz lesson?$l$),
    ('online-hifz-classes-uae-routine', 'swap', $l$Fitting Hifz into a UAE week</h2><p>The UAE uses Gulf Standard Time (UTC+4) all year, so the lesson slot stays fixed.$l$, $l$How does Hifz fit into a UAE week?</h2><p>At the same hour all year, because the UAE stays on Gulf Standard Time (UTC+4).$l$),
    ('online-hifz-classes-uae-routine', 'swap', $l$See <a href="/pricing">fees and packages</a> for lesson-frequency options.$l$, $l$Our plans have two, three or four lessons of 30 minutes; the <a href="/pricing">fees page</a> shows them.$l$),
    ('online-hifz-classes-uae-routine', 'swap', $l$Timing differs for every learner, which is why <a href="/blog/how-long-does-hifz-take-online">how long hifz takes online</a> avoids fixed promises.$l$, $l$At five new lines a day on five days a week the whole Quran takes about seven years, and with half a page four and a half. <a href="/blog/how-long-does-hifz-take-online">How long Hifz takes</a> has a calculator for your own pace.$l$),
    ('online-hifz-classes-uae-routine', 'swap', $l$Tracking progress$l$, $l$How will we see progress?$l$),
    ('online-quran-lessons-uae-families', 'swap', $l$One clock all year</h2><p>The whole UAE uses Gulf Standard Time (UTC+4) and does not observe$l$, $l$Do the clocks change in the UAE?</h2><p>No, the whole UAE uses Gulf Standard Time (UTC+4) all year and has no$l$),
    ('online-quran-lessons-uae-families', 'swap', $l$Plan around your own school and work week</h2><p>Many UAE schools and workplaces moved to a Saturday–Sunday weekend in 2022, but timetables still vary by emirate, school and employer, and Friday prayer shapes the day for many families.$l$, $l$Which hours suit a UAE school week?</h2><p>The ones you can keep every week. Many UAE schools and workplaces moved to a Saturday–Sunday weekend in 2022, but timetables still vary by emirate, school and employer, and Friday prayer shapes the day for many families. For schools with the Ministry’s curriculum <a href="https://moe.gov.ae/en/guides/Pages/Academic-calendar-2026-2027.aspx">the year 2026–27</a> ends on 2 July, with a spring break of one week from 5 April.$l$),
    ('online-quran-lessons-uae-families', 'swap', $l$Teaching language and teacher preference</h2><p>Families$l$, $l$In which language will the teacher explain?</h2><p>In English or Arabic, and some of our teachers also in Urdu. Families$l$),
    ('online-quran-lessons-uae-families', 'swap', $l$Choose the course before the quote</h2><p>A$l$, $l$Which course should you ask for?</h2><p>The one that fits today’s reading. A$l$),
    ('online-quran-lessons-uae-families', 'swap', $l$Ask for the fee in AED, the number and length of lessons, how payment works and how rescheduling is handled,$l$, $l$Our lessons last 30 minutes, and you choose two, three or four a week. Ask for the fee in AED, how payment works and how a lesson is moved,$l$),
    ('online-quran-lessons-uae-families', 'swap', $l$Online lessons, not a local branch</h2><p>All lessons take place online. The college does not operate a classroom, branch or office in the UAE, and a country guide is a scheduling aid rather than a claim of local premises. Ask any provider you compare the same question so$l$, $l$Does Online Quran College have a branch in the UAE?</h2><p>No, all lessons take place online. The college has no classroom, branch or office in the UAE. Ask any provider you compare the same question, so that$l$),
    ('how-to-keep-children-engaged-during-online-quran-lessons', 'swap', $l$Children don’t get bored in online Quran lessons at random. There is nearly always a reason, and from the next room you can often see it before the teacher does. Once you know what the wriggling means, keeping children engaged is mostly a matter of small changes.$l$, $l$Kids don’t get bored in online Quran classes at random. There is nearly always a reason, and from the next room you can often see it before the teacher does. Once you know what the wriggling means, keeping children engaged is mostly a matter of small changes. These are tips for parents, and most of them take a minute.$l$),
    ('hafiz-meaning', 'swap', $l$Arabic word means$l$, $l$meaning of the Arabic word is$l$),
    ('how-long-does-hifz-take-online', 'after', $l$over two. That is the arithmetic$l$, $l$, and <a href="#your-hifz-time">the calculator</a> does it for your own pace$l$),
    ('ijazah-and-hafs-an-asim', 'swap', $l$ “Hafs from Asim” is the name of the recitation that most people in the world learn. The two often stand together in a teacher’s profile, so here is what they mean.$l$, $l$</p>
<p>“Hafs from Asim” is the name of the recitation that most people in the world learn. In a teacher’s profile the two often stand next to a third word, sanad. Here is the meaning of all three, explained in plain words.$l$),
    ('ijazah-and-hafs-an-asim', 'after', $l$theirs. The names follow.</li>
</ul>$l$, $l$
<p>From beginning to end means 114 surahs and <a href="/blog/how-long-does-it-take-to-read-the-quran">about 20 hours of reading aloud</a>, spread over many lessons.</p>$l$),
    ('ijazah-and-hafs-an-asim', 'after', $l$printed copies and recordings use.$l$, $l$ When we count letters and words, we use the Hafs text of <a href="https://quranenc.com/en/home">the Noble Quran Encyclopedia</a>.$l$),
    ('how-to-choose-an-online-tajweed-teacher-for-your-child', 'after', $l$child uses them in a verse.</p>$l$, $l$
<p>Training shows. In studies of one-to-one lessons at school, <a href="https://educationendowmentfoundation.org.uk/education-evidence/teaching-learning-toolkit/one-to-one-tuition">experienced and specially trained teachers</a> tend to get further than willing helpers.</p>$l$),
    ('how-to-fit-quran-learning-into-a-busy-work-and-family-schedule', 'swap', $l$Instead of one perfect plan, make three: one for a normal week, one for a tight week and one$l$, $l$To fit Quran learning into a busy schedule, make three small plans and not one perfect one: for a normal week, for a tight week and$l$),
    ('best-online-quran-classes-for-adults-in-australia', 'swap', $l$things. Is there a lesson at an hour when you are at home and awake? Does the teacher explain, or only correct? Can you say that you don’t know the letters without feeling twelve again?$l$, $l$things: an hour when you are at home and awake, a teacher who explains and doesn’t only correct, and a class where you can say that you don’t know the letters without feeling twelve again.$l$),
    ('returning-to-quran-study-adults', 'swap', $l$learned to read the Quran as a child and then stopped, you don’t begin at zero. The letters$l$, $l$come back to the Quran after a long break, you don’t begin at zero. The letters you learned as a child$l$),
    ('native-arabic-speaking-quran-teacher', 'after', $l$and with some teachers in Urdu.$l$, $l$ At the end of December 2026 seven of the eight teachers on our site list Arabic among the languages they teach in, and three list Urdu.$l$),
    ('online-quran-classes-adults-reverts-usa', 'after', $l$it</td></tr>
</tbody></table>
<p>$l$, $l$Al-Fatihah and al-Ikhlas have eleven verses between them, seven and four. That is all the first month asks of you.</p>
<p>$l$),
    ('how-to-choose-an-online-tajweed-teacher-for-your-child', 'swap', $l$<ul>
<li>قُلْ: does the ق come from the very back of the mouth, or does it sound like an English k?</li>
<li>أَحَدْ: is there a small bounce at the end?</li>
<li>ٱلصَّمَدُ: is the ص heavy, or is it a plain s?</li>
<li>كُفُوًا: are the short vowels short, without being stretched into a tune?</li>
</ul>$l$, $l$<table><thead><tr><th scope="col">The word</th><th scope="col">Right</th><th scope="col">Not yet</th></tr></thead><tbody>
<tr><td><span lang="ar" dir="rtl">قُلْ</span></td><td>The <span lang="ar" dir="rtl">ق</span> comes from the very back of the mouth</td><td>It sounds like an English k</td></tr>
<tr><td><span lang="ar" dir="rtl">أَحَدْ</span></td><td>There is a small bounce at the end</td><td>The end is swallowed, or a whole vowel is added</td></tr>
<tr><td><span lang="ar" dir="rtl">ٱلصَّمَدُ</span></td><td>The <span lang="ar" dir="rtl">ص</span> is heavy</td><td>It is a plain s</td></tr>
<tr><td><span lang="ar" dir="rtl">كُفُوًا</span></td><td>The short vowels are short</td><td>They are stretched into a tune</td></tr>
</tbody></table>$l$)
  ) as t(slug, how, place, words)
  loop
    result := case when edit.how = 'after' then edit.place || edit.words else edit.words end;
    update public.blog_posts set body_html = replace(body_html, edit.place, result)
    where slug = edit.slug and locale = 'en' and position(edit.place in body_html) > 0 and position(result in body_html) = 0;
  end loop;
end $m$;

do $m$
declare edit record; result text;
begin
  for edit in select * from (values
    ('learning-quran-for-adults', 'after', $l$keep up than an hour on Sunday.$l$, $l$ It also <a href="https://doi.org/10.1037/0033-2909.132.3.354">stays with you longer</a>.$l$),
    ('learning-quran-for-reverts', 'after', $l$mistake and helps you put it right.$l$, $l$ And the Prophet ﷺ promised a double reward to people who find it hard to recite and go on (Sahih al-Bukhari 4937).$l$),
    ('learning-female-quran-teacher', 'after', $l$easier to find someone than one.</p>$l$, $l$
<p>For example: “My daughter is nine and reads slowly. Monday or Wednesday after 4:30, in Leeds. I would like to sit in.” That is all we need to start looking.</p>$l$),
    ('learning-female-quran-teacher', 'after', $l$younger children.</li>
</ul>
<p>I$l$, $l$t is an old request. Women once told the Prophet ﷺ that the men took up all his time, and he set aside a day on which he taught them (Sahih al-Bukhari 101).</p>
<p>I$l$),
    ('learning-female-quran-teacher', 'swap', $l$suitable teacher is available.$l$, $l$woman who teaches your course is free.$l$),
    ('learning-quran-for-kids', 'after', $l$big difference at that age.</p>$l$, $l$
<table><thead><tr><th scope="col">Age</th><th scope="col">Where most children start</th><th scope="col">Lessons a week</th></tr></thead><tbody>
<tr><td>4½ to 5</td><td>Single letters, with you beside them</td><td>Two</td></tr>
<tr><td>5 to 7</td><td><a href="/courses/noorani-qaida">Noorani Qaida</a>, one step at a time</td><td>Two or three</td></tr>
<tr><td>7 to 10</td><td>The Qaida at a quicker pace, then <a href="/courses/quran-nazara">reading</a></td><td>Two or three</td></tr>
<tr><td>11 and over</td><td>Wherever their reading stops today</td><td>Two to four, at an hour they choose</td></tr>
</tbody></table>$l$),
    ('learning-quran-for-kids', 'after', $l$forgotten from one lesson to the next.$l$, $l$ At school, one-to-one lessons work best when they are <a href="https://educationendowmentfoundation.org.uk/education-evidence/teaching-learning-toolkit/one-to-one-tuition">short and come several times a week</a>, about half an hour each.$l$),
    ('learning-islamic-studies-for-kids', 'swap', $l$For younger learners they cover:</p>
<ul>
<li>the steps of Wudu and Salah</li>
<li>daily duas</li>
<li>stories of the Prophets</li>
<li>good manners at home and with other people</li>
</ul>$l$, $l$They last 30 minutes, and you choose two, three or four a week. For younger learners they cover:</p>
<table><thead><tr><th scope="col">In the lessons</th><th scope="col">What you can see at home</th></tr></thead><tbody>
<tr><td>The steps of Wudu and Salah</td><td>Your child washes in the right order without being told what comes next</td></tr>
<tr><td>Daily duas</td><td>The dua before eating comes when the food does</td></tr>
<tr><td>Stories of the Prophets</td><td>A story told in their own words, with the part they liked best</td></tr>
<tr><td>Good manners at home and with other people</td><td>Salam at the door, before the shoes are off</td></tr>
</tbody></table>$l$),
    ('learning-islamic-studies-for-kids', 'after', $l$and what it means for daily life.$l$, $l$ For example, they read that the best of people are those who learn the Quran and teach it (Sahih al-Bukhari 5027), and then talk about what a ten-year-old can teach. One letter to a little brother is a good beginning.$l$),
    ('learning-islamic-studies-for-kids', 'swap', $l$Can they make wudu in the right order? Do they remember the dua before eating when food is actually in front of them? Can they tell you what a story was about in their own words?$l$, $l$The right-hand side of the table is a good test, and after a few weeks you can try one line of it on any ordinary day.$l$),
    ('editorial-standards', 'swap', $l$updated: 26 December 2026$l$, $l$updated: 29 December 2026$l$),
    ('editorial-standards', 'after', $l$can open the source yourself. $l$, $l$On 29 December 2026 a program compared the 318 examples from the Quran that carry a verse number in our articles and guides with the Hafs text of the <a href="https://quranenc.com/en/home">Noble Quran Encyclopedia</a>. Every one of them stands in the verse named beside it. $l$),
    ('editorial-standards', 'after', $l$view as the only one.</li>
<li>W$l$, $l$hen an article leans on a study, a school calendar or an official rule, the sentence links to the original. On the same day we went through all 125 articles and 6 learning guides and added the links that were missing.</li>
<li>W$l$),
    ('learning-islamic-studies-for-kids', 'after', $l$something worries me?</li>
</ul>$l$, $l$
<p>The trial is a good time to ask them. It gives you three days of live lessons, free and without a card, on every plan except the Weekend plan.</p>$l$)
  ) as t(slug, how, place, words)
  loop
    result := case when edit.how = 'after' then edit.place || edit.words else edit.words end;
    update public.pages set body_html = replace(body_html, edit.place, result)
    where slug = edit.slug and locale = 'en' and position(edit.place in body_html) > 0 and position(result in body_html) = 0;
  end loop;
end $m$;
