"use client";

import { useState, useTransition } from "react";
import { Label, TextInput, TextArea, FormSection } from "./Field";
import { submitInquiry } from "@/app/actions";
import Icon from "@/components/Icon";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    const formData = new FormData(e.currentTarget);
    startTransition(async () => {
      const res = await submitInquiry(formData);
      if (res.ok) {
        setSubmitted(true);
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        setError(res.message);
      }
    });
  }

  if (submitted) {
    return (
      <div className="rounded-brand border border-[#d6efe0] bg-[#eefaf3] p-8 text-center">
        <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-[#2cbf70] text-white">
          <Icon name="check" className="h-7 w-7" />
        </div>
        <h3 className="mt-4 text-[22px] font-black">Message received</h3>
        <p className="mx-auto mt-2 max-w-[460px] text-sm text-muted">
          Thank you. A member of our team will reach out soon.
        </p>
        <button
          onClick={() => setSubmitted(false)}
          className="btn btn-gold mt-5"
          type="button"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-6">
      <FormSection title="Send us a message">
        <div>
          <Label htmlFor="name" required>Name</Label>
          <TextInput id="name" name="name" required autoComplete="name" />
        </div>
        <div>
          <Label htmlFor="email" required>Email</Label>
          <TextInput id="email" name="email" type="email" required autoComplete="email" />
        </div>
        <div>
          <Label htmlFor="phone">Phone</Label>
          <TextInput id="phone" name="phone" type="tel" autoComplete="tel" />
        </div>
        <div>
          <Label htmlFor="subject">Subject</Label>
          <TextInput id="subject" name="subject" />
        </div>
        <div className="sm:col-span-2">
          <Label htmlFor="message" required>Message</Label>
          <TextArea
            id="message"
            name="message"
            required
            placeholder="Tell us how we can help."
          />
        </div>
      </FormSection>

      {error && (
        <p className="rounded-[10px] border border-[#f1c7cf] bg-[#fdeef0] px-4 py-3 text-sm text-[#b02a3d]">
          {error}
        </p>
      )}

      <button type="submit" disabled={pending} className="btn btn-gold w-full disabled:opacity-60 sm:w-auto">
        {pending ? "Sending…" : "Send Message"}
      </button>
    </form>
  );
}
