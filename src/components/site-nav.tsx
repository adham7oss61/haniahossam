"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { CONTACT } from "@/lib/fallback-data";
import { cn } from "@/lib/utils";

const links = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/work" },
  { label: "Services", href: "/services" },
  { label: "Reels", href: "/reels" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/about#contact" },
];

export function SiteNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 py-3 sm:px-6">
      <nav
        aria-label="Primary"
        className="mx-auto flex max-w-7xl items-center justify-between rounded-[1.6rem] border-3 border-black bg-white/90 px-4 py-3 shadow-[0_8px_0_#161616] backdrop-blur md:px-6"
      >
        <Link
          href="/"
          className="font-display text-xl font-black text-black focus-ring"
          onClick={() => setOpen(false)}
        >
          Hania Hossam
        </Link>

        <div className="hidden items-center gap-2 md:flex">
          {links.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href.split("#")[0]);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-black uppercase tracking-wide transition focus-ring",
                  active
                    ? "bg-[var(--yellow)] text-black shadow-[inset_0_-3px_0_rgba(0,0,0,.16)]"
                    : "hover:bg-[var(--cream)]",
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        <div className="hidden md:block">
          <Link href="/about#contact" className="squishy-button bg-[var(--pink)]">
            Contact Hania
          </Link>
        </div>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
          className="grid size-11 place-items-center rounded-full border-2 border-black bg-[var(--mint)] shadow-[0_4px_0_#161616] focus-ring md:hidden"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {open ? (
        <div className="mx-auto mt-3 grid max-w-7xl gap-2 rounded-[1.6rem] border-3 border-black bg-[var(--cream)] p-3 shadow-[0_8px_0_#161616] md:hidden">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="rounded-2xl border-2 border-black bg-white px-4 py-3 font-black focus-ring"
            >
              {link.label}
            </Link>
          ))}
          <a
            href={CONTACT.whatsapp}
            onClick={() => setOpen(false)}
            className="rounded-2xl border-2 border-black bg-[var(--pink)] px-4 py-3 text-center font-black focus-ring"
          >
            Contact Hania
          </a>
        </div>
      ) : null}
    </header>
  );
}
