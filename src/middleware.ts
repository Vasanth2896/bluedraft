import { NextRequest, NextResponse } from "next/server";

/**
 * Maintenance mode switch.
 *
 * Turn ON:  set env var MAINTENANCE_MODE=true and redeploy.
 * Turn OFF: remove it (or set to anything other than "true") and redeploy.
 *
 * Optional: set MAINTENANCE_BYPASS_TOKEN=<secret> to let yourself see the real
 * site while maintenance is on. Visit https://<site>/?bypass=<secret> once; a
 * cookie keeps the bypass active in that browser.
 */
const MAINTENANCE_PATH = "/maintenance";
const BYPASS_COOKIE = "bd_maintenance_bypass";

export function middleware(request: NextRequest) {
  const isMaintenance = process.env.MAINTENANCE_MODE === "true";
  const bypassToken = process.env.MAINTENANCE_BYPASS_TOKEN;
  const { pathname, searchParams } = request.nextUrl;

  // Maintenance off: nobody should land on the maintenance page.
  if (!isMaintenance) {
    if (pathname === MAINTENANCE_PATH) {
      return NextResponse.redirect(new URL("/", request.url));
    }
    return NextResponse.next();
  }

  // Bypass via ?bypass=<token> (sets a cookie) or an existing cookie.
  if (bypassToken) {
    if (searchParams.get("bypass") === bypassToken) {
      const url = request.nextUrl.clone();
      url.searchParams.delete("bypass");
      const response = NextResponse.redirect(url);
      response.cookies.set(BYPASS_COOKIE, bypassToken, {
        httpOnly: true,
        secure: true,
        sameSite: "lax",
        path: "/",
      });
      return response;
    }
    if (request.cookies.get(BYPASS_COOKIE)?.value === bypassToken) {
      return NextResponse.next();
    }
  }

  // Serve the maintenance page for every route, with 503 so search engines
  // treat the outage as temporary and keep the site indexed.
  return NextResponse.rewrite(new URL(MAINTENANCE_PATH, request.url), {
    status: 503,
    headers: { "Retry-After": "3600" },
  });
}

export const config = {
  // Skip Next.js internals and static files (logos, fonts, images) so the
  // maintenance page can still load its assets.
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\..*).*)"],
};
