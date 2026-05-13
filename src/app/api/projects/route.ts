import { NextResponse } from "next/server";
import { getPublicProjects } from "@/lib/content";

export async function GET() {
  const projects = await getPublicProjects();
  return NextResponse.json({ projects });
}
