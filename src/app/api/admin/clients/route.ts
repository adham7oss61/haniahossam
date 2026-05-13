import { NextResponse } from "next/server";
import {
  requireAdminOrJson,
  requirePrismaOrJson,
  serializeDates,
  validationError,
} from "@/lib/api";
import { getAllClientsForAdmin } from "@/lib/content";
import { clientSchema } from "@/lib/validation";

export async function GET() {
  const auth = await requireAdminOrJson();
  if (auth.response) return auth.response;

  const clients = await getAllClientsForAdmin();
  return NextResponse.json({ clients });
}

export async function POST(request: Request) {
  const auth = await requireAdminOrJson();
  if (auth.response) return auth.response;
  const db = requirePrismaOrJson();
  if (db.response) return db.response;

  try {
    const payload = clientSchema.parse(await request.json());
    const item = await db.prisma.client.create({
      data: {
        ...payload,
        logoUrl: payload.logoUrl || null,
        websiteUrl: payload.websiteUrl || null,
      },
    });
    return NextResponse.json({ item: serializeDates(item) }, { status: 201 });
  } catch (error) {
    return validationError(error);
  }
}
