import { NextResponse, type NextRequest } from "next/server";
import { canOpen } from "@/lib/access";
import {
  homeForRoles,
  isStaff,
  messagesForRoles,
  openStaffPages,
  safeNextPath,
  STAFF_LOGIN,
} from "@/lib/roles";
import { readSession } from "@/lib/session-cookie";

/** Decides who sees a page before it loads. The API still checks every request for data. */
export function proxy(request: NextRequest) {
  const { pathname, search, searchParams, origin } = request.nextUrl;
  const roles = readSession(request.cookies.get("session")?.value);
  const redirect = (path: string) =>
    NextResponse.redirect(new URL(path, request.url));

  if (pathname !== STAFF_LOGIN && openStaffPages.includes(pathname))
    return NextResponse.next();
  if (
    pathname === "/login" ||
    pathname === "/register" ||
    pathname === STAFF_LOGIN
  ) {
    // A member may still open the staff login, to switch to a staff account.
    if (!roles || (pathname === STAFF_LOGIN && !isStaff(roles)))
      return NextResponse.next();
    // The Messages shortcut on the app icon is the same for everyone.
    if (searchParams.get("open") === "messages")
      return redirect(messagesForRoles(roles));
    return redirect(
      safeNextPath(searchParams.get("next"), origin) ?? homeForRoles(roles),
    );
  }
  if (!roles) {
    const login =
      pathname === "/admin" || pathname.startsWith("/admin/")
        ? STAFF_LOGIN
        : "/login";
    return redirect(`${login}?next=${encodeURIComponent(pathname + search)}`);
  }
  return canOpen(roles, pathname)
    ? NextResponse.next()
    : NextResponse.rewrite(new URL("/no-access", request.url));
}

// Every signed-in area must be listed here, and its pages in lib/access.ts.
export const config = {
  matcher: [
    "/login",
    "/register",
    "/admin/:path*",
    "/employer/:path*",
    "/dashboard/:path*",
    "/applications/:path*",
    "/onboarding/:path*",
  ],
};
