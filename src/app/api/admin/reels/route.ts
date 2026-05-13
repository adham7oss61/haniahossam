import { NextResponse } from "next/server";
import {
  requireAdminOrJson,
  requirePrismaOrJson,
  serializeDates,
  validationError,
} from "@/lib/api";
import { getAllReelsForAdmin } from "@/lib/content";
import { reelSchema } from "@/lib/validation";

export async function GET() {
  const auth = await requireAdminOrJson();
  if (auth.response) return auth.response;

  const reels = await getAllReelsForAdmin();
  return NextResponse.json({ reels });
}

export async function POST(request: Request) {
  const auth = await requireAdminOrJson();
  if (auth.response) return auth.response;
  const db = requirePrismaOrJson();
  if (db.response) return db.response;

  try {
    const payload = reelSchema.parse(await request.json());
    const item = await db.prisma.reel.create({
      data: {
        ...payload,
        thumbnailUrl: payload.thumbnailUrl || null,
        videoUrl: payload.videoUrl || null,
      },
    });
    return NextResponse.json({ item: serializeDates(item) }, { status: 201 });
  } catch (error) {
    return validationError(error);
  }
}
