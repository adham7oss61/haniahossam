"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import { cn } from "@/lib/utils";

const adminLinks = [
  { label: "Overview", href: "/admin" },
  { label: "Visual Editor", href: "/admin/visual-editor" },
  { label: "Projects", href: "/admin/projects" },
  { label: "Clients", href: "/admin/clients" },
  { label: "Reels", href: "/admin/reels" },
  { label: "Leads", href: "/admin/leads" },
  { label: "Settings", href: "/admin/settings" },
];

export function AdminNav() {
  const pathname = usePathname();
  const router = useRouter();

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <aside className="clay-card sticky top-4 h-fit bg-white p-4">
      <Link href="/admin" className="font-display text-2xl font-black">
        Hania CMS
      </Link>
      <div className="mt-5 grid gap-2">
        {adminLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={cn(
              "rounded-2xl border-2 border-black px-4 py-3 text-sm font-black transition focus-ring",
              pathname === link.href
                ? "bg-[var(--yellow)] shadow-[inset_0_-3px_0_rgba(0,0,0,.15)]"
                : "bg-[var(--cream)] hover:bg-[var(--mint)]",
            )}
          >
            {link.label}
          </Link>
        ))}
      </div>
      <button
        type="button"
        onClick={logout}
        className="mt-5 flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-black bg-[var(--pink)] px-4 py-3 text-sm font-black shadow-[0_5px_0_#161616] focus-ring"
      >
        <LogOut size={16} /> Logout
      </button>
    </aside>
  );
}
