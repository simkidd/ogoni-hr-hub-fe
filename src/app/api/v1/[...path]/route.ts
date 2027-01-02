import { createHmac } from "node:crypto";
import type { NextRequest } from "next/server";
import { API_BASE_URL } from "@/lib/api-config";

/**
 * Passes the browser's API calls on to the backend. The sign-in cookies then belong to this site,
 * so proxy.ts can read them even when the backend is on another domain.
 */
async function forward(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const headers = new Headers();
  for (const name of ["accept", "authorization", "content-type"]) {
    const value = request.headers.get(name);
    if (value) headers.set(name, value);
  }
  const refreshToken = request.cookies.get("refresh_token")?.value;
  if (refreshToken) headers.set("cookie", `refresh_token=${refreshToken}`);

  // Netlify sets this address. Signed, so the backend can trust it and limit each visitor separately.
  const visitor = request.headers.get("x-nf-client-connection-ip");
  const secret = process.env.SESSION_COOKIE_SECRET;
  if (visitor && secret) {
    headers.set("x-visitor-ip", visitor);
    headers.set(
      "x-visitor-signature",
      createHmac("sha256", secret).update(`visitor:${visitor}`).digest("hex"),
    );
  }

  let res: Response;
  try {
    res = await fetch(
      `${API_BASE_URL}${pathname.slice("/api/v1".length)}${search}`,
      {
        method: request.method,
        headers,
        body:
          request.method === "GET" ? undefined : await request.arrayBuffer(),
        cache: "no-store",
        redirect: "manual",
      },
    );
  } catch (e) {
    const { message, cause } = e as Error & { cause?: { code?: string } };
    console.warn(
      `The backend did not answer at ${API_BASE_URL} (${cause?.code ?? message}). It may be restarting.`,
    );
    return new Response(null, { status: 502 }); // api-error.ts explains it to the person
  }

  const reply = new Headers({ "cache-control": "no-store" });
  for (const name of ["content-type", "retry-after"]) {
    const value = res.headers.get(name);
    if (value) reply.set(name, value);
  }
  for (const cookie of res.headers.getSetCookie())
    reply.append("set-cookie", cookie);
  return new Response(res.body, { status: res.status, headers: reply });
}

export {
  forward as GET,
  forward as POST,
  forward as PUT,
  forward as PATCH,
  forward as DELETE,
};
