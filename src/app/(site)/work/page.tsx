import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AnimatedSection } from "@/components/animated-section";
import { ProjectPreviewCard, PortfolioSticker } from "@/components/visuals";
import { getPublicProjects } from "@/lib/content";
import { projects as fallbackProjects } from "@/lib/fallback-data";

type ProjectItem = (typeof fallbackProjects)[number];

export const metadata: Metadata = {
  title: "Work | Hania Hossam — Content Strategist & Creative Content Creator",
  description:
    "Portfolio case studies from Hania Hossam: content creation, strategies in action, reels, side quests, and moodboard projects.",
};

const categories = [
  {
    id: "content-creation",
    label: "Content Creation",
    match: ["Content Creation", "Reels & Content Creation", "Social Media Content"],
    color: "bg-[var(--pink)]",
    stickerKind: "star" as const,
    intro: "Campaign concepts, content calendars, social coverage, and visual storytelling.",
  },
  {
    id: "strategies",
    label: "Strategies in Action",
    match: ["Strategies in Action", "Strategy"],
    color: "bg-[var(--mint)]",
    stickerKind: "flower" as const,
    intro: "End-to-end strategy decks, campaign logic, layouts, and concept ownership.",
  },
  {
    id: "side-quests",
    label: "Side Quests",
    match: ["Side Quests"],
    color: "bg-[var(--yellow)]",
    stickerKind: "heart" as const,
    intro: "Live coverage, campaign support, and fast-turnaround creative work.",
  },
  {
    id: "moodboards",
    label: "Moodboards",
    match: ["Moodboards"],
    color: "bg-[var(--orange)]",
    stickerKind: "spark" as const,
    intro: "Styling references, visual direction, and on-set moodboard curation.",
  },
] as const;

export default async function WorkIndexPage() {
  const projects = (await getPublicProjects()) as ProjectItem[];

  return (
    <>
      <AnimatedSection className="bg-[var(--cream)] px-5 pb-10">
        <div className="mx-auto max-w-7xl">
          <h1 className="font-display text-5xl font-black leading-[.95] sm:text-6xl lg:text-7xl">
            Work
          </h1>
          <p className="mt-5 max-w-3xl text-xl font-black leading-8">
            Case studies, campaigns, reels, strategy decks, and visual direction — grouped by category.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            {categories.map((cat) => (
              <a
                key={cat.id}
                href={`#${cat.id}`}
                className={`rounded-full border-2 border-black px-4 py-2 text-sm font-black uppercase shadow-[0_3px_0_#161616] transition hover:-translate-y-0.5 ${cat.color}`}
              >
                {cat.label}
              </a>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {categories.map((cat) => {
        const catProjects = projects.filter((p) => (cat.match as readonly string[]).includes(p.category));
        if (!catProjects.length) return null;
        return (
          <AnimatedSection
            key={cat.id}
            id={cat.id}
            className="px-5 py-16"
          >
            <div className="mx-auto max-w-7xl">
              <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <h2 className="section-title">{cat.label}</h2>
                  <p className="mt-3 text-lg font-black">{cat.intro}</p>
                </div>
                <PortfolioSticker kind={cat.stickerKind} className={cat.color} />
              </div>
              <div className="grid gap-6 lg:grid-cols-2">
                {catProjects.map((project, index) => (
                  <ProjectPreviewCard
                    key={project.slug}
                    project={project}
                    tone={
                      index % 3 === 0
                        ? "bg-[var(--pink)]"
                        : index % 3 === 1
                          ? "bg-[var(--green)]"
                          : "bg-[var(--yellow)]"
                    }
                  />
                ))}
              </div>
            </div>
          </AnimatedSection>
        );
      })}

      <AnimatedSection className="bg-[var(--blue)] px-5 py-20 text-white">
        <div className="mx-auto max-w-7xl text-center">
          <h2 className="font-display text-4xl font-black leading-[.95] sm:text-5xl lg:text-6xl">
            Want to work together?
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-xl font-bold leading-8">
            Content creation, reels, campaigns, strategy decks, moodboards, or brand coverage — let&apos;s talk.
          </p>
          <Link href="/about#contact" className="squishy-button mt-7 inline-flex bg-[var(--yellow)] text-black">
            Contact Hania <ArrowRight size={18} />
          </Link>
        </div>
      </AnimatedSection>
    </>
  );
}
