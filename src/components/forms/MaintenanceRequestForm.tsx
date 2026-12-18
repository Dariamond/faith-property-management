"use client";

import { useState, useTransition } from "react";
import { Label, TextInput, TextArea, Select, FormSection } from "./Field";
import { submitMaintenanceRequest } from "@/app/actions";
import Icon from "@/components/Icon";

export function MaintenanceRequestForm() {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    const formData = new FormData(e.currentTarget);
    startTransition(async () => {
      const res = await submitMaintenanceRequest(formData);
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
        <h3 className="mt-4 text-[22px] font-black">Request submitted</h3>
        <p className="mx-auto mt-2 max-w-[460px] text-sm text-muted">
          Your maintenance request has been logged. Our team will review it and schedule the
          work.
        </p>
        <button
          onClick={() => setSubmitted(false)}
          className="btn btn-gold mt-5"
          type="button"
        >
          Submit another request
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-6">
      <FormSection title="Your Details">
        <div>
          <Label htmlFor="name" required>Full name</Label>
          <TextInput id="name" name="name" required autoComplete="name" />
        </div>
        <div>
          <Label htmlFor="email" required>Email</Label>
          <TextInput id="email" name="email" type="email" required autoComplete="email" />
        </div>
        <div>
          <Label htmlFor="phone" required>Phone number</Label>
          <TextInput id="phone" name="phone" type="tel" required autoComplete="tel" />
        </div>
        <div>
          <Label htmlFor="unit" required>Property / unit</Label>
          <TextInput id="unit" name="unit" required placeholder="e.g. Apt 2, Palm Court, Chicago" />
        </div>
      </FormSection>

      <FormSection title="Issue Details">
        <div>
          <Label htmlFor="category" required>Category</Label>
          <Select id="category" name="category" required defaultValue="">
            <option value="" disabled>Select…</option>
            <option>Plumbing</option>
            <option>Electrical</option>
            <option>Appliances</option>
            <option>Heating / Cooling</option>
            <option>Structural</option>
            <option>Pest Control</option>
            <option>Other</option>
          </Select>
        </div>
        <div>
          <Label htmlFor="priority" required>Priority</Label>
          <Select id="priority" name="priority" required defaultValue="Normal">
            <option>Low</option>
            <option>Normal</option>
            <option>High</option>
            <option>Emergency</option>
          </Select>
        </div>
        <div className="sm:col-span-2">
          <Label htmlFor="description" required>Describe the issue</Label>
          <TextArea
            id="description"
            name="description"
            required
            placeholder="Tell us what's wrong, where it is, and when it started."
          />
        </div>
        <div className="sm:col-span-2">
          <Label htmlFor="photo">Attach a photo (optional)</Label>
          <TextInput id="photo" name="photo" type="file" accept="image/*" className="py-[7px]" />
          <p className="mt-1 text-[11px] text-muted">
            A photo helps us diagnose the problem faster.
          </p>
        </div>
        <label className="flex items-center gap-2 text-[13px] text-muted sm:col-span-2">
          <input type="checkbox" name="permission" className="h-4 w-4 accent-gold" />
          Permission to enter the unit if I am not present
        </label>
      </FormSection>

      {error && (
        <p className="rounded-[10px] border border-[#f1c7cf] bg-[#fdeef0] px-4 py-3 text-sm text-[#b02a3d]">
          {error}
        </p>
      )}

      <button type="submit" disabled={pending} className="btn btn-gold w-full disabled:opacity-60 sm:w-auto">
        {pending ? "Submitting…" : "Submit Request"}
      </button>
    </form>
  );
}
