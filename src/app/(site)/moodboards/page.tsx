import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AnimatedSection } from "@/components/animated-section";
import { MoodboardGrid } from "@/components/visuals";
import { moodboardVisuals } from "@/lib/portfolio-assets";

export const metadata: Metadata = {
  title: "Moodboards | Hania Hossam",
  description:
    "Moodboards, styling references, visual direction, and on-set styling support by Hania Hossam.",
};

export default function MoodboardsPage() {
  return (
    <AnimatedSection className="bg-[var(--orange)] px-5 pb-16">
      <div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-[.8fr_1.2fr]">
        <div>
          <h1 className="font-display text-5xl font-black leading-[.95] text-white sm:text-6xl lg:text-7xl">
            Moodboards
          </h1>
          <p className="mt-5 text-xl font-black leading-8">
            Visual direction, on-set styling support, and moodboard curation — from concept to shoot day.
          </p>
          <Link href="/work/jw-marriott-al-jazzi-development" className="squishy-button mt-7 bg-white">
            View JW Marriott Case <ArrowRight size={18} />
          </Link>
        </div>
        <MoodboardGrid visual={moodboardVisuals[0]} />
      </div>
    </AnimatedSection>
  );
}

