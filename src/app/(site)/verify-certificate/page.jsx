import { contentMetadata } from "@/lib/seo-metadata";
import { Suspense } from "react";
import { PageHero } from "@/components/site/chrome";
import { VerifyCertificate } from "@/components/site/verify-certificate";

export const metadata = contentMetadata({ title: "Verify a Certificate", seo_noindex: false }, { path: "/verify-certificate", description: "Check that an Online Quran College certificate is genuine: enter its unique number to confirm the issue status, course and date. Learner names stay private." });

export default function VerifyPage() {
  return (
    <>
      <PageHero path="/verify-certificate" visualOnMobile={false} eyebrow="Certificates" title="Verify a certificate" intro="Every certificate we issue carries a unique number. Enter it below to confirm its issue status, course and date. Learner names are withheld on public verification pages for privacy." />
      <section className="page-wrap max-w-3xl py-16">
        <Suspense fallback={<div className="surface h-40 animate-pulse" />}>
          <VerifyCertificate />
        </Suspense>
      </section>
    </>
  );
}
