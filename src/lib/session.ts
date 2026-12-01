import "server-only";
import { cache } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { SignJWT, jwtVerify } from "jose";
import { getSiteUrl } from "./site-url";

const COOKIE = "ws_admin";
const MAX_AGE_S = 60 * 60 * 8; // one working day

function key() {
  const secret = process.env.SESSION_SECRET;
  if (!secret || secret.length < 32) throw new Error("SESSION_SECRET must be set (32+ characters).");
  return new TextEncoder().encode(secret);
}

export type AdminSession = { adminId: number; email: string };

export async function createSession(s: AdminSession) {
  const token = await new SignJWT(s)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${MAX_AGE_S}s`)
    .sign(key());
  (await cookies()).set(COOKIE, token, {
    httpOnly: true,
    // Secure whenever the site is served over HTTPS (always in production); plain-http local runs still work
    secure: getSiteUrl().startsWith("https://"),
    sameSite: "lax",
    path: "/",
    maxAge: MAX_AGE_S,
  });
}

export async function deleteSession() {
  (await cookies()).delete(COOKIE);
}

export async function readSession(token: string | undefined): Promise<AdminSession | null> {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, key(), { algorithms: ["HS256"] });
    if (typeof payload.adminId !== "number" || typeof payload.email !== "string") return null;
    return { adminId: payload.adminId, email: payload.email };
  } catch {
    return null;
  }
}

export const getSession = cache(async () => readSession((await cookies()).get(COOKIE)?.value));

/** Call at the top of every admin page, server action and route handler. The proxy only redirects. */
export async function requireAdmin(): Promise<AdminSession> {
  const s = await getSession();
  if (!s) redirect("/admin/logowanie");
  return s;
}

export const SESSION_COOKIE = COOKIE;
