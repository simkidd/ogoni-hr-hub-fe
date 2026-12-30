import { createHmac, timingSafeEqual } from "node:crypto";
import type { Role } from "./roles";

/** Server only. Reads the roles from the API's signed session cookie. Null if it is missing, altered or expired. */
export function readSession(token: string | undefined): Role[] | null {
  const secret = process.env.SESSION_COOKIE_SECRET;
  if (!secret)
    throw new Error(
      "SESSION_COOKIE_SECRET is not set. Use the same value as the backend.",
    );
  const [header, payload, signature] = token?.split(".") ?? [];
  if (!header || !payload || !signature) return null;
  const expected = createHmac("sha256", secret)
    .update(`${header}.${payload}`)
    .digest();
  const actual = Buffer.from(signature, "base64url");
  if (actual.length !== expected.length || !timingSafeEqual(actual, expected))
    return null;
  const { roles, exp } = JSON.parse(
    Buffer.from(payload, "base64url").toString(),
  ) as { roles: Role[]; exp: number };
  return exp * 1000 > Date.now() ? roles : null;
}
