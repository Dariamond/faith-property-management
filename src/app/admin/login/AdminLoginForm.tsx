"use client";

import { useActionState } from "react";
import { adminLoginAction } from "./actions";

export function AdminLoginForm() {
  const [state, formAction, pending] = useActionState(adminLoginAction, {});

  return (
    <form action={formAction} className="mt-6 space-y-3">
      <input
        name="email"
        type="email"
        required
        defaultValue="admin@faithpmi.com"
        placeholder="Email"
        className="w-full rounded-[10px] border border-[#e2e7eb] px-3 py-3 text-sm outline-none focus:border-gold focus:ring-2 focus:ring-gold/20"
      />
      <input
        name="password"
        type="password"
        required
        autoFocus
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
    </form>
  );
}
