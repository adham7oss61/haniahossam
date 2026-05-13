import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { AnimatedSection } from "@/components/animated-section";
import {
  AnimatedHaniaPhotos,
  BadgeCloud,
  CreatorStatsCard,
  GroovyArrow,
  GroovyWaveDivider,
  HowIShowUpCards,
  LogoTile,
  MoodboardGrid,
  PortfolioSticker,
  ProjectPreviewCard,
  ReelsCarousel,
  SectionEyebrow,
  StrengthBadgeCloud,
} from "@/components/visuals";
import {
  projects as fallbackProjects,
  reels as fallbackReels,
  strengths,
} from "@/lib/fallback-data";
import {
  getPublicClients,
  getPublicProjects,
  getPublicReels,
  getSettings,
} from "@/lib/content";
import { moodboardVisuals } from "@/lib/portfolio-assets";

type ProjectItem = (typeof fallbackProjects)[number];
type ReelItem = (typeof fallbackReels)[number];

const heroBadges = [
  "Content Creation",
  "Reels",
  "Campaigns",
  "Strategy",
  "Moodboards",
  "AI Visuals",
  "Layouts",
  "Coverage",
];

const directory = [
  ["Content Creation", "#content-creation", "bg-[var(--pink)]"],
  ["Strategies in Action", "#strategies", "bg-[var(--blue)] text-white"],
  ["Reels Creation", "#reels", "bg-[var(--yellow)]"],
  ["Side Quests", "#side-quests", "bg-[var(--orange)]"],
  ["Moodboards", "#moodboards", "bg-[var(--mint)]"],
  ["Strength Points", "#strengths", "bg-[var(--green)]"],
];

function byCategory(projects: ProjectItem[], categories: string[]) {
  return projects.filter((project) => categories.includes(project.category));
}

export default async function Home() {
  const [settings, projects, clients, reels] = await Promise.all([
    getSettings(),
    getPublicProjects(),
    getPublicClients(),
    getPublicReels(),
  ]);

  const typedProjects = projects as ProjectItem[];
  const contentProjects = byCategory(typedProjects, [
    "Content Creation",
    "Reels & Content Creation",
    "Social Media Content",
  ]);
  const strategyProjects = byCategory(typedProjects, [
    "Strategies in Action",
    "Strategy",
  ]);
  const sideProjects = byCategory(typedProjects, ["Side Quests"]);
  return (
    <>
      <AnimatedSection className="relative min-h-[calc(100svh-6rem)] overflow-hidden px-5 pb-16">
        <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1fr_.9fr]">
          <div className="relative z-10">
            <p className="mb-4 w-fit rounded-full border-2 border-black bg-[var(--yellow)] px-4 py-2 text-sm font-black uppercase shadow-[0_4px_0_#161616]">
              Alexandria-based creative content
            </p>
            <h1 className="max-w-5xl font-display text-6xl font-black leading-[.84] text-black sm:text-7xl lg:text-8xl xl:text-[7.8rem]">
              {settings.heroHeadline}
            </h1>
            <p className="mt-6 max-w-3xl text-2xl font-black leading-tight">
              Content that shows up loud, smart, visual, and scroll-ready.
            </p>
            <p className="mt-5 max-w-3xl text-lg font-semibold leading-8">
              Hania Hossam transforms ideas into social-first campaigns,
              short-form content, visual systems, strategy decks, and moodboards
              with a playful eye and agency-ready structure.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/work" className="squishy-button bg-[var(--orange)]">
                View Work <ArrowRight size={18} />
              </Link>
              <Link href="/about#contact" className="squishy-button bg-[var(--mint)]">
                Contact Hania <Sparkles size={18} />
              </Link>
            </div>
            <div className="mt-7">
              <BadgeCloud items={heroBadges} />
            </div>
          </div>

          <div className="relative">
            <div className="groovy-panel absolute inset-x-5 inset-y-7 rotate-2 rounded-[3rem] border-[4px] border-black" />
            <AnimatedHaniaPhotos />
            <div className="absolute -bottom-2 left-3 rounded-[1.4rem] border-[3px] border-black bg-white px-5 py-3 font-display text-2xl font-black shadow-[0_6px_0_#161616]">
              All in, always.
            </div>
          </div>
        </div>
      </AnimatedSection>

      <div className="marquee border-y-[3px] border-black bg-[var(--black)] py-4 text-white">
        <div>
          CONTENT CREATION * REELS * CAMPAIGNS * STRATEGY * MOODBOARDS * AI
          VISUALS * COVERAGE * LAYOUTS * VISUAL STORYTELLING * PRESENTATION
          DESIGN *
        </div>
      </div>

      <GroovyWaveDivider />

      <AnimatedSection className="bg-[var(--green)] px-5 py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-[.75fr_1.25fr]">
          <div>
            <SectionEyebrow label="mid-level content creator" color="bg-[var(--yellow)]" />
            <h2 className="section-title">Creator Stats</h2>
            <p className="mt-4 max-w-md text-lg font-black">
              Real numbers. Real timeline. Real role.
            </p>
            <div className="mt-6 hidden lg:block">
              <GroovyArrow />
            </div>
          </div>
          <CreatorStatsCard />
        </div>
      </AnimatedSection>

      <AnimatedSection className="bg-[var(--blue)] px-5 py-16 text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-[.7fr_1.3fr]">
          <div className="relative min-h-72">
            <PortfolioSticker kind="star" className="absolute left-6 top-2 bg-[var(--orange)]" />
            <div className="absolute bottom-0 left-6 rounded-[2rem] border-[4px] border-black bg-[var(--cream)] p-6 text-black shadow-[10px_12px_0_#161616]">
              <p className="font-display text-4xl font-black">trend radar</p>
              <p className="mt-2 text-sm font-black">Reels + layouts + ideas</p>
            </div>
          </div>
          <div>
            <h2 className="section-title text-white">Best Known For</h2>
            <p className="mt-2 font-display text-3xl font-black">
              From my manager&apos;s eyes
            </p>
            <blockquote className="clay-card mt-6 bg-white p-6 text-lg font-semibold leading-8 text-black">
              &quot;Hania has shown significant professional development over the
              past year, particularly in acquiring new technical skills. She has
              become the team&apos;s benchmark for visual presentation layouts,
              consistently delivering high quality work in this area. Her
              strengths in creative thinking and art direction are evident, and
              she has a sharp eye for identifying emerging trends, especially
              within Reels and short-form video content.&quot;
            </blockquote>
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="bg-[var(--green)] px-5 py-16">
        <div className="mx-auto max-w-7xl">
          <SectionEyebrow label="personality card" color="bg-[var(--pink)]" />
          <h2 className="section-title">How I Show Up</h2>
          <div className="mt-8">
            <HowIShowUpCards />
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="bg-[var(--orange)] px-5 py-16">
        <div className="mx-auto max-w-7xl">
          <h2 className="section-title text-center">Clients I&apos;ve Worked With</h2>
          <p className="mx-auto mt-4 max-w-3xl text-center text-lg font-black">
            Brands Hania has created content for, built strategy with, and supported across campaigns and coverage.
          </p>
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {clients.map((client) => (
              <LogoTile key={client.id} name={client.name} logoUrl={client.logoUrl} />
            ))}
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection id="work" className="px-5 py-16">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-start gap-6 lg:grid-cols-[.75fr_1.25fr]">
            <div>
              <h2 className="section-title">The Good Stuff</h2>
              <p className="mt-4 text-lg font-black">
                Browse the full portfolio — grouped by category and outcome.
              </p>
              <Link href="/work" className="squishy-button mt-6 bg-[var(--yellow)]">
                Open Work Index <ArrowRight size={18} />
              </Link>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {directory.map(([title, href, color]) => (
                <a
                  key={title}
                  href={href}
                  className={`clay-card group p-5 font-display text-3xl font-black transition hover:-translate-y-1 ${color}`}
                >
                  {title}
                  <ArrowRight className="mt-3 transition group-hover:translate-x-2" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </AnimatedSection>

      <ProjectSection id="content-creation" title="Content Creation" projects={contentProjects} />

      <ProjectSection
        id="strategies"
        title="Strategies in Action"
        projects={strategyProjects}
        intro="Strategy decks, campaign logic, layouts, and concept ownership."
      />

      <AnimatedSection id="reels" className="bg-[var(--pink)] px-5 py-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <SectionEyebrow label="short-form content" color="bg-[var(--orange)]" />
              <h2 className="section-title">Sample of My Reels Creation</h2>
              <p className="mt-4 text-lg font-black">
                Ideation, shooting support, editing direction, hooks, and trend-led coverage.
              </p>
            </div>
            <Link href="/reels" className="squishy-button bg-white">
              Reels Page <ArrowRight size={18} />
            </Link>
          </div>
          <ReelsCarousel reels={reels as ReelItem[]} />
        </div>
      </AnimatedSection>

      <ProjectSection id="side-quests" title="Side Quests" projects={sideProjects} />

      <GroovyWaveDivider />

      <AnimatedSection id="moodboards" className="bg-[var(--orange)] px-5 py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-[.85fr_1.15fr]">
          <div>
            <h2 className="section-title text-white">Moodboards</h2>
            <p className="mt-5 text-xl font-black leading-8 text-black">
              From styling references to moodboard curation, Hania shapes visual
              direction before content goes live.
            </p>
            <div className="mt-6">
              <BadgeCloud
                items={[
                  "Styling moodboards",
                  "On-set assistance",
                  "Whole moodboard curation",
                  "Visual direction",
                ]}
              />
            </div>
            <Link href="/moodboards" className="squishy-button mt-6 bg-white">
              Moodboards Page <ArrowRight size={18} />
            </Link>
          </div>
          <MoodboardGrid visual={moodboardVisuals[0]} />
        </div>
      </AnimatedSection>

      <AnimatedSection id="strengths" className="px-5 py-16">
        <div className="mx-auto max-w-7xl">
          <SectionEyebrow label="what I bring" color="bg-[var(--mint)]" />
          <h2 className="section-title">My Strength Points</h2>
          <p className="mt-4 max-w-3xl text-lg font-black">
            What Hania brings to every brief, brand, and team.
          </p>
          <div className="mt-8">
            <StrengthBadgeCloud strengths={strengths} />
          </div>
        </div>
      </AnimatedSection>

      <GroovyWaveDivider />

      <AnimatedSection className="bg-[var(--blue)] px-5 py-20 text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-[.9fr_1.1fr]">
          <div>
            <p className="section-eyebrow mb-5 bg-[var(--yellow)] text-black">
              AND, more coming soon ✦
            </p>
            <h2 className="font-display text-5xl font-black leading-none sm:text-6xl lg:text-7xl">
              Want content that feels alive?
            </h2>
            <p className="mt-5 max-w-3xl text-xl font-bold leading-8">
              Let&apos;s create reels, campaigns, calendars, and visual ideas that
              help your brand show up with personality.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/about#contact" className="squishy-button bg-[var(--yellow)] text-black">
                Contact Hania <ArrowRight size={18} />
              </Link>
              <a href="https://wa.me/201005518477" className="squishy-button bg-[var(--mint)] text-black">
                WhatsApp <Sparkles size={18} />
              </a>
            </div>
          </div>
          <AnimatedHaniaPhotos compact />
        </div>
      </AnimatedSection>
    </>
  );
}

function ProjectSection({
  id,
  title,
  projects,
  intro,
}: {
  id: string;
  title: string;
  projects: ProjectItem[];
  intro?: string;
}) {
  return (
    <AnimatedSection id={id} className="bg-[var(--cream)] px-5 py-16">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="section-title">{title}</h2>
            {intro ? <p className="mt-4 text-lg font-black">{intro}</p> : null}
          </div>
          <PortfolioSticker kind={id === "side-quests" ? "heart" : "star"} className="bg-[var(--yellow)]" />
        </div>
        <div className="grid gap-6 lg:grid-cols-2">
          {projects.map((project, index) => (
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
}
