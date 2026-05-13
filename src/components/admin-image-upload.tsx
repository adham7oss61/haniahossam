"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ImagePlus, Loader2, X } from "lucide-react";

export function ImageUploadField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (url: string) => void;
}) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  async function handleFile(file: File) {
    setUploading(true);
    setError("");
    const form = new FormData();
    form.append("file", file);
    try {
      const res = await fetch("/api/admin/upload", { method: "POST", body: form });
      const body = await res.json();
      if (!res.ok) throw new Error(body.error || "Upload failed.");
      onChange(body.url);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed.");
    } finally {
      setUploading(false);
    }
  }

  return (
    <div className="grid gap-2">
      <span className="text-sm font-black">{label}</span>

      {/* preview */}
      {value ? (
        <div className="relative h-40 overflow-hidden rounded-2xl border-2 border-black bg-[var(--cream)]">
          <Image
            src={value}
            alt={label}
            fill
            sizes="24rem"
            className="object-contain"
            unoptimized={value.startsWith("/uploads/")}
          />
          <button
            type="button"
            onClick={() => onChange("")}
            className="absolute right-2 top-2 grid size-7 place-items-center rounded-full border-2 border-black bg-white shadow-[0_3px_0_#161616]"
            aria-label="Remove image"
          >
            <X size={14} />
          </button>
        </div>
      ) : (
        <div className="flex h-40 flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-black bg-[var(--cream)]">
          <ImagePlus size={28} className="opacity-40" />
          <span className="text-xs font-black uppercase opacity-40">No image</span>
        </div>
      )}

      {/* upload button */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          disabled={uploading}
          onClick={() => inputRef.current?.click()}
          className="inline-flex items-center gap-2 rounded-full border-2 border-black bg-[var(--mint)] px-4 py-2 text-xs font-black shadow-[0_4px_0_#161616] transition hover:-translate-y-0.5 disabled:opacity-60"
        >
          {uploading ? <Loader2 size={14} className="animate-spin" /> : <ImagePlus size={14} />}
          {uploading ? "Uploading…" : "Upload image"}
        </button>

        {/* manual path fallback */}
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="/images/1.png"
          className="form-field flex-1 text-xs"
        />
      </div>

      {error ? (
        <p className="text-xs font-black text-red-700">{error}</p>
      ) : null}

      {/* hidden file input */}
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="sr-only"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) handleFile(file);
          e.target.value = "";
        }}
      />
    </div>
  );
}
