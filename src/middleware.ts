import { NextResponse, type NextRequest } from "next/server";
import NextAuth from "next-auth";
import { authConfig } from "../auth.config";

const { auth } = NextAuth(authConfig);

export default auth((req: NextRequest & { auth: unknown }) => {
  const { pathname } = req.nextUrl;

  // Allow the admin login page through unconditionally.
  if (pathname.startsWith("/admin/login")) {
    const requestHeaders = new Headers(req.headers);
    requestHeaders.set("x-pathname", pathname);
    return NextResponse.next({ request: { headers: requestHeaders } });
  }

  const session = (req as unknown as { auth: { user?: { role?: string } } | null }).auth;
  const role = session?.user?.role;

  // Block unauthenticated or wrong-role access — redirect to the correct login page.
  if (pathname.startsWith("/admin")) {
    if (!session || role !== "ADMIN") {
      const loginUrl = new URL("/admin/login", req.url);
      return NextResponse.redirect(loginUrl);
    }
  }

  if (pathname.startsWith("/owner-portal")) {
    if (!session || (role !== "OWNER" && role !== "ADMIN")) {
      const loginUrl = new URL("/login", req.url);
      return NextResponse.redirect(loginUrl);
    }
  }

  if (pathname.startsWith("/tenant-portal")) {
    if (!session || (role !== "TENANT" && role !== "ADMIN")) {
      const loginUrl = new URL("/login", req.url);
      return NextResponse.redirect(loginUrl);
    }
  }

  // Pass through with the x-pathname header for the admin layout.
  const requestHeaders = new Headers(req.headers);
  requestHeaders.set("x-pathname", pathname);
  return NextResponse.next({ request: { headers: requestHeaders } });
});

export const config = {
  matcher: ["/admin/:path*", "/owner-portal/:path*", "/tenant-portal/:path*"],
};
