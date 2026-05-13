import { NextResponse } from "next/server";
import { ZodError } from "zod";
import { getAdminSession } from "@/lib/auth";
import { getPrisma } from "@/lib/db";

export function jsonError(error: string, status = 400) {
  return NextResponse.json({ error }, { status });
}

export function validationError(error: unknown) {
  if (error instanceof ZodError) {
    return jsonError(error.issues[0]?.message || "Invalid payload.", 422);
  }
  return jsonError("Invalid payload.", 422);
}

export async function requireAdminOrJson() {
  const session = await getAdminSession();
  if (!session) return { session: null, response: jsonError("Unauthorized.", 401) };
  return { session, response: null };
}

export function requirePrismaOrJson() {
  const prisma = getPrisma();
  if (!prisma) {
    return {
      prisma: null,
      response: jsonError("DATABASE_URL is not configured.", 503),
    };
  }
  return { prisma, response: null };
}

export function serializeDates<T extends Record<string, unknown>>(item: T) {
  return {
    ...item,
    createdAt:
      item.createdAt instanceof Date
        ? item.createdAt.toISOString()
        : item.createdAt,
    updatedAt:
      item.updatedAt instanceof Date
        ? item.updatedAt.toISOString()
        : item.updatedAt,
  };
}
