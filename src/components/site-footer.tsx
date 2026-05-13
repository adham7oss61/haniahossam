import Link from "next/link";
import { Mail, Phone, Send } from "lucide-react";
import { CONTACT } from "@/lib/fallback-data";

export function SiteFooter() {
  return (
    <footer className="border-t-[3px] border-black bg-[var(--black)] px-5 py-12 text-white">
      <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-[1.2fr_.8fr_.8fr]">
        <div>
          <p className="font-display text-4xl font-black">Hania Hossam</p>
          <p className="mt-3 max-w-xl text-white/75">
            Content strategist and creative content creator focused on visual
            storytelling, social media strategy, campaign ideation, reels,
            moodboards, presentation design, and brand storytelling.
          </p>
        </div>

        <div className="space-y-3 text-sm">
          <p className="font-black uppercase text-[var(--yellow)]">Contact</p>
          <a className="footer-link" href={`mailto:${CONTACT.email}`}>
            <Mail size={16} /> {CONTACT.email}
          </a>
          <a className="footer-link" href={`tel:${CONTACT.phone}`}>
            <Phone size={16} /> {CONTACT.phone}
          </a>
          <a className="footer-link" href={CONTACT.whatsapp}>
            <Send size={16} /> WhatsApp
          </a>
        </div>

        <div className="space-y-3 text-sm">
          <p className="font-black uppercase text-[var(--yellow)]">Quick links</p>
          <Link href="/" className="footer-link">
            Home
          </Link>
          <Link href="/work" className="footer-link">
            Work
          </Link>
          <Link href="/services" className="footer-link">
            Services
          </Link>
          <Link href="/reels" className="footer-link">
            Reels
          </Link>
          <Link href="/moodboards" className="footer-link">
            Moodboards
          </Link>
          <Link href="/about" className="footer-link">
            About
          </Link>
          <a href={CONTACT.instagram} className="footer-link">
            Instagram {CONTACT.instagramHandle}
          </a>
          <a href={CONTACT.linkedin} className="footer-link">
            LinkedIn
          </a>
        </div>
      </div>
      <div className="mx-auto mt-10 max-w-7xl border-t border-white/20 pt-5 text-sm text-white/60">
        © {new Date().getFullYear()} Hania Hossam. Built for a colorful creative
        universe.
      </div>
    </footer>
  );
}
