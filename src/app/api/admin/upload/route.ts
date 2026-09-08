import { mkdir, writeFile } from "fs/promises";
import { join } from "path";
import { NextResponse } from "next/server";
import { requireAdminOrJson } from "@/lib/api";
import { createClient } from "@supabase/supabase-js";
import { randomUUID } from "node:crypto";

export async function POST(request: Request) {
  const auth = await requireAdminOrJson();
  if (auth.response) return auth.response;

  const storageUrl = process.env.SUPABASE_URL;
  const storageKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (request.headers.get("content-type")?.includes("application/json")) {
    if (!storageUrl || !storageKey) {
      return process.env.NODE_ENV === "production"
        ? NextResponse.json({ error: "Storage is not configured." }, { status: 503 })
        : NextResponse.json({ local: true });
    }
    const metadata = await request.json().catch(() => null);
    const extensions: Record<string, string> = {
      "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp", "image/gif": "gif",
      "video/mp4": "mp4", "video/quicktime": "mov", "video/webm": "webm", "video/ogg": "ogg",
    };
    const ext = metadata && extensions[metadata.type];
    if (!ext || !Number.isFinite(metadata.size) || metadata.size <= 0 ||
        metadata.size > (metadata.type.startsWith("video/") ? 50 : 10) * 1024 * 1024) {
      return NextResponse.json({ error: "Use a supported image up to 10 MB or video up to 50 MB." }, { status: 400 });
    }
    const storage = createClient(storageUrl, storageKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    }).storage.from(process.env.SUPABASE_STORAGE_BUCKET || "portfolio");
    const path = `uploads/${randomUUID()}.${ext}`;
    const { data, error } = await storage.createSignedUploadUrl(path);
    if (error) return NextResponse.json({ error: "Could not prepare upload." }, { status: 502 });
    return NextResponse.json({ signedUrl: data.signedUrl, url: storage.getPublicUrl(path).data.publicUrl });
  }
  if (process.env.NODE_ENV === "production") {
    return NextResponse.json({ error: "Use direct storage upload." }, { status: 400 });
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json({ error: "Invalid form data." }, { status: 400 });
  }

  const file = formData.get("file") as File | null;
  if (!file || !file.size) {
    return NextResponse.json({ error: "No file received." }, { status: 400 });
  }

  const allowedImageTypes = ["image/jpeg", "image/png", "image/webp", "image/svg+xml", "image/gif"];
  const allowedVideoTypes = ["video/mp4", "video/quicktime", "video/webm", "video/ogg", "video/x-msvideo"];
  const isVideo = allowedVideoTypes.includes(file.type);
  const isImage = allowedImageTypes.includes(file.type);

  if (!isImage && !isVideo) {
    return NextResponse.json({ error: "Only image or video files are allowed." }, { status: 415 });
  }

  const maxBytes = isVideo ? 200 * 1024 * 1024 : 10 * 1024 * 1024; // 200 MB for video, 10 MB for images
  if (file.size > maxBytes) {
    return NextResponse.json(
      { error: `File too large (max ${isVideo ? "200 MB" : "10 MB"}).` },
      { status: 413 },
    );
  }

  const ext = file.name.split(".").pop()?.toLowerCase().replace(/[^a-z0-9]/g, "") || "jpg";
  const base = file.name
    .replace(/\.[^.]+$/, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .slice(0, 48);
  const filename = `${Date.now()}-${base}.${ext}`;

  const uploadsDir = join(process.cwd(), "public", "uploads");
  await mkdir(uploadsDir, { recursive: true });

  const bytes = await file.arrayBuffer();
  await writeFile(join(uploadsDir, filename), Buffer.from(bytes));

  return NextResponse.json({ url: `/uploads/${filename}` });
}
