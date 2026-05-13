"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Save } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { settingsSchema } from "@/lib/validation";

type SettingsValues = z.output<typeof settingsSchema>;
type SettingsFormValues = z.input<typeof settingsSchema>;

export function AdminSettingsForm({ settings }: { settings: SettingsValues }) {
  const [message, setMessage] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SettingsFormValues>({
    resolver: zodResolver(settingsSchema),
    defaultValues: settings,
  });

  async function onSubmit(values: SettingsFormValues) {
    setMessage("");
    const response = await fetch("/api/admin/settings", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });
    const body = await response.json();
    setMessage(response.ok ? "Settings saved." : body.error || "Save failed.");
  }

  const fields: Array<keyof SettingsValues> = [
    "siteTitle",
    "seoDescription",
    "contactEmail",
    "phone",
    "whatsappUrl",
    "instagramUrl",
    "linkedinUrl",
    "location",
    "heroHeadline",
    "heroSubheadline",
    "profileImageUrl",
    "heroImageUrl",
    "ogImageUrl",
  ];

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="clay-card grid gap-4 bg-white p-5">
      <h1 className="font-display text-4xl font-black">Site Settings</h1>
      <div className="grid gap-4 md:grid-cols-2">
        {fields.map((field) => (
          <label
            key={field}
            className={
              field === "seoDescription" || field === "heroSubheadline"
                ? "grid gap-2 md:col-span-2"
                : "grid gap-2"
            }
          >
            <span className="text-sm font-black">{field}</span>
            {field === "seoDescription" || field === "heroSubheadline" ? (
              <textarea {...register(field)} className="form-field min-h-28" />
            ) : (
              <input {...register(field)} className="form-field" />
            )}
            {errors[field]?.message ? (
              <span className="text-xs text-red-700">{String(errors[field]?.message)}</span>
            ) : null}
          </label>
        ))}
      </div>
      <div className="flex flex-wrap gap-3">
        <button
          type="submit"
          disabled={isSubmitting}
          className="squishy-button bg-[var(--yellow)]"
        >
          {isSubmitting ? <Loader2 className="animate-spin" size={18} /> : <Save size={18} />}
          Save settings
        </button>
        {message ? (
          <p className="rounded-2xl border-2 border-black bg-[var(--mint)] px-4 py-3 text-sm font-black">
            {message}
          </p>
        ) : null}
      </div>
    </form>
  );
}
