"use client";

import { useActionState } from "react";
import { loginAction } from "@/app/login/actions";
import Link from "next/link";

export function LoginForm({ redirectTo }: { redirectTo?: string }) {
  const [state, formAction, pending] = useActionState(loginAction, {});

  return (
    <form action={formAction} className="mt-6 space-y-3">
      {redirectTo && (
        <input type="hidden" name="redirectTo" value={redirectTo} />
      )}
      <input
        name="email"
        type="email"
        required
        autoFocus
        placeholder="Email address"
        className="w-full rounded-[10px] border border-[#e2e7eb] px-3 py-3 text-sm outline-none focus:border-gold focus:ring-2 focus:ring-gold/20"
      />
      <input
        name="password"
        type="password"
        required
        placeholder="Password"
        className="w-full rounded-[10px] border border-[#e2e7eb] px-3 py-3 text-sm outline-none focus:border-gold focus:ring-2 focus:ring-gold/20"
      />
      {state?.error && (
        <p className="rounded-[10px] border border-[#f1c7cf] bg-[#fdeef0] px-3 py-2 text-sm text-[#b02a3d]">
          {state.error}
        </p>
      )}
      <button
        type="submit"
        disabled={pending}
        className="btn btn-gold w-full disabled:opacity-60"
      >
        {pending ? "Signing in…" : "Sign In"}
      </button>
      <Link href="/" className="block text-center text-sm font-bold text-gold-dark">
        ← Back to home
      </Link>
    </form>
  );
}
