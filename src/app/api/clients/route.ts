import { NextResponse } from "next/server";
import { getPublicClients } from "@/lib/content";

export async function GET() {
  const clients = await getPublicClients();
  return NextResponse.json({ clients });
}
