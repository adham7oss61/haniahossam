"use client";

import { Search, Trash2 } from "lucide-react";
import { useMemo, useState } from "react";

type Lead = {
  id: string;
  name: string;
  email: string;
  company?: string | null;
  projectType: string;
  budgetRange?: string | null;
  timeline?: string | null;
  message: string;
  status: "NEW" | "CONTACTED" | "WON" | "LOST" | "ARCHIVED";
  createdAt?: string;
};

const statuses = ["NEW", "CONTACTED", "WON", "LOST", "ARCHIVED"] as const;

export function AdminLeadsManager({ leads }: { leads: Lead[] }) {
  const [records, setRecords] = useState(leads);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("ALL");

  const filtered = useMemo(
    () =>
      records.filter((lead) => {
        const matchesStatus = status === "ALL" || lead.status === status;
        const haystack = `${lead.name} ${lead.email} ${lead.company || ""} ${lead.projectType}`.toLowerCase();
        return matchesStatus && haystack.includes(query.toLowerCase());
      }),
    [query, records, status],
  );

  async function updateStatus(id: string, nextStatus: Lead["status"]) {
    const response = await fetch(`/api/admin/leads/${id}/status`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: nextStatus }),
    });
    if (!response.ok) return;
    const body = await response.json();
    setRecords((current) =>
      current.map((lead) => (lead.id === id ? body.item : lead)),
    );
  }

  async function remove(id: string) {
    const response = await fetch(`/api/admin/leads/${id}`, { method: "DELETE" });
    if (response.ok) {
      setRecords((current) => current.filter((lead) => lead.id !== id));
    }
  }

  return (
    <div className="grid gap-5">
      <div className="clay-card bg-white p-5">
        <h1 className="font-display text-4xl font-black">Leads</h1>
        <div className="mt-4 grid gap-3 md:grid-cols-[1fr_14rem]">
          <label className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2" size={18} />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              className="form-field pl-11"
              placeholder="Search leads"
            />
          </label>
          <select
            value={status}
            onChange={(event) => setStatus(event.target.value)}
            className="form-field"
          >
            <option value="ALL">All statuses</option>
            {statuses.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid gap-4">
        {filtered.map((lead) => (
          <article key={lead.id} className="clay-card bg-white p-5">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h2 className="text-2xl font-black">{lead.name}</h2>
                <p className="text-sm font-bold text-black/65">
                  {lead.email} {lead.company ? `• ${lead.company}` : ""}
                </p>
              </div>
              <select
                value={lead.status}
                onChange={(event) =>
                  updateStatus(lead.id, event.target.value as Lead["status"])
                }
                className="rounded-full border-2 border-black bg-[var(--yellow)] px-3 py-2 text-sm font-black"
              >
                {statuses.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>
            <div className="mt-4 grid gap-2 text-sm md:grid-cols-3">
              <p>
                <strong>Project:</strong> {lead.projectType}
              </p>
              <p>
                <strong>Budget:</strong> {lead.budgetRange || "Not provided"}
              </p>
              <p>
                <strong>Timeline:</strong> {lead.timeline || "Not provided"}
              </p>
            </div>
            <p className="mt-4 rounded-2xl border-2 border-black bg-[var(--cream)] p-4 text-sm">
              {lead.message}
            </p>
            <button
              type="button"
              onClick={() => remove(lead.id)}
              className="mt-4 inline-flex items-center gap-2 rounded-full border-2 border-black bg-[var(--pink)] px-4 py-2 text-sm font-black shadow-[0_4px_0_#161616]"
            >
              <Trash2 size={16} /> Delete
            </button>
          </article>
        ))}
        {filtered.length === 0 ? (
          <div className="clay-card bg-white p-8 text-center font-black">
            No leads match this view.
          </div>
        ) : null}
      </div>
    </div>
  );
}
