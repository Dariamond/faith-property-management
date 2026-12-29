"use client";

import { useActionState } from "react";
import { changeAdminPassword } from "@/app/admin/login/actions";

export function ChangePasswordForm() {
  const [state, formAction, pending] = useActionState(changeAdminPassword, {});

  if (state?.success) {
    return (
      <div className="rounded-brand border border-[#d6efe0] bg-[#eefaf3] p-6 text-center">
        <div className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-[#2cbf70] text-xl text-white">
          ✓
        </div>
        <h3 className="mt-3 text-lg font-black">Password updated</h3>
        <p className="mt-1 text-sm text-muted">
          Your new password is active. Use it on your next sign-in.
        </p>
      </div>
    );
  }

  return (
    <form action={formAction} className="space-y-4 max-w-md">
      <div>
        <label htmlFor="current" className="mb-[6px] block text-[13px] font-bold text-ink">
          Current password <span className="text-[#d7445b]">*</span>
        </label>
        <input
          id="current"
          name="current"
          type="password"
          required
          className="w-full rounded-[10px] border border-[#dfe5ea] px-3 py-[11px] text-sm outline-none focus:border-gold focus:ring-2 focus:ring-gold/20"
        />
      </div>

      <div>
        <label htmlFor="next" className="mb-[6px] block text-[13px] font-bold text-ink">
          New password <span className="text-[#d7445b]">*</span>
        </label>
        <input
          id="next"
          name="next"
          type="password"
          required
          minLength={10}
          className="w-full rounded-[10px] border border-[#dfe5ea] px-3 py-[11px] text-sm outline-none focus:border-gold focus:ring-2 focus:ring-gold/20"
        />
        <p className="mt-1 text-[11px] text-muted">Minimum 10 characters.</p>
      </div>

      <div>
        <label htmlFor="confirm" className="mb-[6px] block text-[13px] font-bold text-ink">
          Confirm new password <span className="text-[#d7445b]">*</span>
        </label>
        <input
          id="confirm"
          name="confirm"
          type="password"
          required
          minLength={10}
          className="w-full rounded-[10px] border border-[#dfe5ea] px-3 py-[11px] text-sm outline-none focus:border-gold focus:ring-2 focus:ring-gold/20"
        />
      </div>

      {state?.error && (
        <p className="rounded-[10px] border border-[#f1c7cf] bg-[#fdeef0] px-4 py-3 text-sm text-[#b02a3d]">
          {state.error}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="btn btn-gold disabled:opacity-60"
      >
        {pending ? "Saving…" : "Update Password"}
      </button>
    </form>
  );
}
