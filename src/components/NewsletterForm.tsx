"use client";

import { useState, useTransition } from "react";
import { subscribeNewsletter } from "@/app/actions";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const value = email;
    startTransition(async () => {
      const res = await subscribeNewsletter(value);
      setMsg(res.message);
      if (res.ok) setEmail("");
      setTimeout(() => setMsg(null), 4000);
    });
  }

  return (
    <div>
      <form onSubmit={onSubmit} className="flex">
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email address"
          aria-label="Email address"
          className="min-w-0 flex-1 rounded-l-lg border-0 px-3 py-3 text-xs text-ink outline-none"
        />
        <button
          type="submit"
          disabled={pending}
          className="rounded-r-lg bg-gold px-[14px] text-xs font-extrabold text-[#17202a] hover:bg-gold-light disabled:opacity-60"
        >
          {pending ? "…" : "Subscribe"}
        </button>
      </form>
      {msg && <p className="mt-2 text-[11px] text-gold">{msg}</p>}
    </div>
  );
}
