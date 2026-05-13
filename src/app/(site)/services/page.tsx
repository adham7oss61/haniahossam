import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AnimatedSection } from "@/components/animated-section";
import { BadgeCloud, PortfolioSticker } from "@/components/visuals";
import { services, skills } from "@/lib/fallback-data";

export const metadata: Metadata = {
  title: "Services | Hania Hossam",
  description:
    "Content creation, reels, campaign concepts, moodboards, presentation design, brand coverage, and visual storytelling services by Hania Hossam.",
};

export default function ServicesPage() {
  return (
    <AnimatedSection className="px-5 pb-16">
      <div className="mx-auto max-w-7xl">
        <div className="grid items-start gap-8 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <h1 className="font-display text-5xl font-black leading-[.95] sm:text-6xl lg:text-7xl">
              Services
            </h1>
            <p className="mt-5 text-xl font-black leading-8">
              Social-first creative support for brands that need strategy,
              visuals, content ideas, and sharper storytelling.
            </p>
            <Link href="/about#contact" className="squishy-button mt-7 bg-[var(--orange)]">
              Start a Brief <ArrowRight size={18} />
            </Link>
          </div>
          <div className="clay-card relative bg-[var(--mint)] p-6">
            <PortfolioSticker kind="star" className="absolute right-6 top-6 bg-[var(--yellow)]" />
            <h2 className="font-display text-4xl font-black">What Hania can help with</h2>
            <div className="mt-6">
              <BadgeCloud items={services} />
            </div>
          </div>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {skills.slice(0, 9).map((skill, index) => (
            <div
              key={skill}
              className={`clay-card p-5 font-black ${
                index % 3 === 0
                  ? "bg-[var(--pink)]"
                  : index % 3 === 1
                    ? "bg-white"
                    : "bg-[var(--yellow)]"
              }`}
            >
              {skill}
            </div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}

