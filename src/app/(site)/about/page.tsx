import Link from "next/link";
import type { ReactNode } from "react";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { AnimatedSection, TiltCard } from "@/components/animated-section";
import { ContactForm } from "@/components/contact-form";
import {
  AnimatedHaniaPhotos,
  BadgeCloud,
  CreatorStatsCard,
  HowIShowUpCards,
  StrengthBadgeCloud,
} from "@/components/visuals";
import {
  CONTACT,
  courses as fallbackCourses,
  education,
  experiences,
  passionPoints,
  services as fallbackServices,
  settings as fallbackSettings,
  skills as fallbackSkills,
} from "@/lib/fallback-data";
import { getSettings } from "@/lib/content";

type Settings = typeof fallbackSettings;

function getSetting<K extends keyof Settings>(s: unknown, key: K): Settings[K] {
  const obj = s as Partial<Settings>;
  const val = obj[key];
  if (Array.isArray(val) && val.length > 0) return val as Settings[K];
  if (typeof val === "string" && val.trim() !== "") return val as Settings[K];
  return fallbackSettings[key];
}

export const metadata = {
  title: "About Hania Hossam | Content Strategist",
  description:
    "Meet Hania Hossam, a content strategist and creative content creator based in Alexandria, Egypt.",
};

export default async function AboutPage() {
  const settings = await getSettings();
  return (
    <>
      <AnimatedSection className="px-5 pb-16">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1fr_.75fr]">
          <div>
            <h1 className="font-display text-5xl font-black leading-[.95] sm:text-6xl lg:text-7xl">
              Hello, I&apos;m Hania.
            </h1>
            <p className="mt-4 text-2xl font-black">{CONTACT.title}</p>
            <div className="mt-6 grid gap-4 text-lg font-semibold leading-8 text-black/75">
              <p>
                I&apos;m Hania Hossam, a content strategist and creative content
                creator based in Alexandria, Egypt. My work focuses on visual
                storytelling, social media strategy, campaign ideation,
                presentation design, moodboarding, and short-form content.
              </p>
              <p>
                I&apos;ve worked across content creation, social media strategy,
                editorial content, campaign concepts, and visual direction. I
                enjoy projects where I can shape the idea, build the visual
                direction, collaborate with creative teams, and turn concepts
                into clear, engaging content outputs.
              </p>
              <p>
                My creative interests sit at the intersection of digital
                culture, social media trends, fashion, styling, brand
                storytelling, and emerging AI tools in creative work.
              </p>
            </div>
            <div className="mt-6">
              <BadgeCloud items={[...passionPoints, ...fallbackSkills.slice(0, 4)]} />
            </div>
          </div>
          <div className="clay-card bg-[var(--pink)] p-8">
            <AnimatedHaniaPhotos compact />
            <div className="mt-8 grid gap-3">
              <p className="stat-pill">
                <span>Location</span>
                <strong>{CONTACT.location}</strong>
              </p>
              <p className="stat-pill">
                <span>Instagram</span>
                <strong>{CONTACT.instagramHandle}</strong>
              </p>
              <p className="stat-pill">
                <span>Mode</span>
                <strong>All in, always</strong>
              </p>
            </div>
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="bg-[var(--green)] px-5 py-16">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 lg:grid-cols-[.85fr_1.15fr]">
            <div>
              <h2 className="section-title">Creator Stats</h2>
              <p className="mt-4 text-lg font-black">
                Real career stats and role details at a glance.
              </p>
            </div>
            <CreatorStatsCard stats={getSetting(settings, "creatorStats")} />
          </div>
          <div className="mt-10">
            <HowIShowUpCards cards={getSetting(settings, "howIShowUpCards")} />
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="px-5 py-16">
        <div className="mx-auto max-w-7xl">
          <h2 className="section-title">Experience</h2>
          <div className="mt-10 grid gap-6">
            {experiences.map((experience, index) => (
              <article
                key={`${experience.title}-${experience.company}`}
                className="clay-card grid gap-5 bg-white p-5 md:grid-cols-[10rem_1fr]"
              >
                <div className="grid size-24 place-items-center rounded-full border-[3px] border-black bg-[var(--orange)] font-display text-4xl font-black shadow-[0_6px_0_#161616]">
                  {index + 1}
                </div>
                <div>
                  <p className="text-sm font-black uppercase text-black/60">
                    {experience.dates}
                  </p>
                  <h3 className="mt-1 font-display text-4xl font-black">
                    {experience.title}
                  </h3>
                  <p className="mt-1 text-lg font-black">{experience.company}</p>
                  {"type" in experience && experience.type ? (
                    <p className="mt-1 text-sm font-black uppercase">
                      {experience.type}
                    </p>
                  ) : null}
                  {experience.bullets.length ? (
                    <ul className="mt-4 grid gap-2 text-sm font-semibold leading-6">
                      {experience.bullets.map((bullet) => (
                        <li key={bullet}>* {bullet}</li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="bg-[var(--blue)] px-5 py-16 text-white">
        <div className="mx-auto max-w-7xl">
          <h2 className="section-title text-white">Education</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {education.map((item) => (
              <TiltCard key={item.title} className="clay-card bg-white p-6 text-black">
                <h3 className="font-display text-3xl font-black">{item.title}</h3>
                <div className="mt-4 grid gap-2 text-sm font-black uppercase">
                  {item.meta.map((meta) => (
                    <p key={meta}>{meta}</p>
                  ))}
                </div>
              </TiltCard>
            ))}
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="px-5 py-16">
        <div className="mx-auto max-w-7xl">
          <h2 className="section-title">What I Can Help With</h2>
          <div className="mt-8">
            <BadgeCloud items={getSetting(settings, "editableServices").length ? getSetting(settings, "editableServices") : fallbackServices} />
          </div>
          <div className="mt-8">
            <StrengthBadgeCloud strengths={getSetting(settings, "editableSkills").length ? getSetting(settings, "editableSkills") : fallbackSkills.slice(0, 10)} />
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="bg-[var(--yellow)] px-5 py-16">
        <div className="mx-auto max-w-7xl">
          <h2 className="section-title">Courses & Creative Learning</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {(getSetting(settings, "editableCourses").length ? getSetting(settings, "editableCourses") : fallbackCourses).map((course) => (
              <TiltCard key={course} className="clay-card bg-white p-5 font-black">
                {course}
              </TiltCard>
            ))}
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection id="contact" className="bg-[var(--cream)] px-5 py-16">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <h2 className="section-title">Let&apos;s make something good.</h2>
            <p className="mt-4 text-lg font-bold leading-8">
              For content creation, reels, campaign ideas, moodboards,
              presentation design, visual storytelling, or brand coverage,
              contact Hania.
            </p>
            <div className="mt-6 grid gap-3">
              <ContactCard
                icon={<Mail size={18} />}
                label="Email Hania"
                value={CONTACT.email}
                href={`mailto:${CONTACT.email}`}
              />
              <ContactCard
                icon={<Phone size={18} />}
                label="Phone"
                value={CONTACT.phone}
                href={`tel:${CONTACT.phone}`}
              />
              <ContactCard
                icon={<Send size={18} />}
                label="WhatsApp"
                value="Message Hania"
                href={CONTACT.whatsapp}
              />
              <ContactCard
                icon={<MapPin size={18} />}
                label="Instagram"
                value={CONTACT.instagramHandle}
                href={CONTACT.instagram}
              />
              <ContactCard
                icon={<MapPin size={18} />}
                label="LinkedIn"
                value="Hania Hossam"
                href={CONTACT.linkedin}
              />
            </div>
          </div>
          <ContactForm />
        </div>
      </AnimatedSection>
    </>
  );
}

function ContactCard({
  icon,
  label,
  value,
  href,
}: {
  icon: ReactNode;
  label: string;
  value: string;
  href: string;
}) {
  return (
    <Link
      href={href}
      className="clay-card flex items-center gap-4 bg-white p-4 transition hover:-translate-y-1"
    >
      <span className="grid size-11 place-items-center rounded-full border-2 border-black bg-[var(--mint)]">
        {icon}
      </span>
      <span>
        <span className="block text-xs font-black uppercase text-black/55">
          {label}
        </span>
        <strong>{value}</strong>
      </span>
    </Link>
  );
}

