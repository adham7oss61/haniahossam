import { NextResponse } from "next/server";
import { updateDevLeadStatus } from "@/lib/dev-store";
import {
  requireAdminOrJson,
  requirePrismaOrJson,
  serializeDates,
  validationError,
} from "@/lib/api";
import { statusSchema } from "@/lib/validation";

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const auth = await requireAdminOrJson();
  if (auth.response) return auth.response;

  try {
    const { id } = await params;
    const payload = statusSchema.parse(await request.json());
    const db = requirePrismaOrJson();

    if (db.response) {
      const item = updateDevLeadStatus(id, payload.status);
      return item
        ? NextResponse.json({ item })
        : NextResponse.json({ error: "Lead not found." }, { status: 404 });
    }

    const item = await db.prisma.lead.update({
      where: { id },
      data: { status: payload.status },
    });
    return NextResponse.json({ item: serializeDates(item) });
  } catch (error) {
    return validationError(error);
  }
}
