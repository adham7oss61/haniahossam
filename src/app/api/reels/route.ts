import { NextResponse } from "next/server";
import { getPublicReels } from "@/lib/content";

export async function GET() {
  const reels = await getPublicReels();
  return NextResponse.json({ reels });
}
