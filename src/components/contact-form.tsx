"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Send } from "lucide-react";
import type { ReactNode } from "react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { projectTypes } from "@/lib/fallback-data";
import { contactSchema } from "@/lib/validation";

type ContactValues = z.input<typeof contactSchema>;

export function ContactForm() {
  const [serverMessage, setServerMessage] = useState("");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      company: "",
      projectType: "Social media content creation",
      budgetRange: "",
      timeline: "",
      message: "",
      website: "",
    },
  });

  async function onSubmit(values: ContactValues) {
    setServerMessage("");
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });
    const body = await response.json();

    if (!response.ok) {
      setServerMessage(body.error || "Something went wrong.");
      return;
    }

    reset();
    setServerMessage("Thank you — your inquiry has been sent to Hania.");
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="clay-card grid gap-4 bg-white p-5 md:p-7"
    >
      <div className="grid gap-4 md:grid-cols-2">
        <Field label="Name" error={errors.name?.message}>
          <input {...register("name")} className="form-field" autoComplete="name" />
        </Field>
        <Field label="Email" error={errors.email?.message}>
          <input
            {...register("email")}
            className="form-field"
            type="email"
            autoComplete="email"
          />
        </Field>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Field label="Brand / Company" error={errors.company?.message}>
          <input {...register("company")} className="form-field" />
        </Field>
        <Field label="Project Type" error={errors.projectType?.message}>
          <select {...register("projectType")} className="form-field">
            {projectTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Field label="Budget Range optional" error={errors.budgetRange?.message}>
          <input {...register("budgetRange")} className="form-field" />
        </Field>
        <Field label="Timeline optional" error={errors.timeline?.message}>
          <input {...register("timeline")} className="form-field" />
        </Field>
      </div>

      <Field label="Message" error={errors.message?.message}>
        <textarea {...register("message")} className="form-field min-h-36" />
      </Field>

      <label className="hidden" aria-hidden="true">
        Website
        <input {...register("website")} tabIndex={-1} autoComplete="off" />
      </label>

      {serverMessage ? (
        <p
          className="rounded-2xl border-2 border-black bg-[var(--mint)] px-4 py-3 text-sm font-black"
          role="status"
        >
          {serverMessage}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={isSubmitting}
        className="squishy-button justify-center bg-[var(--orange)]"
      >
        {isSubmitting ? <Loader2 className="animate-spin" size={18} /> : <Send size={18} />}
        Send inquiry
      </button>
    </form>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <label className="grid gap-2 text-sm font-black">
      <span>{label}</span>
      {children}
      {error ? <span className="text-xs text-red-700">{error}</span> : null}
    </label>
  );
}
