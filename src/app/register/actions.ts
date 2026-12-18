"use server";

import { signIn } from "../../../auth";
import { redirect } from "next/navigation";
import { prisma, isDbConfigured } from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { Role } from "@prisma/client";

export async function registerAction(
  _prev: { error?: string } | undefined,
  formData: FormData,
): Promise<{ error?: string }> {
  if (!isDbConfigured) return { error: "Database not configured." };

  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const phone = String(formData.get("phone") ?? "").trim() || null;
  const password = String(formData.get("password") ?? "");
  const roleRaw = String(formData.get("role") ?? "TENANT");
  const role = (roleRaw === "OWNER" ? Role.OWNER : Role.TENANT) as Role;

  if (!email || !password || password.length < 6) {
    return { error: "Email and a password of at least 6 characters are required." };
  }

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) return { error: "An account with that email already exists." };

  const passwordHash = await bcrypt.hash(password, 10);
  await prisma.user.create({
    data: { name: name || null, email, phone, role, passwordHash, active: true },
  });

  try {
    await signIn("credentials", { email, password, redirect: false });
  } catch {
    return { error: "Account created but sign-in failed. Please log in." };
  }
  redirect("/post-login");
}
