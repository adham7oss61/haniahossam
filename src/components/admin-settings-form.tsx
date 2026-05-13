"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Save } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { settingsSchema } from "@/lib/validation";
import { ImageUploadField } from "@/components/admin-image-upload";

type SettingsValues = z.output<typeof settingsSchema>;
type SettingsFormValues = z.input<typeof settingsSchema>;

export function AdminSettingsForm({ settings }: { settings: SettingsValues }) {
  const [message, setMessage] = useState("");
  const {
    register,
    handleSubmit,
    watch,
    setValue,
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

  const textFields: Array<{ key: keyof SettingsValues; label: string; multiline?: boolean }> = [
    { key: "siteTitle", label: "Site title" },
    { key: "seoDescription", label: "SEO description", multiline: true },
    { key: "heroHeadline", label: "Hero headline" },
    { key: "heroSubheadline", label: "Hero sub-headline", multiline: true },
    { key: "contactEmail", label: "Contact email" },
    { key: "phone", label: "Phone" },
    { key: "whatsappUrl", label: "WhatsApp URL" },
    { key: "instagramUrl", label: "Instagram URL" },
    { key: "linkedinUrl", label: "LinkedIn URL" },
    { key: "location", label: "Location" },
  ];

  const imageFields: Array<{ key: keyof SettingsValues; label: string }> = [
    { key: "profileImageUrl", label: "Profile image" },
    { key: "heroImageUrl", label: "Hero image" },
    { key: "ogImageUrl", label: "OG / social share image" },
  ];

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="clay-card grid gap-6 bg-white p-5">
      <h1 className="font-display text-4xl font-black">Site Settings</h1>

      <div className="grid gap-4 md:grid-cols-2">
        {textFields.map(({ key, label, multiline }) => (
          <label
            key={key}
            className={multiline ? "grid gap-2 md:col-span-2" : "grid gap-2"}
          >
            <span className="text-sm font-black">{label}</span>
            {multiline ? (
              <textarea {...register(key)} className="form-field min-h-28" />
            ) : (
              <input {...register(key)} className="form-field" />
            )}
            {errors[key]?.message ? (
              <span className="text-xs text-red-700">{String(errors[key]?.message)}</span>
            ) : null}
          </label>
        ))}
      </div>

      <div className="border-t-2 border-black pt-4">
        <p className="mb-4 text-sm font-black uppercase">Images</p>
        <div className="grid gap-5 md:grid-cols-3">
          {imageFields.map(({ key, label }) => (
            <ImageUploadField
              key={key}
              label={label}
              value={String(watch(key) || "")}
              onChange={(url) => setValue(key, url)}
            />
          ))}
        </div>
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
