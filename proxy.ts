import { NextResponse, type NextRequest } from "next/server";

// The DNS zone can cache a missing hostname for 24 hours. Serve old ad links throughout that window.
const redirectStartsAt = Date.parse("2026-12-06T15:00:00Z");

export function proxy(request: NextRequest) {
  if (Date.now() < redirectStartsAt || !["GET", "HEAD"].includes(request.method)) {
    return NextResponse.next();
  }

  const destination = new URL("https://safari.gapiafricasafaris.com");
  destination.pathname = request.nextUrl.pathname;
  destination.search = request.nextUrl.search;
  return NextResponse.redirect(destination, 308);
}

export const config = {
  matcher: [{
    source: "/((?!api/|_next/).*)",
    has: [{ type: "host", value: "landing\\.gapiafricasafaris\\.com" }],
  }],
};
