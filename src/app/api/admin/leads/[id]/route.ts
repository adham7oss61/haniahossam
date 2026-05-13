import { NextResponse } from "next/server";
import { deleteDevLead, getDevLeads } from "@/lib/dev-store";
import {
  requireAdminOrJson,
  requirePrismaOrJson,
  serializeDates,
} from "@/lib/api";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const auth = await requireAdminOrJson();
  if (auth.response) return auth.response;
  const { id } = await params;
  const db = requirePrismaOrJson();

  if (db.response) {
    const lead = getDevLeads().find((item) => item.id === id);
    return lead
      ? NextResponse.json({ lead })
      : NextResponse.json({ error: "Lead not found." }, { status: 404 });
  }

  const lead = await db.prisma.lead.findUnique({ where: { id } });
  return lead
    ? NextResponse.json({ lead: serializeDates(lead) })
    : NextResponse.json({ error: "Lead not found." }, { status: 404 });
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const auth = await requireAdminOrJson();
  if (auth.response) return auth.response;
  const { id } = await params;
  const db = requirePrismaOrJson();

  if (db.response) {
    deleteDevLead(id);
    return NextResponse.json({ ok: true });
  }

  await db.prisma.lead.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}
