"use client";

import { useState, useTransition } from "react";
import { Label, TextInput, TextArea, Select, FormSection } from "./Field";
import { submitRentalApplication } from "@/app/actions";
import Icon from "@/components/Icon";

export function RentalApplicationForm() {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    const formData = new FormData(e.currentTarget);
    startTransition(async () => {
      const res = await submitRentalApplication(formData);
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
        <h3 className="mt-4 text-[22px] font-black">Application received</h3>
        <p className="mx-auto mt-2 max-w-[460px] text-sm text-muted">
          Thank you. Our team will review your rental application and contact you shortly.
        </p>
        <button
          onClick={() => setSubmitted(false)}
          className="btn btn-gold mt-5"
          type="button"
        >
          Submit another application
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-6">
      <FormSection title="Applicant Information">
        <div>
          <Label htmlFor="firstName" required>First name</Label>
          <TextInput id="firstName" name="firstName" required autoComplete="given-name" />
        </div>
        <div>
          <Label htmlFor="lastName" required>Last name</Label>
          <TextInput id="lastName" name="lastName" required autoComplete="family-name" />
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
          <Label htmlFor="dob">Date of birth</Label>
          <TextInput id="dob" name="dob" type="date" />
        </div>
        <div>
          <Label htmlFor="occupants">Number of occupants</Label>
          <TextInput id="occupants" name="occupants" type="number" min={1} />
        </div>
      </FormSection>

      <FormSection title="Employment & Income">
        <div>
          <Label htmlFor="employer">Employer</Label>
          <TextInput id="employer" name="employer" />
        </div>
        <div>
          <Label htmlFor="jobTitle">Job title</Label>
          <TextInput id="jobTitle" name="jobTitle" />
        </div>
        <div>
          <Label htmlFor="income" required>Monthly income ($)</Label>
          <TextInput id="income" name="income" type="number" min={0} required />
        </div>
        <div>
          <Label htmlFor="employmentType">Employment type</Label>
          <Select id="employmentType" name="employmentType" defaultValue="">
            <option value="" disabled>Select…</option>
            <option>Full-time</option>
            <option>Part-time</option>
            <option>Self-employed</option>
            <option>Contract</option>
            <option>Other</option>
          </Select>
        </div>
      </FormSection>

      <FormSection title="Current Residence">
        <div className="sm:col-span-2">
          <Label htmlFor="currentAddress">Current address</Label>
          <TextInput id="currentAddress" name="currentAddress" autoComplete="street-address" />
        </div>
        <div>
          <Label htmlFor="rentOrOwn">Do you rent or own?</Label>
          <Select id="rentOrOwn" name="rentOrOwn" defaultValue="">
            <option value="" disabled>Select…</option>
            <option>Rent</option>
            <option>Own</option>
            <option>Living with family</option>
          </Select>
        </div>
        <div>
          <Label htmlFor="moveDate">Desired move-in date</Label>
          <TextInput id="moveDate" name="moveDate" type="date" />
        </div>
      </FormSection>

      <FormSection title="Property of Interest">
        <div className="sm:col-span-2">
          <Label htmlFor="property">Property / listing</Label>
          <TextInput
            id="property"
            name="property"
            placeholder="e.g. 3 Bedroom Apartment, Victoria Island"
          />
        </div>
        <div className="sm:col-span-2">
          <Label htmlFor="notes">Additional notes</Label>
          <TextArea id="notes" name="notes" placeholder="Anything else we should know?" />
        </div>
      </FormSection>

      <label className="flex items-start gap-3 text-[13px] text-muted">
        <input type="checkbox" required className="mt-1 h-4 w-4 accent-gold" />
        <span>
          I confirm the information provided is accurate and I consent to Faith Property
          Management International processing it to assess my application.
        </span>
      </label>

      {error && (
        <p className="rounded-[10px] border border-[#f1c7cf] bg-[#fdeef0] px-4 py-3 text-sm text-[#b02a3d]">
          {error}
        </p>
      )}

      <button type="submit" disabled={pending} className="btn btn-gold w-full disabled:opacity-60 sm:w-auto">
        {pending ? "Submitting…" : "Submit Application"}
      </button>
    </form>
  );
}
