import { NextResponse } from "next/server";
import { requireAdminOrJson } from "@/lib/api";
import { getLeadsForAdmin } from "@/lib/content";

export async function GET() {
  const auth = await requireAdminOrJson();
  if (auth.response) return auth.response;

  const leads = await getLeadsForAdmin();
  return NextResponse.json({ leads });
}
