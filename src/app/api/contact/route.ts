import { NextResponse } from "next/server";
import { addDevLead } from "@/lib/dev-store";
import { getPrisma } from "@/lib/db";
import { contactSchema } from "@/lib/validation";
import { validationError } from "@/lib/api";

export async function POST(request: Request) {
  let payload;
  try {
    payload = contactSchema.parse(await request.json());
  } catch (error) {
    return validationError(error);
  }

  if (payload.website) {
    return NextResponse.json({
      ok: true,
      message: "Thank you — your inquiry has been sent to Hania.",
    });
  }

  const prisma = getPrisma();
  if (!prisma) {
    if (process.env.NODE_ENV === "production") {
      return NextResponse.json({ error: "Contact form is temporarily unavailable." }, { status: 503 });
    }
    addDevLead({
      name: payload.name,
      email: payload.email,
      company: payload.company,
      projectType: payload.projectType,
      budgetRange: payload.budgetRange,
      timeline: payload.timeline,
      message: payload.message,
      status: "NEW",
      source: "website-dev-fallback",
    });

    return NextResponse.json({
      ok: true,
      message: "Thank you — your inquiry has been sent to Hania.",
      mode: "development-fallback",
    });
  }

  try {
    await prisma.lead.create({
      data: {
        name: payload.name,
        email: payload.email,
        company: payload.company || null,
        projectType: payload.projectType,
        budgetRange: payload.budgetRange || null,
        timeline: payload.timeline || null,
        message: payload.message,
        source: "website",
      },
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Could not save lead." }, { status: 500 });
  }

  return NextResponse.json({
    ok: true,
    message: "Thank you — your inquiry has been sent to Hania.",
  });
}
