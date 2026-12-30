import { PageHero, SectionHeading } from "@/components/site/chrome";
import { NavigationLink as Link } from "@/components/site/navigation-link";
import { ArrowUpRight } from "@/components/site/icons";
import { contentMetadata } from "@/lib/seo-metadata";

export const revalidate = 3600;
export const metadata = contentMetadata(
  { title: "Quran Practice Tools: Tajweed Quizzes and a Juz Finder", seo_noindex: false },
  { path: "/quran-study", description: "Free Quran practice tools: letter tests and quizzes for Tajweed, a juz finder, calculators for reading and Hifz, and two apps for listening at home." }
);

const resources = [
  {
    name: "Tarteel",
    eyebrow: "AI-assisted recitation practice",
    description: "An app that listens while you recite and follows along on the page. Some features need a paid subscription, which you take out with Tarteel, not with us.",
    href: "https://download.tarteel.ai/",
    action: "Open official Tarteel app page",
  },
  {
    name: "Quran.com",
    eyebrow: "Quran reading and listening",
    description: "The full Quran in your browser, with translations in many languages and recordings by well-known reciters. Play one ayah, repeat it, then read it yourself.",
    href: "https://quran.com/",
    action: "Open Quran.com",
  },
];

const PRACTICE = [
  ["Surahs with transliteration: cover the Latin letters and read", "/surahs"],
  ["Makharij chart: tap a letter, see where it is formed", "/blog/makharij-explained-for-beginners#find-a-letter"],
  ["Quiz: which noon rule is it? Ten words from the Quran", "/blog/noon-sakinah-and-tanween-rules#test-yourself"],
  ["Quiz: is the meem clear, hidden or joined?", "/blog/meem-sakinah-rules#test-yourself"],
  ["Quiz: which madd is it, and how long?", "/blog/madd-rules#test-yourself"],
  ["Quiz: what do the stop signs tell you?", "/blog/quran-stop-signs#test-yourself"],
  ["Find the 15 ikhfa letters", "/blog/ikhfa-letters#test-yourself"],
  ["Find the six izhar letters", "/blog/izhar-letters#test-yourself"],
  ["Find the six idgham letters", "/blog/idgham-letters#test-yourself"],
  ["Find the five letters that echo: qalqalah", "/blog/qalqalah-letters#test-yourself"],
  ["Find the seven heavy letters", "/blog/heavy-letters-in-arabic#test-yourself"],
  ["Find the 14 sun letters", "/blog/sun-and-moon-letters#test-yourself"],
  ["Where should I start? Five things to read aloud", "/blog/noorani-qaida-or-quran-reading#check-your-level"],
  ["Which juz is my page or surah in?", "/blog/how-many-juz-in-the-quran#find-your-juz"],
  ["How long will the whole Quran take me?", "/blog/how-long-does-it-take-to-read-the-quran#your-own-time"],
  ["How long would my Hifz take?", "/blog/how-long-does-hifz-take-online#your-hifz-time"],
  ["Printable practice trackers", "/free-quran-learning-resources"],
];

export default function QuranStudyPage() {
  // PageHero publishes this page's WebPage JSON-LD; a second block here duplicated its @id.
  return (
    <>
      <PageHero
        path="/quran-study"
        title="Quran practice tools: short Tajweed quizzes, a juz finder and more"
        intro="Test yourself on the letters and the rules, find the juz of any page, and work out how long your reading or your Hifz will take. They help you practise at home; a teacher still has to hear you."
      >
        <div className="mt-7 flex flex-wrap gap-3">
          <Link href="/free-trial" className="btn btn-gold">Read with a teacher</Link>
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

      <section className="page-wrap pt-14 sm:pt-16" aria-labelledby="practice-guides">
        <h2 id="practice-guides" className="text-3xl text-mushaf-900">Tests and tools on this site</h2>
        <p className="mt-4 max-w-2xl text-ink-soft">There are {PRACTICE.length} of them. They are free and you don’t need an account. Each one stands inside the guide that explains it, so the answer to a mistake is a few lines away. The juz finder covers all 30 juz by surah or by page, in the 604-page Madinah print. One rule a week is plenty.</p>
        <ul className="mt-6 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
          {PRACTICE.map(([label, href]) => <li key={href} className="border-t border-line-strong"><Link href={href} prefetch={false} className="flex min-h-12 items-center py-2 font-semibold text-leaf-700 underline underline-offset-4">{label}</Link></li>)}
        </ul>
      </section>

      <section className="page-wrap py-14 sm:py-20" aria-labelledby="practice-tools-heading">
        <SectionHeading
          title={<span id="practice-tools-heading">Two apps for reading and listening</span>}
          intro="Neither belongs to us. Each link opens the maker’s own page."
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
          Online Quran College has no partnership with Tarteel or Quran.com, and nothing you do there is shared with us.
        </p>
      </section>

      <section className="border-y border-gold-300 bg-cream py-14 sm:py-16">
        <div className="page-wrap grid gap-8 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl text-mushaf-900">Ten minutes of practice</h2>
            <p className="mt-4 leading-relaxed text-ink-soft">Short and often works better than one long session. An app can tell you that a word was missed, but don’t rely on it for how your qaf sounds. Keep those questions for your teacher.</p>
          </div>
          <ol className="grid gap-7 sm:grid-cols-2">
            {[
              ["1", "Pick two or three lines", "The ones from your last lesson are best."],
              ["2", "Listen first", "Play them twice and follow with your finger. Notice where the reciter stops."],
              ["3", "Read them aloud", "Go slowly, three times. Record the last one if you can."],
              ["4", "Mark what felt wrong", "Bring that word to the next lesson."],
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
        <h2 className="text-3xl text-mushaf-900">Would you rather practise with a teacher?</h2>
        <p className="mt-4 max-w-2xl text-ink-soft">Tell us whether you are starting to read, working on Tajweed or memorising, and we will find you a teacher and an hour.</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Link href="/free-trial" className="btn btn-primary">Register for free</Link>
          <Link href="/learn" className="btn btn-outline">Browse learning guides</Link>
        </div>
      </section>
    </>
  );
}
