import bcrypt from "bcryptjs";
import { jwtVerify, SignJWT } from "jose";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { getPrisma } from "@/lib/db";

export const ADMIN_COOKIE = "hania_admin_session";

type AdminSession = {
  id: string;
  email: string;
  name: string;
  role: string;
};

function getSecret() {
  if (process.env.NODE_ENV === "production" && !process.env.AUTH_SECRET) {
    throw new Error("AUTH_SECRET is required in production.");
  }
  const secret =
    process.env.AUTH_SECRET ||
    process.env.ADMIN_PASSWORD ||
    "dev-only-hania-hossam-session-secret";
  return new TextEncoder().encode(secret);
}

function fallbackAdmin() {
  return {
    id: "local-admin",
    email: process.env.ADMIN_EMAIL || "admin@haniahossam.local",
    name: "Hania Admin",
    role: "ADMIN",
  };
}

export async function validateAdminLogin(email: string, password: string) {
  const prisma = getPrisma();
  const localAdmin = fallbackAdmin();
  const expectedPassword = process.env.ADMIN_PASSWORD || "ChangeMe123!";

  if (!prisma) {
    if (process.env.NODE_ENV === "production") return null;
    return email === localAdmin.email && password === expectedPassword
      ? localAdmin
      : null;
  }

  try {
    const user = await prisma.adminUser.findUnique({ where: { email } });
    if (!user) {
      if (process.env.NODE_ENV === "production") return null;
      return email === localAdmin.email && password === expectedPassword
        ? localAdmin
        : null;
    }

    const isValid = await bcrypt.compare(password, user.passwordHash);
    if (!isValid) return null;

    return {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
    };
  } catch (error) {
    if (process.env.NODE_ENV === "production") return null;
    console.warn("Admin login fell back to env credentials:", error);
    return email === localAdmin.email && password === expectedPassword
      ? localAdmin
      : null;
  }
}

export async function signAdminToken(user: AdminSession) {
  return new SignJWT(user)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(getSecret());
}

export async function setAdminCookie(response: NextResponse, user: AdminSession) {
  const token = await signAdminToken(user);
  response.cookies.set(ADMIN_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
}

export function clearAdminCookie(response: NextResponse) {
  response.cookies.set(ADMIN_COOKIE, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
}

export async function getAdminSession() {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE)?.value;
  if (!token) return null;

  try {
    const { payload } = await jwtVerify(token, getSecret());
    return payload as AdminSession;
  } catch {
    return null;
  }
}

export async function isAdminRequest() {
  return Boolean(await getAdminSession());
}
