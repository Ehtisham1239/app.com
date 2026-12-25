import { PageHero, SectionHeading } from "@/components/site/chrome";
import { NavigationLink as Link } from "@/components/site/navigation-link";
import { ArrowUpRight } from "@/components/site/icons";
import { contentMetadata } from "@/lib/seo-metadata";

export const revalidate = 3600;
export const metadata = contentMetadata(
  { title: "Quran Reading & Recitation Practice Tools", seo_noindex: false },
  { path: "/quran-study", description: "Explore Quran reading, listening and recitation practice resources, including the Tarteel app and Quran.com, to use alongside your teacher's guidance." }
);

const resources = [
  {
    name: "Tarteel",
    eyebrow: "AI-assisted recitation practice",
    description: "Use the official Tarteel app for Quran recitation practice and its in-app learning features. Tarteel is a separate third-party service; availability, features, subscriptions and account terms are set by Tarteel.",
    href: "https://download.tarteel.ai/",
    action: "Open official Tarteel app page",
  },
  {
    name: "Quran.com",
    eyebrow: "Quran reading and listening",
    description: "Read Quran text and explore available translations and recitations on Quran.com. Choose the reading and listening options that support your personal study routine.",
    href: "https://quran.com/",
    action: "Open Quran.com",
  },
];

export default function QuranStudyPage() {
  // PageHero publishes this page's WebPage JSON-LD; a second block here duplicated its @id.
  return (
    <>
      <PageHero
        path="/quran-study"
        title="Build a steady Quran reading and recitation routine"
        intro="Explore trusted digital study tools and use them to support—not replace—your learning plan, teacher feedback and regular revision."
      >
        <div className="mt-7 flex flex-wrap gap-3">
          <Link href="/free-trial" className="btn btn-gold">Discuss a Quran learning plan</Link>
          <Link href="/courses/tajweed" className="btn btn-outline-light">Explore Tajweed classes</Link>
        </div>
      </PageHero>

      <div className="page-wrap pt-10">
        <figure className="quran-verse-panel rounded-2xl px-5 py-6 text-center sm:px-8">
          <blockquote>
            <p lang="ar" dir="rtl" className="arabic quran-text text-3xl leading-relaxed sm:text-4xl">وَلَقَدْ يَسَّرْنَا الْقُرْآنَ لِلذِّكْرِ فَهَلْ مِنْ مُدَّكِرٍ</p>
            <p className="mt-1 text-sm leading-relaxed">“We have certainly made the Qur’an easy to remember. Is there anyone who will take heed?”</p>
          </blockquote>
          <figcaption className="mt-2 text-sm">
            <a href="https://quran.com/54/17" className="font-semibold underline underline-offset-4">Qur’an 54:17</a>
          </figcaption>
        </figure>
      </div>

      <section className="page-wrap py-14 sm:py-20" aria-labelledby="practice-tools-heading">
        <SectionHeading
          title={<span id="practice-tools-heading">Choose a tool for your practice</span>}
          intro="These independent services offer different ways to read, listen and practise. Open each service directly to review its current features and terms."
        />
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {resources.map(({ name, eyebrow, description, href, action }) => (
            <article key={name} className="surface flex h-full flex-col p-7 sm:p-9">
              <h2 className="text-3xl text-mushaf-900">{name}</h2>
              <p className="mt-1 text-lg font-semibold text-gold-700">{eyebrow}</p>
              <p className="mt-4 flex-1 leading-relaxed text-ink-soft">{description}</p>
              <a href={href} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-7 w-fit">
                {action} <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>
        <p className="mt-8 max-w-3xl leading-relaxed text-ink-soft">
          OQC does not own or operate Tarteel or Quran.com. This page links to their official services; it does not embed their apps, share your OQC account with them or imply an endorsement or technical partnership.
        </p>
      </section>

      <section className="border-y border-gold-300 bg-cream py-14 sm:py-16">
        <div className="page-wrap grid gap-8 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl text-mushaf-900">Listen, recite, review and repeat</h2>
            <p className="mt-4 leading-relaxed text-ink-soft">Choose a manageable passage, listen to a reliable recitation, practise at a comfortable pace and note questions for your teacher. Use a teacher to check pronunciation and Tajweed; an app’s feedback should not be treated as a scholarly ruling or a substitute for qualified instruction.</p>
          </div>
          <ol className="grid gap-7 sm:grid-cols-2">
            {[
              ["1", "Set a realistic goal", "Choose a short passage or revision target."],
              ["2", "Listen carefully", "Follow a recitation and notice the sounds and pauses."],
              ["3", "Practise aloud", "Repeat slowly and use a practice tool if helpful."],
              ["4", "Ask and review", "Take uncertain words and pronunciation questions to your teacher."],
            ].map(([number, title, text]) => (
              <li key={number} className="flex gap-4">
                <span className="step-mark shrink-0" aria-hidden="true">{number}</span>
                <div><h3 className="text-lg font-bold text-mushaf-900">{title}</h3>
                <p className="mt-1 leading-relaxed text-ink-soft">{text}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="page-wrap py-14 sm:py-16">
        <h2 className="text-3xl text-mushaf-900">Want a teacher-guided practice plan?</h2>
        <p className="mt-4 max-w-2xl text-ink-soft">Tell our admissions team whether you are beginning Quran reading, improving Tajweed, memorising or revising. The team can discuss suitable course options and teacher availability.</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Link href="/free-trial" className="btn btn-primary">Register for free</Link>
          <Link href="/learn" className="btn btn-outline">Browse learning guides</Link>
        </div>
      </section>
    </>
  );
}
