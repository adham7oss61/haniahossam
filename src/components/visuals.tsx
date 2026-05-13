import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { cn, initials } from "@/lib/utils";
import {
  extractedProfilePhotos,
  projectVisualMap,
  type PortfolioAsset,
} from "@/lib/portfolio-assets";

export function BadgeCloud({ items }: { items: string[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((item, index) => (
        <span
          key={item}
          className={cn(
            "rounded-full border-2 border-black px-3 py-1 text-xs font-black uppercase shadow-[0_3px_0_#161616]",
            index % 5 === 0 && "bg-[var(--yellow)]",
            index % 5 === 1 && "bg-[var(--mint)]",
            index % 5 === 2 && "bg-[var(--pink)]",
            index % 5 === 3 && "bg-[var(--purple)]",
            index % 5 === 4 && "bg-white",
          )}
        >
          {item}
        </span>
      ))}
    </div>
  );
}

export function AnimatedHaniaPhotos({
  className,
  compact = false,
}: {
  className?: string;
  compact?: boolean;
}) {
  return (
    <div
      className={cn(
        "group relative mx-auto min-h-[24rem] w-full max-w-[34rem]",
        compact && "min-h-[18rem] max-w-[28rem]",
        className,
      )}
      aria-label="Animated Hania Hossam profile photos"
    >
      <div className="absolute inset-x-8 bottom-4 h-20 rounded-full bg-black/20 blur-xl" />
      {extractedProfilePhotos.map((photo, index) => {
        const positions = [
          "left-0 top-8 rotate-[-8deg] group-hover:left-[-.75rem] group-hover:rotate-[-13deg]",
          "left-1/2 top-0 z-20 -translate-x-1/2 rotate-[4deg] group-hover:top-[-.6rem] group-hover:rotate-[1deg]",
          "right-0 top-10 rotate-[9deg] group-hover:right-[-.75rem] group-hover:rotate-[14deg]",
        ];
        return (
          <figure
            key={photo.key}
            className={cn(
              "absolute z-10 w-[42%] overflow-hidden rounded-[2rem] border-[4px] border-black bg-white p-2 shadow-[10px_12px_0_#161616] transition duration-300 ease-out",
              compact ? "w-[38%]" : "w-[42%]",
              positions[index],
            )}
          >
            <div className="relative aspect-[3/4] overflow-hidden rounded-[1.4rem] bg-[var(--cream)]">
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                priority
                sizes="(min-width: 1024px) 15rem, 42vw"
                className="object-contain object-bottom"
              />
            </div>
          </figure>
        );
      })}
      <div className="absolute -right-2 bottom-4 z-30 rounded-full border-[3px] border-black bg-[var(--yellow)] px-4 py-2 text-sm font-black uppercase shadow-[0_5px_0_#161616]">
        behind the ideas
      </div>
      <PortfolioSticker kind="star" className="pointer-events-none absolute -left-14 -top-12 z-0 scale-75 bg-[var(--yellow)] opacity-80" />
      <PortfolioSticker kind="heart" className="pointer-events-none absolute -right-8 -top-10 z-0 scale-75 bg-[var(--pink)] opacity-80" />
    </div>
  );
}

export function PortfolioSticker({
  kind = "star",
  className,
}: {
  kind?: "star" | "heart" | "flower" | "spark";
  className?: string;
}) {
  if (kind === "heart") {
    return <span aria-hidden="true" className={cn("sticker-heart", className)} />;
  }
  if (kind === "flower") {
    return <span aria-hidden="true" className={cn("sticker-flower", className)} />;
  }
  if (kind === "spark") {
    return <span aria-hidden="true" className={cn("sticker-spark", className)} />;
  }
  return <span aria-hidden="true" className={cn("sticker-star", className)} />;
}

export function GroovyArrow({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "grid size-20 rotate-12 place-items-center rounded-[1.4rem] border-[3px] border-black bg-[var(--orange)] shadow-[7px_7px_0_#161616]",
        className,
      )}
    >
      <ArrowUpRight size={42} strokeWidth={4} />
    </div>
  );
}

export function ClayImageFrame({
  src,
  alt,
  label,
  variant = "landscape",
  className,
  priority = false,
}: {
  src: string;
  alt: string;
  label?: string;
  variant?: "landscape" | "portrait" | "square";
  className?: string;
  priority?: boolean;
}) {
  const aspectClass =
    variant === "portrait"
      ? "aspect-[4/5]"
      : variant === "square"
        ? "aspect-square"
        : "aspect-[16/10]";
  return (
    <figure
      className={cn(
        "clay-card overflow-hidden bg-white p-3 transition duration-200 hover:-translate-y-1 hover:rotate-[-.5deg]",
        className,
      )}
    >
      <div className={cn("relative overflow-hidden rounded-[1.15rem] border-[3px] border-black bg-[var(--cream)]", aspectClass)}>
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 34rem, 92vw"
          className="object-cover"
        />
      </div>
      {label ? (
        <figcaption className="mt-3 w-fit rounded-full border-2 border-black bg-[var(--yellow)] px-3 py-2 text-xs font-black uppercase">
          {label}
        </figcaption>
      ) : null}
    </figure>
  );
}

export function SourceReferenceFrame({
  src,
  alt,
  label,
}: {
  src: string;
  alt: string;
  label: string;
}) {
  return (
    <figure className="rounded-[1.2rem] border-2 border-black bg-white p-2 shadow-[0_5px_0_#161616]">
      <div className="relative aspect-video overflow-hidden rounded-xl bg-[var(--cream)]">
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(min-width: 768px) 24rem, 90vw"
          className="object-contain"
        />
      </div>
      <figcaption className="mt-2 text-xs font-black uppercase text-black/60">
        {label}
      </figcaption>
    </figure>
  );
}

export function CreatorStatsCard() {
  const stats = [
    ["Name", "Hania Hossam"],
    ["Role", "Mid-Level Content Creator"],
    ["Content Creation", "15+ Accounts"],
    ["Active Hours", "12:00 PM"],
    ["Time in Field", "3 Years"],
    ["Target Rank", "Senior Content Creator"],
  ];

  return (
    <div className="clay-card relative overflow-hidden bg-[var(--pink)] p-6">
      <PortfolioSticker kind="spark" className="absolute right-5 top-5 bg-[var(--yellow)]" />
      <div className="grid gap-4 sm:grid-cols-2">
        {stats.map(([label, value]) => (
          <div key={label} className="stat-pill">
            <span>{label}</span>
            <strong>{value}</strong>
          </div>
        ))}
      </div>
      <div className="mt-5 rounded-[1.4rem] border-[3px] border-black bg-white p-4">
        <div className="flex justify-between text-sm font-black">
          <span>Crisis Management</span>
          <span>95%</span>
        </div>
        <div className="mt-3 h-5 rounded-full border-2 border-black bg-[var(--cream)] p-1">
          <div className="h-full w-[95%] rounded-full bg-[var(--blue)]" />
        </div>
      </div>
    </div>
  );
}

export function HowIShowUpCards() {
  const cards = [
    ["What I Do", "Content creator at heart."],
    [
      "Known For",
      "Clean visuals. Thoughtful styling. An eye for details that quietly stand out.",
    ],
    [
      "How I Work",
      "Generates ideas easily, executes with focus, thrives in collaboration, learns fast, and asks questions.",
    ],
    ["Growth Signals", "Bigger ownership. Faster learning curve. Stronger creative direction."],
    ["Personality Patch", "All in, always."],
  ];

  return (
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-5">
      {cards.map(([title, copy], index) => (
        <div key={title} className="clay-card bg-white p-5">
          <div className="mb-4 grid size-12 place-items-center rounded-full border-2 border-black bg-[var(--orange)] font-black">
            {index + 1}
          </div>
          <h3 className="font-display text-2xl font-black">{title}</h3>
          <p className="mt-3 text-sm font-bold leading-6">{copy}</p>
        </div>
      ))}
    </div>
  );
}

export function PhoneMockup({
  title,
  imageSrc,
  alt,
  tone = "pink",
  className,
}: {
  title: string;
  imageSrc?: string | null;
  alt?: string | null;
  tone?: "pink" | "blue" | "green" | "orange" | "yellow";
  className?: string;
}) {
  const toneClass = {
    pink: "from-[var(--pink)] to-[var(--yellow)]",
    blue: "from-[var(--blue)] to-[var(--mint)]",
    green: "from-[var(--green)] to-[var(--cream)]",
    orange: "from-[var(--orange)] to-[var(--yellow)]",
    yellow: "from-[var(--yellow)] to-white",
  }[tone];

  return (
    <div
      className={cn(
        "relative mx-auto h-[19rem] w-[9.5rem] rounded-[2rem] border-[5px] border-black bg-black p-2 shadow-[10px_12px_0_rgba(0,0,0,.32)]",
        className,
      )}
      aria-label={`${title} phone mockup`}
    >
      <div className="absolute left-1/2 top-2 z-10 h-5 w-16 -translate-x-1/2 rounded-b-xl bg-black" />
      <div
        className={cn(
          "relative h-full overflow-hidden rounded-[1.45rem] bg-gradient-to-br",
          toneClass,
        )}
      >
        {imageSrc ? (
          <div className="absolute inset-x-2 top-9 overflow-hidden rounded-2xl border-2 border-black bg-white">
            <div className="relative aspect-video">
              <Image
                src={imageSrc}
                alt={alt || title}
                width={1920}
                height={1080}
                sizes="10rem"
                className="h-full w-full object-contain"
              />
            </div>
          </div>
        ) : (
          <div className="absolute inset-x-3 top-7 grid gap-2">
            {[0, 1, 2].map((row) => (
              <div key={row} className="flex gap-2">
                {[0, 1].map((col) => (
                  <div
                    key={`${row}-${col}`}
                    className="aspect-[3/4] flex-1 rounded-xl border-2 border-black bg-white/75"
                  />
                ))}
              </div>
            ))}
          </div>
        )}
        <div className="absolute inset-x-3 bottom-4 rounded-2xl border-2 border-black bg-white p-2 text-center text-[10px] font-black uppercase leading-tight">
          {title}
        </div>
      </div>
    </div>
  );
}

export function LaptopMockup({
  title,
  subtitle,
  imageSrc,
  alt,
  className,
}: {
  title: string;
  subtitle?: string;
  imageSrc?: string | null;
  alt?: string | null;
  className?: string;
}) {
  return (
    <div className={cn("relative mx-auto max-w-md", className)}>
      <div className="rounded-t-[1.4rem] border-[5px] border-black bg-black p-3 shadow-[10px_12px_0_rgba(0,0,0,.3)]">
        <div className="relative aspect-video overflow-hidden rounded-xl border-2 border-black bg-[var(--cream)]">
          {imageSrc ? (
            <div className="absolute inset-0 bg-white">
              <Image
                src={imageSrc}
                alt={alt || title}
                width={1920}
                height={1080}
                sizes="(min-width: 1024px) 38rem, 92vw"
                className="h-full w-full object-contain"
              />
            </div>
          ) : (
            <div className="h-full bg-[radial-gradient(circle_at_20%_20%,#F48AB8_0_12%,transparent_13%),radial-gradient(circle_at_80%_65%,#63D7B0_0_16%,transparent_17%),linear-gradient(135deg,#F6E8D1,#BDA7FF)] p-5">
              <div className="mb-4 h-5 w-24 rounded-full border-2 border-black bg-white" />
              <p className="font-display text-4xl font-black uppercase leading-none text-black">
                {title}
              </p>
              {subtitle ? (
                <p className="mt-3 max-w-[14rem] text-xs font-black uppercase">
                  {subtitle}
                </p>
              ) : null}
            </div>
          )}
        </div>
      </div>
      <div className="mx-auto h-5 w-[92%] rounded-b-[2rem] border-x-[5px] border-b-[5px] border-black bg-zinc-300" />
    </div>
  );
}

export function LogoTile({
  name,
  logoUrl,
}: {
  name: string;
  logoUrl?: string | null;
}) {
  return (
    <div
      className={cn(
        "group grid min-h-24 place-items-center rounded-[1.4rem] border-[3px] border-black px-4 text-center shadow-[0_7px_0_#161616] transition duration-200 hover:-translate-y-1 hover:rotate-[-1deg]",
        logoUrl
          ? "bg-[var(--orange)] hover:bg-[var(--yellow)]"
          : "bg-white hover:bg-[var(--yellow)]",
      )}
    >
      {logoUrl ? (
        <div className="relative h-16 w-full">
          <Image
            src={logoUrl}
            alt={`${name} client logo`}
            fill
            sizes="12rem"
            className="object-contain"
          />
        </div>
      ) : (
        <span className="text-sm font-black uppercase leading-tight tracking-wide">
          {name}
        </span>
      )}
    </div>
  );
}

export function ProjectVisual({
  title,
  type,
  imageUrl,
  alt,
  className,
}: {
  title: string;
  type?: string | null;
  imageUrl?: string | null;
  alt?: string | null;
  className?: string;
}) {
  if (imageUrl) {
    return (
      <ClayImageFrame
        src={imageUrl}
        alt={alt || `${title} portfolio visual`}
        label={title}
        variant={type === "phone" ? "portrait" : "landscape"}
        className={className}
      />
    );
  }

  if (type === "laptop") {
    return <LaptopMockup title={title} subtitle="strategy deck" className={className} />;
  }

  if (type === "mixed") {
    return (
      <div className="grid items-end gap-4 sm:grid-cols-[.8fr_1.2fr]">
        <PhoneMockup title="content calendar" tone="pink" className="scale-90" />
        <LaptopMockup title={title} subtitle="campaign layout" />
      </div>
    );
  }

  return <PhoneMockup title={title} tone="blue" className={className} />;
}

export function PortfolioImageFrame({
  asset,
  imageSrc,
  alt,
  title,
  variant = "card",
  priority = false,
  className,
}: {
  asset?: PortfolioAsset;
  imageSrc?: string;
  alt?: string;
  title?: string;
  variant?: "card" | "laptop" | "phone";
  priority?: boolean;
  className?: string;
}) {
  const src = imageSrc || asset?.src;
  const imageAlt = alt || asset?.alt || title || "Hania Hossam portfolio visual";
  const caption = title || asset?.title;

  if (!src) return null;

  if (variant === "laptop") {
    return (
      <LaptopMockup
        title={caption || "Portfolio visual"}
        imageSrc={src}
        alt={imageAlt}
        className={className}
      />
    );
  }

  if (variant === "phone") {
    return (
      <PhoneMockup
        title={caption || "Portfolio visual"}
        imageSrc={src}
        alt={imageAlt}
        tone="blue"
        className={className}
      />
    );
  }

  return (
    <figure
      className={cn(
        "group clay-card overflow-hidden bg-white p-3 transition duration-200 hover:-translate-y-1 hover:rotate-[-.6deg]",
        className,
      )}
    >
      <div className="relative aspect-video overflow-hidden rounded-[1.15rem] border-[3px] border-black bg-[var(--cream)]">
        <Image
          src={src}
          alt={imageAlt}
          fill
          priority={priority}
          sizes="(min-width: 1280px) 42rem, (min-width: 768px) 48vw, 92vw"
          className="object-contain"
        />
      </div>
      {caption ? (
        <figcaption className="mt-3 rounded-full border-2 border-black bg-[var(--yellow)] px-3 py-2 text-xs font-black uppercase">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}

export function ProjectPreviewCard({
  project,
  tone = "bg-[var(--pink)]",
}: {
  project: {
    title: string;
    slug: string;
    category: string;
    brand: string;
    role: string;
    description: string;
    labels: string[];
    imageUrl?: string | null;
    altText?: string | null;
  };
  tone?: string;
}) {
  const visual = project.imageUrl
    ? { src: project.imageUrl, alt: project.altText || `${project.title} preview` }
    : projectVisualMap[project.slug];

  return (
    <article className={cn("clay-card overflow-hidden p-5", tone)}>
      <div className="grid gap-5 md:grid-cols-[.95fr_1.05fr]">
        <div>
          <p className="w-fit rounded-full border-2 border-black bg-white px-4 py-2 text-xs font-black uppercase">
            {project.category}
          </p>
          <h3 className="mt-4 font-display text-4xl font-black">{project.title}</h3>
          <p className="mt-3 text-sm font-black uppercase">Role: {project.role}</p>
          <p className="mt-3 font-semibold leading-7">{project.description}</p>
          <div className="mt-5">
            <BadgeCloud items={project.labels.slice(0, 4)} />
          </div>
          <Link
            href={`/work/${project.slug}`}
            className="focus-ring mt-5 inline-flex items-center gap-2 rounded-full border-2 border-black bg-white px-4 py-2 text-sm font-black shadow-[0_4px_0_#161616]"
          >
            View case <ArrowUpRight size={16} />
          </Link>
        </div>
        {visual?.src ? (
          <ClayImageFrame
            src={visual.src}
            alt={visual.alt}
            label={project.brand}
            className="bg-[var(--cream)]"
          />
        ) : (
          <LaptopMockup title={project.brand} subtitle="campaign system" />
        )}
      </div>
    </article>
  );
}

export function ReelsCarousel({
  reels,
}: {
  reels: Array<{ id: string; title: string; labels: string[]; category: string }>;
}) {
  return (
    <div className="flex snap-x gap-5 overflow-x-auto pb-6">
      {reels.map((reel, index) => (
        <div key={reel.id} className="min-w-[16rem] snap-center">
          <PhoneMockup
            title={reel.title}
            tone={index % 2 === 0 ? "blue" : "yellow"}
            className="transition hover:-translate-y-2 hover:rotate-[-2deg]"
          />
          <div className="mt-5">
            <BadgeCloud items={reel.labels.slice(0, 3)} />
          </div>
        </div>
      ))}
    </div>
  );
}

export function MoodboardGrid({ visual }: { visual?: PortfolioAsset }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {visual ? (
        <div className="sm:col-span-2">
          <ClayImageFrame src={visual.src} alt={visual.alt} label={visual.title} />
        </div>
      ) : null}
      {["styling references", "visual direction", "on-set styling", "whole moodboard curation"].map(
        (item, index) => (
          <div
            key={item}
            className={cn(
              "clay-card min-h-32 p-5 font-display text-2xl font-black",
              index % 2 === 0 ? "bg-[var(--mint)]" : "bg-white",
            )}
          >
            {item}
          </div>
        ),
      )}
    </div>
  );
}

export function StrengthBadgeCloud({ strengths }: { strengths: string[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
      {strengths.map((strength, index) => (
        <div key={strength} className="clay-card bg-white p-5 text-center font-black">
          <span className="mx-auto mb-3 grid size-11 place-items-center rounded-full border-2 border-black bg-[var(--yellow)]">
            {index + 1}
          </span>
          {strength}
        </div>
      ))}
    </div>
  );
}

export function AvatarClay({ label = "HH" }: { label?: string }) {
  return (
    <div className="relative grid aspect-square w-full max-w-[15rem] place-items-center rounded-[3rem] border-[4px] border-black bg-[var(--pink)] shadow-[12px_14px_0_#161616]">
      <div className="absolute -right-5 -top-5 size-16 rotate-12 rounded-[1.4rem] border-[3px] border-black bg-[var(--yellow)] shadow-[0_5px_0_#161616]" />
      <div className="grid size-32 place-items-center rounded-full border-[4px] border-black bg-[var(--cream)] text-5xl font-black">
        {initials(label)}
      </div>
      <p className="absolute bottom-5 rounded-full border-2 border-black bg-white px-4 py-2 text-xs font-black uppercase">
        profile image
      </p>
    </div>
  );
}

export function StickerSet() {
  return (
    <div aria-hidden="true" className="hidden md:block">
      <div className="sticker-star absolute left-[4%] top-[16%] bg-[var(--yellow)]" />
      <div className="sticker-heart absolute right-[7%] top-[20%] bg-[var(--orange)]" />
      <div className="sticker-flower absolute bottom-[9%] left-[10%]" />
      <div className="sticker-arrow absolute bottom-[14%] right-[12%]">
        <ArrowUpRight size={42} strokeWidth={4} />
      </div>
    </div>
  );
}

/**
 * Groovy horizontal wave divider — recreates the scrolling wave pattern from image 1.
 * Each colour band matches Hania's source-board palette.
 */
export function GroovyWaveDivider({ className }: { className?: string }) {
  const colors = [
    "var(--yellow)",
    "var(--pink)",
    "var(--orange)",
    "var(--mint)",
    "var(--green)",
    "var(--blue)",
  ];
  return (
    <div
      aria-hidden="true"
      className={cn("wave-strip", className)}
      style={{ background: "var(--black)" }}
    >
      <svg
        viewBox="0 0 1440 56"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {colors.map((color, i) => {
          const y = 8 + i * 8;
          const amp = 5;
          const freq = 0.012;
          const phase = i * 0.9;
          const points = Array.from({ length: 145 }, (_, x) => {
            const px = x * 10;
            const py = y + Math.sin(px * freq + phase) * amp;
            return `${px},${py.toFixed(2)}`;
          }).join(" ");
          return (
            <polyline
              key={color}
              points={points}
              fill="none"
              stroke={color}
              strokeWidth="4"
              strokeLinecap="round"
            />
          );
        })}
      </svg>
    </div>
  );
}

/**
 * Section anchor badge — recreates the groovy pill+label pattern seen in images
 * 9 (Content Creation star), 18 (Strategies frog), 25 (Reels hearts),
 * 29 (Side Quests heart), 33 (Moodboards flower), 35 (Strength Points flower).
 */
export function SectionEyebrow({
  label,
  icon,
  color = "bg-[var(--yellow)]",
}: {
  label: string;
  icon?: React.ReactNode;
  color?: string;
}) {
  return (
    <p className={cn("section-eyebrow mb-3", color)}>
      {icon}
      {label}
    </p>
  );
}
