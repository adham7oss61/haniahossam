export async function uploadMedia(file: File): Promise<string> {
  const response = await fetch("/api/admin/upload", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name: file.name, type: file.type, size: file.size }),
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.error || "Upload failed.");
  if (data.local) {
    const form = new FormData();
    form.append("file", file);
    const local = await fetch("/api/admin/upload", { method: "POST", body: form });
    const result = await local.json();
    if (!local.ok) throw new Error(result.error || "Upload failed.");
    return result.url;
  }
  const upload = await fetch(data.signedUrl, {
    method: "PUT",
    headers: { "Content-Type": file.type },
    body: file,
  });
  if (!upload.ok) throw new Error("Storage upload failed. Please try again.");
  return data.url;
}
