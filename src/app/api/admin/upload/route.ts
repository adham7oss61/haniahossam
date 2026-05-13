import { mkdir, writeFile } from "fs/promises";
import { join } from "path";
import { NextResponse } from "next/server";
import { requireAdminOrJson } from "@/lib/api";

export async function POST(request: Request) {
  const auth = await requireAdminOrJson();
  if (auth.response) return auth.response;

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
