"use server";

import { signIn } from "../../../auth";
import { redirect } from "next/navigation";
import { isRedirectError } from "next/dist/client/components/redirect-error";

export async function loginAction(
  _prev: { error?: string } | undefined,
  formData: FormData,
): Promise<{ error?: string }> {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  const redirectTo = String(formData.get("redirectTo") ?? "").trim() || "/post-login";

  try {
    await signIn("credentials", { email, password, redirect: false });
  } catch (err) {
    if (isRedirectError(err)) throw err;
    return { error: "Invalid email or password. Please try again." };
  }

  redirect(redirectTo);
}
