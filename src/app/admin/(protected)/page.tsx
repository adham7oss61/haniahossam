import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getDashboardStats } from "@/lib/content";

export default async function AdminDashboardPage() {
  const stats = await getDashboardStats();

  return (
    <div className="grid gap-6">
      <div className="clay-card bg-[var(--pink)] p-6">
        <h1 className="font-display text-5xl font-black">Admin Dashboard</h1>
        <p className="mt-2 font-bold">
          Content controls for Hania Hossam’s portfolio CMS.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        {[
          ["Total projects", stats.projects],
          ["Total clients", stats.clients],
          ["Total reels", stats.reels],
          ["New leads", stats.newLeads],
        ].map(([label, value]) => (
          <div key={label} className="clay-card bg-white p-5">
            <p className="text-sm font-black uppercase text-black/55">{label}</p>
            <p className="mt-2 font-display text-5xl font-black">{value}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="clay-card bg-white p-5">
          <h2 className="font-display text-3xl font-black">Recent leads</h2>
          <div className="mt-4 grid gap-3">
            {stats.recentLeads.length ? (
              stats.recentLeads.map((lead) => (
                <div
                  key={lead.id}
                  className="rounded-2xl border-2 border-black bg-[var(--cream)] p-3"
                >
                  <p className="font-black">{lead.name}</p>
                  <p className="text-sm font-semibold text-black/60">
                    {lead.email} · {lead.projectType}
                  </p>
                </div>
              ))
            ) : (
              <p className="rounded-2xl border-2 border-black bg-[var(--cream)] p-4 font-bold">
                No leads yet.
              </p>
            )}
          </div>
        </div>

        <div className="clay-card bg-[var(--yellow)] p-5">
          <h2 className="font-display text-3xl font-black">Quick links</h2>
          <div className="mt-4 grid gap-3">
            {[
              ["Manage projects", "/admin/projects"],
              ["Manage clients", "/admin/clients"],
              ["Manage reels", "/admin/reels"],
              ["Review leads", "/admin/leads"],
              ["Edit settings", "/admin/settings"],
            ].map(([label, href]) => (
              <Link
                key={href}
                href={href}
                className="flex items-center justify-between rounded-2xl border-2 border-black bg-white px-4 py-3 font-black shadow-[0_4px_0_#161616]"
              >
                {label} <ArrowRight size={18} />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
