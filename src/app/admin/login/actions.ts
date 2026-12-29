"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { prisma, isDbConfigured } from "@/lib/prisma";
import bcrypt from "bcryptjs";

const ADMIN_COOKIE = "fpm_admin_v2";
const COOKIE_MAX_AGE = 7 * 24 * 60 * 60; // 7 days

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

export async function createAdminToken(): Promise<string> {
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
  return age >= 0 && age < COOKIE_MAX_AGE * 1000;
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

  // Look up the user directly — no Auth.js dependency on this path.
  if (!isDbConfigured) {
    return { error: "Database not configured. Add DATABASE_URL to your environment variables." };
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

  // Set a signed session cookie — no Auth.js, no NEXTAUTH_URL, no AUTH_SECRET required.
  const token = await createAdminToken();
  const store = await cookies();
  store.set(ADMIN_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: COOKIE_MAX_AGE,
  });

  redirect("/admin");
}

export async function adminLogoutAction(): Promise<void> {
  const store = await cookies();
  store.delete(ADMIN_COOKIE);
  redirect("/admin/login");
}
