"use server";

import { signIn } from "../../../../auth";
import { redirect } from "next/navigation";

const ADMIN_EMAIL = "admin@faithpmi.com";

export async function adminLoginAction(
  _prev: { error?: string } | undefined,
  formData: FormData,
): Promise<{ error?: string }> {
  const password = String(formData.get("password") ?? "");

  try {
    await signIn("credentials", {
      email: ADMIN_EMAIL,
      password,
      redirect: false,
    });
  } catch {
    return { error: "Incorrect password. Please try again." };
  }

  redirect("/admin");
}
