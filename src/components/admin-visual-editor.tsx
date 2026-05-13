"use client";

import { useState } from "react";
import { Eye, EyeOff, Loader2, Save } from "lucide-react";
import { ImageUploadField } from "@/components/admin-image-upload";

type AnySettings = Record<string, unknown>;

const TABS = [
  { id: "layout", label: "Layout" },
  { id: "hero", label: "Hero" },
  { id: "about", label: "About" },
  { id: "cards", label: "Cards & Stats" },
  { id: "lists", label: "Lists" },
  { id: "contact", label: "Contact" },
] as const;

type TabId = (typeof TABS)[number]["id"];

const DEFAULT_SECTIONS = [
  { id: "hero", label: "Hero", visible: true, sortOrder: 1 },
  { id: "marquee", label: "Marquee strip", visible: true, sortOrder: 2 },
  { id: "creatorStats", label: "Creator Stats", visible: true, sortOrder: 3 },
  { id: "bestKnownFor", label: "Best Known For", visible: true, sortOrder: 4 },
  { id: "howIShowUp", label: "How I Show Up", visible: true, sortOrder: 5 },
  { id: "clients", label: "Clients I've Worked With", visible: true, sortOrder: 6 },
  { id: "goodStuff", label: "The Good Stuff", visible: true, sortOrder: 7 },
  { id: "contentCreation", label: "Content Creation", visible: true, sortOrder: 8 },
  { id: "strategies", label: "Strategies in Action", visible: true, sortOrder: 9 },
  { id: "reels", label: "Reels Creation", visible: true, sortOrder: 10 },
  { id: "sideQuests", label: "Side Quests", visible: true, sortOrder: 11 },
  { id: "moodboards", label: "Moodboards", visible: true, sortOrder: 12 },
  { id: "strengths", label: "My Strength Points", visible: true, sortOrder: 13 },
  { id: "cta", label: "Final CTA", visible: true, sortOrder: 14 },
];

function toLines(arr: unknown): string {
  if (Array.isArray(arr)) return arr.join("\n");
  if (typeof arr === "string") return arr;
  return "";
}

function fromLines(text: string): string[] {
  return text.split("\n").map((s) => s.trim()).filter(Boolean);
}

function toPairsText(arr: unknown): string {
  if (!Array.isArray(arr)) return "";
  return arr.map((pair) => (Array.isArray(pair) ? pair.join(" | ") : "")).join("\n");
}

function fromPairsText(text: string): string[][] {
  return text.split("\n").map((line) => {
    const parts = line.split("|").map((s) => s.trim());
    return [parts[0] || "", parts[1] || ""];
  }).filter(([a]) => a.trim());
}

export function AdminVisualEditor({ initialSettings }: { initialSettings: AnySettings }) {
  const [activeTab, setActiveTab] = useState<TabId>("layout");
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState("");

  // Layout state
  const [sections, setSections] = useState<Array<{ id: string; label: string; visible: boolean; sortOrder: number }>>(
    Array.isArray(initialSettings.sections) && (initialSettings.sections as unknown[]).length > 0
      ? (initialSettings.sections as Array<{ id: string; label: string; visible: boolean; sortOrder: number }>)
      : DEFAULT_SECTIONS,
  );

  // Hero state
  const [heroHeadline, setHeroHeadline] = useState(String(initialSettings.heroHeadline || "Hania Hossam's Creative Universe"));
  const [heroSubheadline, setHeroSubheadline] = useState(String(initialSettings.heroSubheadline || ""));
  const [heroImageUrl, setHeroImageUrl] = useState(String(initialSettings.heroImageUrl || ""));
  const [heroBadgesText, setHeroBadgesText] = useState(toLines(initialSettings.heroBadges || ["Content Creation","Reels","Campaigns","Strategy","Moodboards","AI Visuals","Layouts","Coverage"]));

  // About state
  const [aboutBio, setAboutBio] = useState(String(initialSettings.aboutBio || ""));
  const [profileImageUrl, setProfileImageUrl] = useState(String(initialSettings.profileImageUrl || ""));
  const [managerQuote, setManagerQuote] = useState(String(initialSettings.managerQuote || ""));

  // Cards state
  const defaultStats = [["Name","Hania Hossam"],["Role","Mid-Level Content Creator"],["Content Creation","15+ Accounts"],["Active Hours","12:00 PM"],["Time in Field","3 Years"],["Target Rank","Senior Content Creator"]];
  const defaultCards = [["What I Do","Content creator at heart."],["Known For","Clean visuals. Thoughtful styling. An eye for details that quietly stand out."],["How I Work","Generates ideas easily, executes with focus, thrives in collaboration, learns fast, and asks questions."],["Growth Signals","Bigger ownership. Faster learning curve. Stronger creative direction."],["Personality Patch","All in, always."]];
  const [creatorStatsText, setCreatorStatsText] = useState(toPairsText(initialSettings.creatorStats || defaultStats));
  const [howIShowUpText, setHowIShowUpText] = useState(toPairsText(initialSettings.howIShowUpCards || defaultCards));

  // Lists state
  const [servicesText, setServicesText] = useState(toLines(initialSettings.editableServices || []));
  const [skillsText, setSkillsText] = useState(toLines(initialSettings.editableSkills || []));
  const [strengthsText, setStrengthsText] = useState(toLines(initialSettings.editableStrengths || []));
  const [coursesText, setCoursesText] = useState(toLines(initialSettings.editableCourses || []));

  // Contact state
  const [contactEmail, setContactEmail] = useState(String(initialSettings.contactEmail || ""));
  const [phone, setPhone] = useState(String(initialSettings.phone || ""));
  const [whatsappUrl, setWhatsappUrl] = useState(String(initialSettings.whatsappUrl || ""));
  const [instagramUrl, setInstagramUrl] = useState(String(initialSettings.instagramUrl || ""));
  const [linkedinUrl, setLinkedinUrl] = useState(String(initialSettings.linkedinUrl || ""));
  const [location, setLocation] = useState(String(initialSettings.location || ""));
  const [siteTitle, setSiteTitle] = useState(String(initialSettings.siteTitle || ""));
  const [seoDescription, setSeoDescription] = useState(String(initialSettings.seoDescription || ""));
  const [ogImageUrl, setOgImageUrl] = useState(String(initialSettings.ogImageUrl || ""));

  async function save() {
    setSaving(true);
    setStatus("");
    const payload = {
      siteTitle,
      seoDescription,
      contactEmail,
      phone,
      whatsappUrl,
      instagramUrl,
      linkedinUrl,
      location,
      heroHeadline,
      heroSubheadline,
      profileImageUrl,
      heroImageUrl,
      ogImageUrl,
      sections,
      heroBadges: fromLines(heroBadgesText),
      aboutBio,
      managerQuote,
      creatorStats: fromPairsText(creatorStatsText),
      howIShowUpCards: fromPairsText(howIShowUpText),
      editableServices: fromLines(servicesText),
      editableSkills: fromLines(skillsText),
      editableStrengths: fromLines(strengthsText),
      editableCourses: fromLines(coursesText),
    };
    try {
      const res = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const body = await res.json();
      setStatus(res.ok ? "Saved — changes are live." : body.error || "Save failed.");
    } catch {
      setStatus("Save failed.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="grid gap-6">
      {/* header */}
      <div className="clay-card flex flex-wrap items-center justify-between gap-4 bg-white p-5">
        <div>
          <h1 className="font-display text-3xl font-black">Visual Editor</h1>
          <p className="mt-1 text-sm font-black text-black/50">Edit every piece of content on the site — no developer needed.</p>
        </div>
        <div className="flex items-center gap-3">
          {status ? (
            <p className={`rounded-2xl border-2 border-black px-4 py-2 text-sm font-black ${status.includes("live") ? "bg-[var(--mint)]" : "bg-[var(--pink)]"}`}>
              {status}
            </p>
          ) : null}
          <button
            type="button"
            onClick={save}
            disabled={saving}
            className="squishy-button bg-[var(--yellow)]"
          >
            {saving ? <Loader2 size={18} className="animate-spin" /> : <Save size={18} />}
            Save all changes
          </button>
        </div>
      </div>

      {/* tabs */}
      <div className="flex flex-wrap gap-2">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`rounded-full border-2 border-black px-5 py-2 text-sm font-black shadow-[0_4px_0_#161616] transition hover:-translate-y-0.5 ${activeTab === tab.id ? "bg-[var(--yellow)]" : "bg-white hover:bg-[var(--cream)]"}`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* tab content */}
      <div className="clay-card bg-white p-6">
        {/* LAYOUT TAB */}
        {activeTab === "layout" && (
          <div>
            <h2 className="mb-2 font-display text-2xl font-black">Section Visibility & Order</h2>
            <p className="mb-5 text-sm font-black text-black/50">Toggle sections on/off. Change the sort number to reorder them. Save when done.</p>
            <div className="grid gap-3 sm:grid-cols-2">
              {[...sections].sort((a, b) => a.sortOrder - b.sortOrder).map((section) => (
                <div key={section.id} className={`flex items-center gap-3 rounded-2xl border-2 border-black p-4 ${section.visible ? "bg-[var(--cream)]" : "bg-black/5"}`}>
                  <button
                    type="button"
                    onClick={() => setSections((prev) => prev.map((s) => s.id === section.id ? { ...s, visible: !s.visible } : s))}
                    className={`shrink-0 grid size-9 place-items-center rounded-full border-2 border-black ${section.visible ? "bg-[var(--mint)]" : "bg-white"}`}
                    aria-label={section.visible ? "Hide" : "Show"}
                  >
                    {section.visible ? <Eye size={16} /> : <EyeOff size={16} className="opacity-40" />}
                  </button>
                  <span className={`flex-1 font-black text-sm ${section.visible ? "" : "opacity-40"}`}>{section.label}</span>
                  <input
                    type="number"
                    value={section.sortOrder}
                    onChange={(e) => setSections((prev) => prev.map((s) => s.id === section.id ? { ...s, sortOrder: Number(e.target.value) } : s))}
                    className="w-16 rounded-xl border-2 border-black bg-white px-2 py-1 text-center text-sm font-black"
                    aria-label="Sort order"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* HERO TAB */}
        {activeTab === "hero" && (
          <div className="grid gap-5">
            <h2 className="font-display text-2xl font-black">Hero Section</h2>
            <label className="grid gap-2">
              <span className="text-sm font-black">Main headline</span>
              <input type="text" value={heroHeadline} onChange={(e) => setHeroHeadline(e.target.value)} className="form-field" />
            </label>
            <label className="grid gap-2">
              <span className="text-sm font-black">Sub-headline</span>
              <textarea value={heroSubheadline} onChange={(e) => setHeroSubheadline(e.target.value)} className="form-field min-h-24" />
            </label>
            <label className="grid gap-2">
              <span className="text-sm font-black">Badge cloud (one badge per line)</span>
              <textarea value={heroBadgesText} onChange={(e) => setHeroBadgesText(e.target.value)} className="form-field min-h-40 font-mono text-sm" placeholder={"Content Creation\nReels\nCampaigns"} />
            </label>
            <ImageUploadField label="Hero image" value={heroImageUrl} onChange={setHeroImageUrl} />
            <ImageUploadField label="OG / social share image" value={ogImageUrl} onChange={setOgImageUrl} />
          </div>
        )}

        {/* ABOUT TAB */}
        {activeTab === "about" && (
          <div className="grid gap-5">
            <h2 className="font-display text-2xl font-black">About Page</h2>
            <label className="grid gap-2">
              <span className="text-sm font-black">Bio text (separate paragraphs with a blank line)</span>
              <textarea value={aboutBio} onChange={(e) => setAboutBio(e.target.value)} className="form-field min-h-48" />
            </label>
            <label className="grid gap-2">
              <span className="text-sm font-black">Manager quote (Best Known For section)</span>
              <textarea value={managerQuote} onChange={(e) => setManagerQuote(e.target.value)} className="form-field min-h-32" />
            </label>
            <ImageUploadField label="Profile image" value={profileImageUrl} onChange={setProfileImageUrl} />
          </div>
        )}

        {/* CARDS & STATS TAB */}
        {activeTab === "cards" && (
          <div className="grid gap-6">
            <h2 className="font-display text-2xl font-black">Cards & Stats</h2>
            <div>
              <p className="mb-2 font-display text-lg font-black">Creator Stats</p>
              <p className="mb-3 text-xs font-black text-black/50">Format: Label | Value — one per line (6 rows shown)</p>
              <textarea
                value={creatorStatsText}
                onChange={(e) => setCreatorStatsText(e.target.value)}
                className="form-field min-h-40 font-mono text-sm"
                placeholder={"Name | Hania Hossam\nRole | Mid-Level Content Creator"}
              />
            </div>
            <div>
              <p className="mb-2 font-display text-lg font-black">How I Show Up cards</p>
              <p className="mb-3 text-xs font-black text-black/50">Format: Title | Description — one per line (5 cards shown)</p>
              <textarea
                value={howIShowUpText}
                onChange={(e) => setHowIShowUpText(e.target.value)}
                className="form-field min-h-40 font-mono text-sm"
                placeholder={"What I Do | Content creator at heart.\nKnown For | Clean visuals and a sharp eye."}
              />
            </div>
          </div>
        )}

        {/* LISTS TAB */}
        {activeTab === "lists" && (
          <div className="grid gap-6 md:grid-cols-2">
            <h2 className="font-display text-2xl font-black md:col-span-2">Content Lists</h2>
            {[
              { label: "Services (one per line)", value: servicesText, set: setServicesText },
              { label: "Skills (one per line)", value: skillsText, set: setSkillsText },
              { label: "Strength Points (one per line)", value: strengthsText, set: setStrengthsText },
              { label: "Courses (one per line)", value: coursesText, set: setCoursesText },
            ].map(({ label, value, set }) => (
              <label key={label} className="grid gap-2">
                <span className="text-sm font-black">{label}</span>
                <textarea
                  value={value}
                  onChange={(e) => set(e.target.value)}
                  className="form-field min-h-48 font-mono text-sm"
                />
              </label>
            ))}
          </div>
        )}

        {/* CONTACT TAB */}
        {activeTab === "contact" && (
          <div className="grid gap-5 md:grid-cols-2">
            <h2 className="font-display text-2xl font-black md:col-span-2">Contact & Site Info</h2>
            {[
              { label: "Site title (browser tab)", value: siteTitle, set: setSiteTitle },
              { label: "Contact email", value: contactEmail, set: setContactEmail },
              { label: "Phone number", value: phone, set: setPhone },
              { label: "WhatsApp URL", value: whatsappUrl, set: setWhatsappUrl },
              { label: "Instagram URL", value: instagramUrl, set: setInstagramUrl },
              { label: "LinkedIn URL", value: linkedinUrl, set: setLinkedinUrl },
              { label: "Location", value: location, set: setLocation },
            ].map(({ label, value, set }) => (
              <label key={label} className="grid gap-2">
                <span className="text-sm font-black">{label}</span>
                <input type="text" value={value} onChange={(e) => set(e.target.value)} className="form-field" />
              </label>
            ))}
            <label className="grid gap-2 md:col-span-2">
              <span className="text-sm font-black">SEO description</span>
              <textarea value={seoDescription} onChange={(e) => setSeoDescription(e.target.value)} className="form-field min-h-24" />
            </label>
          </div>
        )}
      </div>
    </div>
  );
}
