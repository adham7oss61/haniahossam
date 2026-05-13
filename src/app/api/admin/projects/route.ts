import { NextResponse } from "next/server";
import { getAllProjectsForAdmin } from "@/lib/content";
import {
  requireAdminOrJson,
  requirePrismaOrJson,
  serializeDates,
  validationError,
} from "@/lib/api";
import { projectSchema } from "@/lib/validation";

export async function GET() {
  const auth = await requireAdminOrJson();
  if (auth.response) return auth.response;

  const projects = await getAllProjectsForAdmin();
  return NextResponse.json({ projects });
}

export async function POST(request: Request) {
  const auth = await requireAdminOrJson();
  if (auth.response) return auth.response;
  const db = requirePrismaOrJson();
  if (db.response) return db.response;

  try {
    const payload = projectSchema.parse(await request.json());
    const item = await db.prisma.project.create({
      data: {
        ...payload,
        imageUrl: payload.imageUrl || null,
        altText: payload.altText || null,
        longDescription: payload.longDescription || null,
      },
    });
    return NextResponse.json({ item: serializeDates(item) }, { status: 201 });
  } catch (error) {
    return validationError(error);
  }
}
