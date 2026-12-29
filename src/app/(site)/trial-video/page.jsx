import { NavigationLink as Link } from "@/components/site/navigation-link";
import { PageVideo } from "@/components/site/page-video";
import { contentMetadata } from "@/lib/seo-metadata";
import { pageVideo } from "@/lib/page-video";
import { TRIAL_GUIDE_VIDEO } from "@/lib/trial-guide-video";
import { CmsPageSchema } from "@/components/site/custom-code";
import { faqSchema, safeJsonLd } from "@/lib/seo";

const link = "font-semibold text-leaf-700 underline underline-offset-4";
// The same facts as /faq, /about and the trial form.
const QUESTIONS = [
  { question: "How long is the free trial?", answer: "It lasts 3 days. The lessons are live and one-to-one, 30 minutes each, like the ones on a monthly plan." },
  { question: "Do I have to give a card number?", answer: "No, the form doesn’t ask for one. If you want to carry on after the 3 days, you choose a monthly plan. If you don’t, there is nothing to cancel." },
  { question: "What do we need for the first lesson?", answer: "A laptop, tablet or phone with a camera and a microphone, and a quiet corner. If the learner already reads from a book, keep it within reach." },
  { question: "Can I ask for a particular teacher?", answer: "Yes. Open the teacher’s profile and ask for that teacher by name, or choose “Female teacher” on the form. The coordinator checks who is free at your hour." },
];

export const metadata = contentMetadata({
  seo_title: "How to Request a Free Online Quran Trial | Online Quran College",
  cover_url: TRIAL_GUIDE_VIDEO.thumbnail,
  cover_alt: "Online Quran College video guide to requesting a free trial",
}, { path: "/trial-video", description: TRIAL_GUIDE_VIDEO.description });

export default function TrialVideoPage() {
  return (
    <>
      <CmsPageSchema path="/trial-video" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(faqSchema(QUESTIONS)) }} />
      <div className="page-wrap pt-10">
        <div className="mx-auto max-w-4xl">
        <h1 className="text-3xl text-mushaf-900 sm:text-4xl">{TRIAL_GUIDE_VIDEO.title}</h1>
        <p className="mt-4 text-lg leading-relaxed text-ink-soft">The trial is 3 days of live one-to-one lessons with a teacher, and no card is needed. You ask for it with one form. The video shows the three steps in 15 seconds, and they are written out below it.</p>
        </div>
      </div>
      <PageVideo video={pageVideo(TRIAL_GUIDE_VIDEO)} path="/trial-video" structured />
      <section className="page-wrap pb-12">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-2xl">Video transcript</h2>
          <ol className="my-4 list-decimal space-y-2 pl-6 text-ink-soft">
            <li>Request a free 3-day trial of live one-to-one Quran lessons on eligible plans.</li>
            <li>Tell Admissions your time zone and preferred course.</li>
            <li>Agree a lesson time with Admissions. No card is needed. The Weekend plan is excluded.</li>
          </ol>
          <Link className="btn btn-primary" href="/free-trial#trial-form">Register for free</Link>
          <p className="mt-6 text-ink-soft">Not sure what to write in the form? See <Link href="/learn" className={link}>which course to start with</Link> and <Link href="/pricing" className={link}>what the plans cost</Link>, or read <Link href="/blog/prepare-child-first-online-quran-trial" className={link}>how to prepare your child for the first lesson</Link>.</p>
          <h2 className="mt-12 text-2xl">Questions before you ask for a trial</h2>
          <div className="mt-5 space-y-6">{QUESTIONS.map(({ question, answer }) => <div key={question} className="border-t border-gold-300 pt-4"><h3 className="text-lg font-bold text-mushaf-900">{question}</h3><p className="mt-1 leading-relaxed text-ink-soft">{answer}</p></div>)}</div>
          <p className="mt-8 text-ink-soft">You can <Link href="/teachers" className={link}>meet the teachers</Link> and read <Link href="/reviews" className={link}>reviews by families</Link> before you decide.</p>
        </div>
      </section>
    </>
  );
}
