-- Owner, 25 Dec 2026: less AI vibe on the whole site. The teacher profiles still followed one pattern ("teaches … in English
-- and Arabic, with 6+ years of teaching experience"). The facts are the same; years and languages stand above the text anyway.
-- One correction: the Hifz course said that the whole Quran "usually takes two to four years". That is true at more than half
-- a page of new lines on five days a week; at five lines a day it is about seven (/blog/how-long-does-hifz-take-online).
-- Every change waits for the old sentence, so nothing an editor has changed since is overwritten.

update public.teachers set bio = $oqc$Ustadha Maryam teaches Tajweed and Quran reading (Nazara). Her students are children and adults, and she explains in English or in Arabic.$oqc$
where slug = 'ustadha-maryam' and bio = $oqc$Ustadha Maryam teaches Tajweed and correct Quran recitation (Nazara) to children and adults in English and Arabic, with 6+ years of teaching experience.$oqc$;

update public.teachers set bio = $oqc$Ustadha Aisha is a Hafiza herself. Her Hifz students learn new verses and keep going back to the old ones, in English, Arabic or Urdu.$oqc$
where slug = 'aisha' and bio = $oqc$Ustadha Aisha is a Hafiza who guides students through structured Hifz memorisation and revision, teaching in English, Arabic and Urdu for 5+ years.$oqc$;

update public.teachers set bio = $oqc$Ustadha Fatima teaches young beginners the Noorani Qaida. She takes her time with the first letters and stays with a child until the Arabic words can be read.$oqc$
where slug = 'ustadha-fatima' and bio = $oqc$Ustadha Fatima helps young beginners learn Noorani Qaida and read Arabic with patience and care, teaching in English and Arabic for 7+ years.$oqc$;

update public.teachers set bio = $oqc$Ustadha Khadija teaches Hadith, the daily duas, Salah and Islamic manners. She has taught for more than eight years, in English and Arabic.$oqc$
where slug = 'ustadha-khadija' and bio = $oqc$Ustadha Khadija teaches Hadith, daily duas, Salah and Islamic manners in English and Arabic, with 8+ years of teaching experience.$oqc$;

update public.teachers set bio = $oqc$Ustadha Sarah teaches Quranic and Classical Arabic: grammar, vocabulary and conversation, explained in English or in Arabic.$oqc$
where slug = 'ustadha-sarah' and bio = $oqc$Ustadha Sarah teaches Quranic and Classical Arabic grammar, vocabulary and conversation in English and Arabic, with 6+ years of teaching experience.$oqc$;

update public.teachers set bio = $oqc$Ustadha Zainab teaches Quran translation and Tafseer to advanced students. She has more than ten years of teaching behind her.$oqc$
where slug = 'ustadha-zainab' and bio = $oqc$Ustadha Zainab teaches Quran translation and Tafseer to advanced students in English and Arabic, with 10+ years of teaching experience.$oqc$;

update public.courses set duration_text = $oqc$As long as you need, at your own pace$oqc$
where slug = 'quran-nazara' and duration_text = $oqc$Self-paced — adapted to each learner$oqc$;

update public.courses set duration_text = $oqc$As long as you need, at your own pace$oqc$
where slug = 'hadith-translation' and duration_text = $oqc$Flexible — paced to each learner$oqc$;

update public.courses set duration_text = $oqc$Whole Quran: two to four years at more than half a page a day. You can also choose one Juz.$oqc$
where slug = 'hifz-quran' and duration_text = $oqc$Whole Quran typically 2–4 years; custom Juz plans available$oqc$;

update public.courses set description_html = replace(description_html,
  $oqc$The whole Quran usually takes two to four years. It depends on the student, on how many classes they take each week and on how much they revise at home.$oqc$,
  $oqc$The whole Quran takes two to four years if you learn more than half a page on five days a week, and longer if you learn less (<a href="/blog/how-long-does-hifz-take-online">the arithmetic</a>). The number of classes and the revision at home make the difference.$oqc$)
where slug = 'hifz-quran' and position($oqc$The whole Quran usually takes two to four years. It depends on the student, on how many classes they take each week and on how much they revise at home.$oqc$ in description_html) > 0;

-- British spelling, as on the rest of the page
update public.pricing_plans set course_type = 'Specialised Quran Course'
where name = 'Package 4' and course_type = 'Specialized Quran Course';
