import type { Metadata } from "next";
import { AnimatedSection } from "@/components/animated-section";
import { ReelsCarousel } from "@/components/visuals";
import { getPublicReels } from "@/lib/content";
import { reels as fallbackReels } from "@/lib/fallback-data";

type ReelItem = (typeof fallbackReels)[number];

export const metadata: Metadata = {
  title: "Reels | Hania Hossam",
  description:
    "Reels ideation, shooting support, editing direction, hooks, and short-form content samples by Hania Hossam.",
};

export default async function ReelsPage() {
  const reels = (await getPublicReels()) as ReelItem[];

  return (
    <AnimatedSection className="bg-[var(--pink)] px-5 pb-16">
      <div className="mx-auto max-w-7xl">
        <h1 className="font-display text-5xl font-black leading-[.95] sm:text-6xl lg:text-7xl">
          Reels
        </h1>
        <p className="mt-5 max-w-3xl text-xl font-black leading-8">
          Short-form content for brands that need ideation, direction, and real-world coverage.
        </p>
        <div className="mt-10">
          <ReelsCarousel reels={reels} />
        </div>
      </div>
    </AnimatedSection>
  );
}

