import { NavigationLink as Link } from "@/components/site/navigation-link";
import { TRIAL_GUIDE_VIDEO } from "@/lib/trial-guide-video";

// The trial guide has one page of its own, /trial-video. Other pages show its picture and lead there, so the player and its
// structured data stay in one place.
export function TrialVideoLink({ className = "" }) {
  return (
    <Link href="/trial-video" prefetch={false} className={`group flex max-w-xl items-center gap-5 rounded-lg border border-line bg-white p-3 ${className}`}>
      <img src={TRIAL_GUIDE_VIDEO.thumbnail} alt="First picture of the video guide to asking for a free trial" width={160} height={90} loading="lazy" decoding="async" className="aspect-video w-32 shrink-0 rounded object-cover sm:w-40" />
      <span><span className="block font-semibold text-leaf-700 underline underline-offset-4">Watch how to ask for a trial</span><span className="mt-1 block text-ink-soft">A 15-second video, with the three steps written out below it.</span></span>
    </Link>
  );
}
