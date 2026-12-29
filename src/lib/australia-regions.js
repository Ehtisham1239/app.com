// zone: which clock the region keeps. tip: one thing to write in the request. The page of the region shows both.
// Five states are answered by the page of their capital (citySlug). The other three regions have a page of their own, with a guide
// in src/lib/place-guides (owner, 29 Dec 2026: one page for one place, and none of them hidden from search).
export const AUSTRALIA_REGIONS = [
  { slug: "new-south-wales", name: "New South Wales", city: "Sydney", citySlug: "sydney", timezone: "Australia/Sydney", zone: "Sydney is on AEST in winter and on AEDT from October to April, and so is nearly all of the state. Broken Hill keeps the time of South Australia, so write the name of your town.", tip: "If an hour straight after school suits you, write down a second one as well, for the days with sport or tutoring." },
  { slug: "victoria", name: "Victoria", city: "Melbourne", citySlug: "melbourne", timezone: "Australia/Melbourne", zone: "Melbourne is on AEST in winter and on AEDT from October to April. If somebody joins from another state, send them the date as well as the hour.", tip: "If brothers and sisters share one laptop, leave a gap between their lessons, and tell us what each of them can read now." },
  { slug: "queensland", name: "Queensland", city: "Brisbane", citySlug: "brisbane", timezone: "Australia/Brisbane", zone: "Brisbane stays on AEST all year. For somebody who joins from Sydney or Melbourne, the lesson moves by an hour in summer.", tip: "Queensland doesn’t change its clocks, so one hour after school works all year. Tell us if you need the same hour every week." },
  { slug: "western-australia", name: "Western Australia", city: "Perth", citySlug: "perth", timezone: "Australia/Perth", zone: "Perth stays on AWST all year. Check the hour on your own clock before you put the lesson in the family calendar.", tip: "If somebody on the east coast wants to join, give us two hours to choose from. Sydney is two hours ahead of Perth in winter and three in summer." },
  { slug: "south-australia", name: "South Australia", city: "Adelaide", citySlug: "adelaide", timezone: "Australia/Adelaide", zone: "Adelaide is half an hour behind Sydney all year: on ACST in winter and on ACDT from October to April. The planner below counts the half hour.", tip: "Write the hour as “5:30 pm Adelaide time”, and ask the coordinator to confirm it the same way." },
  { slug: "tasmania", name: "Tasmania", city: "Hobart", timezone: "Australia/Hobart", zone: "Hobart is on AEST in winter and on AEDT from October to April. Choose the real date of the lesson in the planner, so that it uses the right clock.", tip: "If the trial falls in the school holidays, tell us when the lessons will have to move once term starts." },
  { slug: "australian-capital-territory", name: "Australian Capital Territory", city: "Canberra", timezone: "Australia/Sydney", zone: "Canberra keeps the same clock as Sydney: AEST in winter and AEDT from October to April.", tip: "If your child goes to after-school care, tell us the earliest time they can sit down at home, and a second hour." },
  { slug: "northern-territory", name: "Northern Territory", city: "Darwin", timezone: "Australia/Darwin", zone: "Darwin stays on ACST all year. It shares a clock with Adelaide in winter, and in summer Adelaide is an hour ahead.", tip: "If your roster changes, give us two possible dates, and ask which plan leaves you room to move a lesson." },
];

export const australiaRegionPath = (region) => `/locations/australia/${region.citySlug ?? `states/${region.slug}`}`;

// The three regions as the place pages read a city. Clocks and sunsets are those of the capital, so they carry its name.
export const AUSTRALIA_REGION_PLACES = AUSTRALIA_REGIONS.filter((region) => !region.citySlug)
  .map((region) => ({ name: region.name, slug: `states/${region.slug}`, timezone: region.timezone, clock: region.city, state: true }));

