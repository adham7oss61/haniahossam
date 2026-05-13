import { NextResponse } from "next/server";
import {
  requireAdminOrJson,
  requirePrismaOrJson,
  validationError,
} from "@/lib/api";
import { getSettings } from "@/lib/content";
import { settingsSchema } from "@/lib/validation";

export async function GET() {
  const auth = await requireAdminOrJson();
  if (auth.response) return auth.response;

  const settings = await getSettings();
  return NextResponse.json({ settings });
}

export async function PUT(request: Request) {
  const auth = await requireAdminOrJson();
  if (auth.response) return auth.response;
  const db = requirePrismaOrJson();
  if (db.response) return db.response;

  try {
    const payload = settingsSchema.parse(await request.json());
    await Promise.all(
      Object.entries(payload).map(([key, value]) => {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const jsonValue = value as any;
        return db.prisma.siteSetting.upsert({
          where: { key },
          update: { value: jsonValue },
          create: { key, value: jsonValue },
        });
      }),
    );

    return NextResponse.json({ settings: payload });
  } catch (error) {
    return validationError(error);
  }
}
