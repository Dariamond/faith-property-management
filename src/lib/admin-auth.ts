/**
 * Edge-compatible admin session token helpers.
 *
 * Uses the Web Crypto API (crypto.subtle) so this module works in BOTH the
 * Edge middleware runtime and the Node.js server runtime. Do not import
 * next/headers or the Node "crypto" module here — keep it runtime-agnostic.
 *
 * This is a temporary gate for Phase 2; full role-based auth (Auth.js with
 * ADMIN/OWNER/TENANT) replaces it in Phase 3.
 */

export const ADMIN_COOKIE = "fpm_admin";

const TOKEN_TTL_MS = 7 * 24 * 60 * 60 * 1000; // 7 days

function secret(): string {
  return process.env.ADMIN_SESSION_SECRET || "dev-insecure-secret-change-me";
}

function toHex(buf: ArrayBuffer): string {
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

async function hmac(message: string): Promise<string> {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    enc.encode(secret()),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const sig = await crypto.subtle.sign("HMAC", key, enc.encode(message));
  return toHex(sig);
}

/** Create a signed token value for the admin cookie. */
export async function createAdminToken(): Promise<string> {
  const issued = Date.now().toString();
  const sig = await hmac(issued);
  return `${issued}.${sig}`;
}

/** Verify a token value and enforce the TTL. */
export async function verifyAdminToken(token: string | undefined): Promise<boolean> {
  if (!token) return false;
  const [issued, sig] = token.split(".");
  if (!issued || !sig) return false;

  const expected = await hmac(issued);
  // Constant-time-ish comparison on equal-length hex strings.
  if (sig.length !== expected.length) return false;
  let diff = 0;
  for (let i = 0; i < sig.length; i++) diff |= sig.charCodeAt(i) ^ expected.charCodeAt(i);
  if (diff !== 0) return false;

  const ageMs = Date.now() - Number(issued);
  return ageMs >= 0 && ageMs < TOKEN_TTL_MS;
}

/** Validate a submitted password against the configured ADMIN_PASSWORD. */
export function checkAdminPassword(password: string): boolean {
  const expected = process.env.ADMIN_PASSWORD || "change-me-to-a-strong-password";
  if (!password || password.length !== expected.length) return false;
  let diff = 0;
  for (let i = 0; i < password.length; i++) {
    diff |= password.charCodeAt(i) ^ expected.charCodeAt(i);
  }
  return diff === 0;
}
