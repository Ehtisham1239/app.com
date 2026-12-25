import { NavigationLink as Link } from "@/components/site/navigation-link";

// Overrides the root layout's index/follow robots so a 404 sends one consistent signal.
export const metadata = { title: "Page not found", robots: { index: false, follow: true, googleBot: { index: false, follow: true } } };

export default function NotFound() {
  return (
    <main className="board flex min-h-dvh items-center">
      <div className="page-wrap max-w-2xl py-20 text-center">
        <span className="brand-mark mx-auto block size-28 text-gold-400 opacity-90" aria-hidden="true" />
        <h1 className="mt-8 text-[2.6rem] text-white">This page could not be found</h1>
        <p className="mt-4 text-white/85">The link may be old or the page may have moved. Let us take you somewhere useful.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn btn-gold">Go to the home page</Link>
          <Link href="/courses" className="btn btn-outline-light">Browse courses</Link>
        </div>
        <p className="mt-6 text-white/85">
          Looking to start lessons? <Link href="/free-trial" className="font-semibold text-gold-300 underline underline-offset-4">Book a 3-day free trial</Link> or <Link href="/contact" className="font-semibold text-gold-300 underline underline-offset-4">contact admissions</Link>.
        </p>
      </div>
    </main>
  );
}
