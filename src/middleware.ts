import { NextResponse, type NextRequest } from "next/server";
import NextAuth from "next-auth";
import { authConfig } from "../auth.config";

const ADMIN_COOKIE = "fpm_admin_v2";
const COOKIE_MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000;

function secret(): string {
  return process.env.ADMIN_SESSION_SECRET || process.env.AUTH_SECRET || "fallback-dev-secret-change-me";
}

async function hmacSign(message: string): Promise<string> {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    enc.encode(secret()),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const sig = await crypto.subtle.sign("HMAC", key, enc.encode(message));
  return Array.from(new Uint8Array(sig))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

async function verifyAdminToken(token: string | undefined): Promise<boolean> {
  if (!token) return false;
  const [issued, sig] = token.split(".");
  if (!issued || !sig) return false;
  const expected = await hmacSign(issued);
  if (sig.length !== expected.length) return false;
  let diff = 0;
  for (let i = 0; i < sig.length; i++) diff |= sig.charCodeAt(i) ^ expected.charCodeAt(i);
  if (diff !== 0) return false;
  const age = Date.now() - Number(issued);
  return age >= 0 && age < COOKIE_MAX_AGE_MS;
}

// Auth.js handler for tenant/owner portal routes only.
const { auth } = NextAuth(authConfig);

export default auth(async (req: NextRequest & { auth: unknown }) => {
  const { pathname } = req.nextUrl;

  const requestHeaders = new Headers(req.headers);
  requestHeaders.set("x-pathname", pathname);

  // ── Admin routes: use our own cookie gate (no Auth.js dependency) ──
  if (pathname.startsWith("/admin")) {
    if (pathname.startsWith("/admin/login")) {
      return NextResponse.next({ request: { headers: requestHeaders } });
    }
    const token = req.cookies.get(ADMIN_COOKIE)?.value;
    const valid = await verifyAdminToken(token);
    if (!valid) {
      const loginUrl = new URL("/admin/login", req.url);
      return NextResponse.redirect(loginUrl);
    }
    return NextResponse.next({ request: { headers: requestHeaders } });
  }

  // ── Owner / tenant portals: use Auth.js session ──
  const session = (req as unknown as { auth: { user?: { role?: string } } | null }).auth;
  const role = session?.user?.role;

  if (pathname.startsWith("/owner-portal")) {
    if (!session || (role !== "OWNER" && role !== "ADMIN")) {
      return NextResponse.redirect(new URL("/login", req.url));
    }
  }

  if (pathname.startsWith("/tenant-portal")) {
    if (!session || (role !== "TENANT" && role !== "ADMIN")) {
      return NextResponse.redirect(new URL("/login", req.url));
    }
  }

  return NextResponse.next({ request: { headers: requestHeaders } });
});

export const config = {
  matcher: ["/admin/:path*", "/owner-portal/:path*", "/tenant-portal/:path*"],
};
