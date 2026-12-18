"use client";

import { useActionState } from "react";
import { registerAction } from "@/app/register/actions";
import Link from "next/link";

export function RegisterForm() {
  const [state, formAction, pending] = useActionState(registerAction, {});

  return (
    <form action={formAction} className="mt-6 space-y-3">
      <input name="name" placeholder="Full name" className="w-full rounded-[10px] border border-[#e2e7eb] px-3 py-3 text-sm" />
      <input name="email" type="email" required placeholder="Email address" className="w-full rounded-[10px] border border-[#e2e7eb] px-3 py-3 text-sm" />
      <input name="phone" placeholder="Phone" className="w-full rounded-[10px] border border-[#e2e7eb] px-3 py-3 text-sm" />
      <select name="role" className="w-full rounded-[10px] border border-[#e2e7eb] px-3 py-3 text-sm">
        <option value="TENANT">Tenant</option>
        <option value="OWNER">Owner</option>
      </select>
      <input name="password" type="password" required placeholder="Password (min 6 chars)" className="w-full rounded-[10px] border border-[#e2e7eb] px-3 py-3 text-sm" />
      {state?.error && (
        <p className="rounded-[10px] border border-[#f1c7cf] bg-[#fdeef0] px-3 py-2 text-sm text-[#b02a3d]">{state.error}</p>
      )}
      <button type="submit" disabled={pending} className="btn btn-gold w-full disabled:opacity-60">
        {pending ? "Creating…" : "Create account"}
      </button>
      <Link href="/login" className="block text-center text-sm font-bold text-gold-dark">
        Already have an account? Sign in
      </Link>
    </form>
  );
}
