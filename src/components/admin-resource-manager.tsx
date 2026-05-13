"use client";

import { Loader2, Plus, Save, Trash2 } from "lucide-react";
import { useMemo, useState } from "react";
import { ImageUploadField } from "@/components/admin-image-upload";
import { MediaUploadField } from "@/components/admin-media-upload";

type FieldType = "text" | "textarea" | "number" | "checkbox" | "list" | "image" | "media";

type FieldDef = {
  key: string;
  label: string;
  type?: FieldType;
};

type ResourceItem = Record<string, unknown> & {
  id?: string;
  title?: string;
  name?: string;
  slug?: string;
};

function asFormValue(value: unknown) {
  if (Array.isArray(value)) return value.join(", ");
  if (typeof value === "boolean") return value;
  return value == null ? "" : String(value);
}

export function AdminResourceManager({
  title,
  endpoint,
  fields,
  items,
  emptyItem,
}: {
  title: string;
  endpoint: string;
  fields: FieldDef[];
  items: ResourceItem[];
  emptyItem: ResourceItem;
}) {
  const [records, setRecords] = useState(items);
  const [selectedId, setSelectedId] = useState(items[0]?.id || "new");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);
  const selected = useMemo(
    () =>
      selectedId === "new"
        ? emptyItem
        : records.find((record) => record.id === selectedId) || emptyItem,
    [emptyItem, records, selectedId],
  );
  const [draft, setDraft] = useState<ResourceItem>(selected);

  function selectRecord(record: ResourceItem | "new") {
    if (record === "new") {
      setSelectedId("new");
      setDraft(emptyItem);
    } else {
      setSelectedId(record.id || "new");
      setDraft(record);
    }
    setStatus("");
  }

  function setValue(key: string, value: unknown) {
    setDraft((current) => ({ ...current, [key]: value }));
  }

  async function save() {
    setLoading(true);
    setStatus("");
    const isNew = selectedId === "new";
    const response = await fetch(isNew ? endpoint : `${endpoint}/${selectedId}`, {
      method: isNew ? "POST" : "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(draft),
    });
    const body = await response.json();
    setLoading(false);

    if (!response.ok) {
      setStatus(body.error || "Save failed.");
      return;
    }

    const saved = body.item;
    setRecords((current) =>
      isNew
        ? [saved, ...current]
        : current.map((record) => (record.id === saved.id ? saved : record)),
    );
    setSelectedId(saved.id);
    setDraft(saved);
    setStatus("Saved.");
  }

  async function remove() {
    if (selectedId === "new") return;
    setLoading(true);
    setStatus("");
    const response = await fetch(`${endpoint}/${selectedId}`, { method: "DELETE" });
    setLoading(false);

    if (!response.ok) {
      const body = await response.json();
      setStatus(body.error || "Delete failed.");
      return;
    }

    setRecords((current) => current.filter((record) => record.id !== selectedId));
    selectRecord("new");
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[20rem_1fr]">
      <div className="clay-card h-fit bg-white p-4">
        <div className="mb-4 flex items-center justify-between">
          <h1 className="font-display text-3xl font-black">{title}</h1>
          <button
            type="button"
            onClick={() => selectRecord("new")}
            className="grid size-10 place-items-center rounded-full border-2 border-black bg-[var(--mint)] shadow-[0_4px_0_#161616] focus-ring"
            aria-label={`Create ${title}`}
          >
            <Plus size={18} />
          </button>
        </div>
        <div className="grid max-h-[32rem] gap-2 overflow-y-auto pr-1">
          {records.map((record) => (
            <button
              key={record.id}
              type="button"
              onClick={() => selectRecord(record)}
              className="rounded-2xl border-2 border-black bg-[var(--cream)] px-3 py-3 text-left text-sm font-black transition hover:bg-[var(--yellow)] focus-ring"
            >
              {record.title || record.name}
            </button>
          ))}
        </div>
      </div>

      <div className="clay-card bg-white p-5">
        <div className="grid gap-4 md:grid-cols-2">
          {fields.map((field) => (
            <AdminField
              key={field.key}
              field={field}
              value={asFormValue(draft[field.key])}
              onChange={(value) => setValue(field.key, value)}
            />
          ))}
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={save}
            disabled={loading}
            className="squishy-button bg-[var(--yellow)]"
          >
            {loading ? <Loader2 className="animate-spin" size={18} /> : <Save size={18} />}
            Save
          </button>
          {selectedId !== "new" ? (
            <button
              type="button"
              onClick={remove}
              disabled={loading}
              className="squishy-button bg-[var(--pink)]"
            >
              <Trash2 size={18} /> Delete
            </button>
          ) : null}
          {status ? (
            <p className="rounded-2xl border-2 border-black bg-[var(--mint)] px-4 py-3 text-sm font-black">
              {status}
            </p>
          ) : null}
        </div>
      </div>
    </div>
  );
}

function AdminField({
  field,
  value,
  onChange,
}: {
  field: FieldDef;
  value: string | boolean;
  onChange: (value: string | number | boolean) => void;
}) {
  const type = field.type || "text";

  if (type === "image") {
    return (
      <div className="grid gap-2 md:col-span-2">
        <ImageUploadField
          label={field.label}
          value={String(value)}
          onChange={(url) => onChange(url)}
        />
      </div>
    );
  }

  if (type === "media") {
    return (
      <div className="grid gap-2 md:col-span-2">
        <MediaUploadField
          label={field.label}
          value={String(value)}
          onChange={(url) => onChange(url)}
          accept="both"
        />
      </div>
    );
  }

  if (type === "checkbox") {
    return (
      <label className="flex items-center gap-3 rounded-2xl border-2 border-black bg-[var(--cream)] p-4 text-sm font-black">
        <input
          type="checkbox"
          checked={Boolean(value)}
          onChange={(event) => onChange(event.target.checked)}
          className="size-5 accent-[var(--orange)]"
        />
        {field.label}
      </label>
    );
  }

  return (
    <label className={type === "textarea" || type === "list" ? "grid gap-2 md:col-span-2" : "grid gap-2"}>
      <span className="text-sm font-black">{field.label}</span>
      {type === "textarea" || type === "list" ? (
        <textarea
          value={String(value)}
          onChange={(event) => onChange(event.target.value)}
          className="form-field min-h-28"
        />
      ) : (
        <input
          type={type === "number" ? "number" : "text"}
          value={String(value)}
          onChange={(event) =>
            onChange(type === "number" ? Number(event.target.value) : event.target.value)
          }
          className="form-field"
        />
      )}
    </label>
  );
}
