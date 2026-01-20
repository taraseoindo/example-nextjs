import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * Next.js Proxy (replacement for deprecated middleware.ts convention)
 *
 * Keeps the exact same behavior as the previous middleware:
 * - Public: /, /login, /api/sso/callback
 * - Protected: /dashboard, /billing, /products
 */
const publicPaths = ["/", "/login", "/api/sso/callback"];
const protectedPrefixes = ["/dashboard", "/billing", "/products"];

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get("ds_token")?.value;

  if (publicPaths.some((path) => pathname.startsWith(path))) {
    return NextResponse.next();
  }

  const isProtected = protectedPrefixes.some((prefix) =>
    pathname.startsWith(prefix),
  );

  if (isProtected && !token) {
    const url = new URL("/login", request.url);
    url.searchParams.set("redirect", pathname);
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};

