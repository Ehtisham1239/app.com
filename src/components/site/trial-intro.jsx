"use client";
import { NavigationLink as Link } from "@/components/site/navigation-link";
import { useSearchParams } from "next/navigation";
import { CalendarCheck2, Clock3, HeartHandshake, ShieldCheck } from "@/components/site/icons";
import { isTrialEligible } from "@/lib/trial-eligibility";

const TRIAL_TITLE = "Free 3-day trial of online Quran classes";

const PROMISES = [
  { icon: Clock3, title: "We contact you", text: "A coordinator writes to you on WhatsApp or by email and agrees a time." },
  { icon: HeartHandshake, title: "Ask for a female teacher", text: "Choose it on the form. Admissions checks who is free at your hour and in your language." },
  { trial: true, icon: CalendarCheck2, title: "3 days free", text: "No card needed. Only the Weekend plan starts without a trial." },
  { icon: ShieldCheck, title: "How we use your details", text: <>Read our <Link href="/privacy-policy" className="font-semibold underline underline-offset-2">privacy policy</Link> for what we keep and why.</> },
];

// The selected package (?plan=) is read in the browser so /free-trial stays a cached,
// static page. Without a plan, or before the URL is read, the free-trial version shows.
function useSelectedPlan(plans) {
  const params = useSearchParams();
  const plan = plans.find((p) => p.id === params?.get("plan"));
  return { plan, eligible: isTrialEligible(plan) };
}

function PromiseList({ promises, className }) {
  return (
    <ul className={className}>
      {promises.map(({ icon: Icon, title, text }) => (
        <li key={title} className="flex gap-3">
          <Icon className="mt-0.5 size-5 shrink-0 text-leaf-700" aria-hidden="true" />
          <div><h2 className="font-sans text-[1.02rem] font-bold tracking-normal text-mushaf-900">{title}</h2><p className="mt-0.5 text-[0.95rem] leading-relaxed text-ink-soft">{text}</p></div>
        </li>
      ))}
    </ul>
  );
}

// An academic subject (?course=<id> of a course with category "academic") carries no free-trial
// promise: admissions confirms trial eligibility per subject, so the page asks for a request.
function useSelectedSubject(academic) {
  const params = useSearchParams();
  return academic.find((c) => c.id === params?.get("course"));
}

export function TrialHeading({ plans = [], academic = [] }) {
  const { plan, eligible } = useSelectedPlan(plans);
  const subject = useSelectedSubject(academic);
  return <TrialHeadingView eligible={eligible && !subject} planName={plan?.name} subjectName={subject?.title} />;
}

export function TrialHeadingView({ eligible = true, planName, subjectName }) {
  return (
    <>
      {!eligible && <p className="eyebrow">{subjectName ? "Subject request" : "Package enquiry"}</p>}
      <h1 id="trial-title" className="mt-2 text-[clamp(1.9rem,4.6vw,3rem)] leading-[1.1] text-mushaf-900">{eligible ? TRIAL_TITLE : `Enquire about ${subjectName || planName}`}</h1>
      <p className="mt-3 max-w-xl text-[1.02rem] leading-relaxed text-mushaf-900/85">{eligible ? "Live, with one teacher for one learner. Send the form and a coordinator agrees a time with you on WhatsApp or by email. No payment card needed." : subjectName ? "Send a request for this subject. Admissions confirms the tutor, the time, the fee and whether a trial class is available. Nothing is booked until admissions confirms it." : "This package has no free trial. Ask the coordinator about its times and terms before you enrol."}</p>
    </>
  );
}

export function TrialPromises({ plans = [], academic = [], className }) {
  const { eligible } = useSelectedPlan(plans);
  const subject = useSelectedSubject(academic);
  return <TrialPromisesView eligible={eligible && !subject} className={className} />;
}

export function TrialPromisesView({ eligible = true, className }) {
  return <PromiseList className={className} promises={eligible ? PROMISES : PROMISES.filter((p) => !p.trial)} />;
}
