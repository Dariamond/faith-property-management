"use server";

import { signIn } from "../../../../auth";
import { redirect } from "next/navigation";
import { isRedirectError } from "next/dist/client/components/redirect-error";

const ADMIN_EMAIL = "admin@faithpmi.com";

export async function adminLoginAction(
  _prev: { error?: string } | undefined,
  formData: FormData,
): Promise<{ error?: string }> {
  const password = String(formData.get("password") ?? "");

  if (!password) {
    return { error: "Please enter your password." };
  }

  try {
    await signIn("credentials", {
      email: ADMIN_EMAIL,
      password,
      redirect: false,
    });
  } catch (err) {
    // Auth.js v5 beta throws a NEXT_REDIRECT on success — let that through.
    if (isRedirectError(err)) throw err;
    return { error: "Incorrect password. Please try again." };
  }

  redirect("/admin");
}
