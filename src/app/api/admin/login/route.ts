import { NextResponse } from "next/server";
import { setAdminCookie, validateAdminLogin } from "@/lib/auth";
import { loginSchema } from "@/lib/validation";
import { validationError } from "@/lib/api";

export async function POST(request: Request) {
  try {
    const payload = loginSchema.parse(await request.json());
    const user = await validateAdminLogin(payload.email, payload.password);

    if (!user) {
      return NextResponse.json({ error: "Invalid email or password." }, { status: 401 });
    }

    const response = NextResponse.json({ user });
    await setAdminCookie(response, user);
    return response;
  } catch (error) {
    return validationError(error);
  }
}
