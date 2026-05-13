import { NextResponse } from "next/server";
import {
  requireAdminOrJson,
  requirePrismaOrJson,
  serializeDates,
  validationError,
} from "@/lib/api";
import { clientSchema } from "@/lib/validation";

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const auth = await requireAdminOrJson();
  if (auth.response) return auth.response;
  const db = requirePrismaOrJson();
  if (db.response) return db.response;

  try {
    const { id } = await params;
    const payload = clientSchema.parse(await request.json());
    const item = await db.prisma.client.update({
      where: { id },
      data: {
        ...payload,
        logoUrl: payload.logoUrl || null,
        websiteUrl: payload.websiteUrl || null,
      },
    });
    return NextResponse.json({ item: serializeDates(item) });
  } catch (error) {
    return validationError(error);
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const auth = await requireAdminOrJson();
  if (auth.response) return auth.response;
  const db = requirePrismaOrJson();
  if (db.response) return db.response;

  const { id } = await params;
  await db.prisma.client.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}
