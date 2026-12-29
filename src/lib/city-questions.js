import { RAMADAN } from "./sunset.js";

// Questions whose answer is different in every city, worked out from its sunsets (29 Dec 2026). The same four questions about fees, the
// trial and joining stood on every city page before; those facts are in the list at the top of the page and in the fee box.
const AFTER_MAGHRIB = "5:30 pm"; // later than any sunset before 5 pm, with time to pray
const CLOSE = 1030; // 5:10 pm: a lesson that ends at 5 pm leaves less than ten minutes

export function cityQuestions(cityName, sunset, now = new Date()) {
  if (!sunset) return [];
  const { earliest, latest, before5, rows, year } = sunset;
  const questions = [{
    question: `Which hour after school works in ${cityName}?`,
    answer: before5
      ? `For most of the year a half-hour lesson at 4:30 pm. From ${before5.from} to ${before5.to} the sun sets before 5 pm in ${cityName}, and that lesson would run into Maghrib. In those weeks ${AFTER_MAGHRIB} is after Maghrib every day.`
      : earliest.minutes < CLOSE
      ? `A half-hour lesson at 4 pm, all year. In ${earliest.month} one at 4:30 pm would end just as the sun sets: the earliest sunset in ${cityName} is at about ${earliest.time}. In ${latest.month} it is as late as ${latest.time}.`
      : `A half-hour lesson at 4 pm or 4:30 pm, all year. The sun never sets before 5 pm in ${cityName}: the earliest sunset is at about ${earliest.time}, in ${earliest.month}, and in ${latest.month} it is as late as ${latest.time}.`,
  }];
  const month = RAMADAN[year];
  // After the month the question is out of date. The page is rebuilt every hour, so it goes by itself.
  if (month && now < new Date(Date.UTC(year, month.last[0] - 1, month.last[1] + 2))) questions.push({
    question: `What time is iftar in ${cityName} in Ramadan ${year}?`,
    answer: `At about ${rows[1].sunset} on the first day, which is expected on ${rows[1].date}, and at about ${rows[2].sunset} at the end of the month. The sighting of the moon decides the days, and your mosque’s timetable has the exact minute.`,
  });
  return questions;
}
