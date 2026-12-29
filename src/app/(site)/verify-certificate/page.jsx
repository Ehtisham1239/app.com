import { contentMetadata } from "@/lib/seo-metadata";
import { NavigationLink as Link } from "@/components/site/navigation-link";
import { Suspense } from "react";
import { PageHero } from "@/components/site/chrome";
import { VerifyCertificate } from "@/components/site/verify-certificate";

export const metadata = contentMetadata({ title: "Verify a Certificate", seo_noindex: false }, { path: "/verify-certificate", description: "Check that an Online Quran College certificate is genuine: enter its unique number to confirm the issue status, course and date. Learner names stay private." });

export default function VerifyPage() {
  return (
    <>
      <PageHero path="/verify-certificate" visualOnMobile={false} title="Verify a certificate" intro="Every certificate we issue carries a unique number. Enter it below to confirm its issue status, course and date. Learner names are withheld on public verification pages for privacy." />
      <section className="page-wrap max-w-3xl py-16">
        <Suspense fallback={<div className="surface h-40 animate-pulse" />}>
          <VerifyCertificate />
        </Suspense>
        <div className="mt-12 space-y-8 text-ink-soft">
          <div>
            <h2 className="text-2xl text-mushaf-900">How to check a certificate</h2>
            <ol className="mt-3 list-decimal space-y-2 pl-5">
              <li>Find the certificate number printed on the certificate. It looks like OQC-CERT-2026-0002-K7QM.</li>
              <li>Type the full number in the box above, including the dashes, and press Check. Capital or small letters both work.</li>
              <li>Compare the certificate title, course and issue date shown here with the document in front of you. All of them should match.</li>
            </ol>
          </div>
          <div>
            <h2 className="text-2xl text-mushaf-900">What the number tells you</h2>
            <p className="mt-3">The first 4 digits are the year the certificate was issued, and the next 4 digits are a running number for that year. Certificates issued since 2 November 2026 also end in 4 letters or digits, so that nobody can find a number by counting. An older certificate has no such ending and is just as valid.</p>
          </div>
          <div>
            <h2 className="text-2xl text-mushaf-900">What the result means</h2>
            <p className="mt-3">“Verified certificate” means the number belongs to a certificate issued by Online Quran College. “No issued certificate found” means the number is not in our records as typed. Letters and digits such as O and 0 are easy to mix up, so check each one and try again.</p>
          </div>
          <div>
            <h2 className="text-2xl text-mushaf-900">If something does not match</h2>
            <p className="mt-3">Schools, employers and families can <Link href="/contact" className="font-semibold text-leaf-700 underline underline-offset-4">contact Online Quran College</Link> with the certificate number and what they see on the document. Please do not send the learner’s private details in the first message. To see what learners study, browse our <Link href="/courses" className="font-semibold text-leaf-700 underline underline-offset-4">Quran courses</Link>. The people who teach them are on the <Link href="/teachers" className="font-semibold text-leaf-700 underline underline-offset-4">teachers page</Link>.</p>
          </div>
        </div>
      </section>
    </>
  );
}
