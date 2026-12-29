// The questions at the end of the two country pages on Ramadan. Each country asks its own (29 Dec 2026); the times come from the table.
export function ramadanQuestions(countrySlug, { rows, dates }) {
  const row = (name) => rows.find((place) => place.name === name);
  if (countrySlug === "united-states") {
    const [first, last] = [row("New York").times[0], row("New York").times.at(-1)];
    return [
      { question: "When does Ramadan 2027 start in the USA?", answer: "The first fast is expected on Monday, February 8, 2027, and the first Taraweeh on the evening before. The Fiqh Council of North America has declared this date, and the crescent should be easy to see on February 7." },
      { question: "When is Eid al-Fitr 2027 in the USA?", answer: "On Tuesday, March 9, by the declaration of the Fiqh Council of North America. Mosques that wait until the moon is seen may celebrate on Wednesday, March 10." },
      { question: "Are schools closed for Eid al-Fitr 2027?", answer: "Some are. Public schools in Minneapolis and New Haven have no classes on Wednesday, March 10, and Houston ISD is on spring break that week. Every district has its own calendar, so look yours up before the month begins." },
      { question: `What time is iftar in New York on ${dates[0].replace("Feb", "February")}?`, answer: `At about ${first}, at sunset. By March 8 it is at about ${last}. Use your mosque's timetable for the exact minute.` },
      { question: "Do the clocks change during Ramadan 2027?", answer: "No. In the USA they go forward on Sunday, March 14, five days after Eid. A lesson hour that suits you in the first week still suits you in the last." },
    ];
  }
  return [
    { question: "When does Ramadan 2027 start in Australia?", answer: "The first fast is expected on Monday 8 February 2027. The Australian Fatwa Council announces the day about a week before. Communities that wait until the moon is seen here may begin on Tuesday 9 February." },
    { question: "When is Eid al-Fitr 2027 in Australia?", answer: "Probably on Wednesday 10 March. On the evening of 8 March the new moon is born after sunset in Sydney, and by the rule of the Australian Fatwa Council the month then has 30 days. The council confirms the day." },
    { question: "Why is iftar in Sydney so much later than in Brisbane?", answer: `On the first day it is at about ${row("Sydney").times[0]} in Sydney and ${row("Brisbane").times[0]} in Brisbane. An hour of that is the clock: New South Wales has daylight saving until 4 April, and Queensland has none.` },
    { question: "Is Ramadan 2027 in the school holidays?", answer: "No, Term 1 is running in every state and territory. Victoria, South Australia, Tasmania and the ACT have a public holiday on Monday 8 March, close to the end of the month, and Western Australia has one on Monday 1 March." },
    { question: "When should a child who fasts have a Quran lesson?", answer: `In the morning, before school or at the weekend. After iftar it is late for a child in most capitals. In Brisbane there is time from about ${row("Brisbane").afterIftar}, and in Perth from about ${row("Perth").afterIftar}.` },
  ];
}
