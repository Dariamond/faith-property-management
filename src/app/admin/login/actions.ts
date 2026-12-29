"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { prisma, isDbConfigured } from "@/lib/prisma";
import bcrypt from "bcryptjs";

export const ADMIN_COOKIE = "fpm_admin_v2";

/**
 * Session idle timeout: 2 hours.
 * The cookie itself is session-only (no maxAge), so the browser discards it
 * when all tabs are closed. On top of that we enforce a 2-hour idle limit so
 * a tab left open in the background also expires.
 */
const IDLE_TIMEOUT_MS = 2 * 60 * 60 * 1000;

function secret(): string {
  return (
    process.env.ADMIN_SESSION_SECRET ||
    process.env.AUTH_SECRET ||
    "fallback-dev-secret-change-me"
  );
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

/** Token format: "<issued_ms>.<hmac>" */
async function createAdminToken(): Promise<string> {
  const issued = Date.now().toString();
  const sig = await hmacSign(issued);
  return `${issued}.${sig}`;
}

export async function verifyAdminToken(token: string | undefined): Promise<boolean> {
  if (!token) return false;
  const [issued, sig] = token.split(".");
  if (!issued || !sig) return false;
  const expected = await hmacSign(issued);
  if (sig.length !== expected.length) return false;
  let diff = 0;
  for (let i = 0; i < sig.length; i++) diff |= sig.charCodeAt(i) ^ expected.charCodeAt(i);
  if (diff !== 0) return false;
  const age = Date.now() - Number(issued);
  return age >= 0 && age < IDLE_TIMEOUT_MS;
}

export async function adminLoginAction(
  _prev: { error?: string } | undefined,
  formData: FormData,
): Promise<{ error?: string }> {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");

  if (!email || !password) {
    return { error: "Please enter your email and password." };
  }

  if (!isDbConfigured) {
    return { error: "Database not configured." };
  }

  let user;
  try {
    user = await prisma.user.findUnique({ where: { email } });
  } catch (err) {
    console.error("Admin login DB error:", err);
    return { error: "Could not reach the database. Please try again." };
  }

  if (!user || user.role !== "ADMIN" || !user.passwordHash) {
    return { error: "Incorrect email or password." };
  }

  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) {
    return { error: "Incorrect email or password." };
  }

  const token = await createAdminToken();
  const store = await cookies();
  store.set(ADMIN_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    // No maxAge → session cookie. Browser deletes it when all tabs close.
  });

  redirect("/admin");
}

/** Refreshes the token timestamp on each admin page load — resets the idle clock. */
export async function refreshAdminSession(): Promise<void> {
  const store = await cookies();
  const existing = store.get(ADMIN_COOKIE)?.value;
  if (!existing || !(await verifyAdminToken(existing))) return;
  const token = await createAdminToken();
  store.set(ADMIN_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
  });
}

export async function adminLogoutAction(): Promise<void> {
  const store = await cookies();
  store.delete(ADMIN_COOKIE);
  redirect("/admin/login");
}

// ── Password change ──────────────────────────────────────────────────────────

export async function changeAdminPassword(
  _prev: { error?: string; success?: boolean } | undefined,
  formData: FormData,
): Promise<{ error?: string; success?: boolean }> {
  const store = await cookies();
  const token = store.get(ADMIN_COOKIE)?.value;
  if (!(await verifyAdminToken(token))) {
    return { error: "Session expired. Please sign in again." };
  }

  const current = String(formData.get("current") ?? "");
  const next = String(formData.get("next") ?? "");
  const confirm = String(formData.get("confirm") ?? "");

  if (!current || !next || !confirm) {
    return { error: "All three fields are required." };
  }
  if (next.length < 10) {
    return { error: "New password must be at least 10 characters." };
  }
  if (next !== confirm) {
    return { error: "New password and confirmation do not match." };
  }
  if (!isDbConfigured) {
    return { error: "Database not configured." };
  }

  let user;
  try {
    user = await prisma.user.findUnique({ where: { email: "admin@faithpmi.com" } });
  } catch {
    return { error: "Could not reach the database. Please try again." };
  }

  if (!user || !user.passwordHash) {
    return { error: "Admin user not found." };
  }

  const currentOk = await bcrypt.compare(current, user.passwordHash);
  if (!currentOk) {
    return { error: "Current password is incorrect." };
  }

  const newHash = await bcrypt.hash(next, 12);
  try {
    await prisma.user.update({
      where: { id: user.id },
      data: { passwordHash: newHash },
    });
  } catch {
    return { error: "Failed to save new password. Please try again." };
  }

  return { success: true };
}
