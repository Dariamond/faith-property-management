"use server";

import { revalidatePath } from "next/cache";
import { prisma, isDbConfigured } from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { Role } from "@prisma/client";
import { auth } from "../../../../auth";
import { redirect } from "next/navigation";

async function requireAdmin() {
  const session = await auth();
  if (session?.user?.role !== "ADMIN") redirect("/login");
}

export async function createUser(formData: FormData): Promise<void> {
  await requireAdmin();
  if (!isDbConfigured) redirect("/admin/users?error=nodb");

  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const name = String(formData.get("name") ?? "").trim() || null;
  const phone = String(formData.get("phone") ?? "").trim() || null;
  const role = (String(formData.get("role") ?? "TENANT") as Role) || Role.TENANT;
  const password = String(formData.get("password") ?? "");

  if (!email || !password) redirect("/admin/users?error=missing");

  const passwordHash = await bcrypt.hash(password, 10);
  await prisma.user.create({
    data: { email, name, phone, role, passwordHash },
  });

  revalidatePath("/admin/users");
  redirect("/admin/users?created=1");
}

export async function changeUserRole(id: string, formData: FormData): Promise<void> {
  await requireAdmin();
  if (!isDbConfigured) redirect("/admin/users?error=nodb");
  const role = String(formData.get("role") ?? "") as Role;
  await prisma.user.update({ where: { id }, data: { role } });
  revalidatePath("/admin/users");
  redirect("/admin/users?updated=1");
}

export async function resetPassword(id: string, formData: FormData): Promise<void> {
  await requireAdmin();
  if (!isDbConfigured) redirect("/admin/users?error=nodb");
  const password = String(formData.get("password") ?? "");
  if (!password) redirect("/admin/users?error=missing");
  const passwordHash = await bcrypt.hash(password, 10);
  await prisma.user.update({ where: { id }, data: { passwordHash } });
  revalidatePath("/admin/users");
  redirect("/admin/users?updated=1");
}

export async function deleteUser(id: string): Promise<void> {
  await requireAdmin();
  if (!isDbConfigured) redirect("/admin/users?error=nodb");
  await prisma.user.delete({ where: { id } });
  revalidatePath("/admin/users");
  redirect("/admin/users?deleted=1");
}

export async function toggleActive(id: string, formData: FormData): Promise<void> {
  await requireAdmin();
  if (!isDbConfigured) redirect("/admin/users?error=nodb");
  const active = String(formData.get("active") ?? "") === "true";
  await prisma.user.update({ where: { id }, data: { active } });
  revalidatePath("/admin/users");
  redirect("/admin/users?updated=1");
}
