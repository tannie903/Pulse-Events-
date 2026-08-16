import { SignJWT, jwtVerify } from "jose";

export const AUTH_COOKIE_NAME = "pulse_admin_session";
const SESSION_DURATION = "8h";

function getSecretKey() {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error("Missing JWT_SECRET environment variable. Add it to .env.local.");
  }
  return new TextEncoder().encode(secret);
}

/**
 * Creates a signed JWT for an authenticated admin session.
 * We use `jose` instead of `jsonwebtoken` because jose works in the Edge
 * Runtime, which is what Next.js middleware runs on.
 */
export async function createSessionToken(email: string) {
  return await new SignJWT({ email, role: "admin" })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(SESSION_DURATION)
    .sign(getSecretKey());
}

export async function verifySessionToken(token: string) {
  try {
    const { payload } = await jwtVerify(token, getSecretKey());
    return payload as { email: string; role: string };
  } catch {
    return null;
  }
}

/**
 * Convenience helper for API route handlers: reads the session cookie off
 * an incoming Request and returns the decoded session, or null if the
 * caller isn't an authenticated admin. Route handlers that mutate data
 * (create/update/delete) should always check this before touching the DB -
 * middleware only guards page navigation, not API calls made directly.
 */
export async function getAdminSession(request: Request) {
  const cookieHeader = request.headers.get("cookie") ?? "";
  const match = cookieHeader
    .split(";")
    .map((c) => c.trim())
    .find((c) => c.startsWith(`${AUTH_COOKIE_NAME}=`));

  if (!match) return null;
  const token = match.split("=")[1];
  return token ? await verifySessionToken(token) : null;
}
