"use client";
import { NavigationLink as Link } from "@/components/site/navigation-link";
import { useSearchParams } from "next/navigation";
import { CalendarCheck2, Clock3, HeartHandshake, ShieldCheck } from "@/components/site/icons";
import { isTrialEligible } from "@/lib/trial-eligibility";

const PROMISES = [
  { icon: Clock3, title: "Admissions follow-up", text: "A coordinator contacts you by WhatsApp or email to discuss a suitable time." },
  { icon: HeartHandshake, title: "Share your teacher preference", text: "Share any teacher preference. Admissions confirms teacher availability and the teaching language." },
  { icon: CalendarCheck2, title: "3 days free on eligible plans", text: "No card needed for the free Quran trial classes. The Weekend plan is excluded." },
  { icon: ShieldCheck, title: "How we use your details", text: <>Read our <Link href="/privacy-policy" className="font-semibold underline underline-offset-2">privacy policy</Link> to see how we collect and use enquiry details.</> },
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
          <div><h2 className="text-[0.98rem] font-semibold text-mushaf-900">{title}</h2><p className="mt-0.5 text-[0.86rem] text-mushaf-900/75">{text}</p></div>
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
      <p className="text-xs font-bold uppercase tracking-[0.24em] text-gold-700">{eligible ? "Free trial" : subjectName ? "Subject request" : "Package enquiry"}</p>
      <h1 id="trial-title" className="mt-2 text-[clamp(1.9rem,4.6vw,3rem)] leading-[1.1] text-mushaf-900">{eligible ? <>Book a free <span className="text-leaf-700">3-day</span> trial</> : `Enquire about ${subjectName || planName}`}</h1>
      <p className="mt-3 max-w-xl text-[1.02rem] leading-relaxed text-mushaf-900/85">{eligible ? "Tell us what you or your child can read and when you’re free. After you send the form, a coordinator will contact you to agree on a time for your live one-to-one lessons." : subjectName ? "Send a request for this subject. Admissions confirms the tutor, the time, the fee and whether a trial class is available. Nothing is booked until admissions confirms it." : "This package is not eligible for a free trial. Ask the coordinator about its schedule and terms before enrolling."}</p>
    </>
  );
}

export function TrialPromises({ plans = [], academic = [], className }) {
  const { eligible } = useSelectedPlan(plans);
  const subject = useSelectedSubject(academic);
  return <TrialPromisesView eligible={eligible && !subject} className={className} />;
}

export function TrialPromisesView({ eligible = true, className }) {
  return <PromiseList className={className} promises={eligible ? PROMISES : PROMISES.filter((p) => p.title !== "3 days free on eligible plans")} />;
}
