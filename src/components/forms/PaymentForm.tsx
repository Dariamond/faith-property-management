"use client";

import { useState } from "react";
import { Label, TextInput, Select } from "./Field";

export function PaymentForm({ enabled }: { enabled: boolean }) {
  const [amount, setAmount] = useState("");
  const [payerName, setPayerName] = useState("");
  const [payerEmail, setPayerEmail] = useState("");
  const [paymentType, setPaymentType] = useState("Rent");
  const [reference, setReference] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  const amountLabel = amount ? `$${Number(amount).toLocaleString("en-US")}` : "";

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    const value = Number(amount);
    if (!Number.isFinite(value) || value <= 0) {
      setError("Enter a valid payment amount.");
      return;
    }
    const email = payerEmail.trim();
    if (!email || !email.includes("@")) {
      setError("Enter a valid email address for the receipt.");
      return;
    }

    setPending(true);
    try {
      const res = await fetch("/api/payments/paystack/initialize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: value,
          email,
          payerName: payerName.trim(),
          paymentType,
          note: reference.trim(),
        }),
      });
      const data = (await res.json().catch(() => null)) as {
        message?: string;
        authorization_url?: string;
      } | null;
      if (!res.ok || !data?.authorization_url) {
        setError(data?.message ?? "Could not start the payment. Please try again.");
        setPending(false);
        return;
      }
      window.location.assign(data.authorization_url);
    } catch {
      setError("Could not reach the payment provider. Please try again.");
      setPending(false);
    }
  }

  return (
    <form
      onSubmit={enabled ? onSubmit : (e) => e.preventDefault()}
      className="rounded-brand border border-[#edf0f2] bg-white p-6 shadow-card"
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="payerName" required>Full name</Label>
          <TextInput
            id="payerName"
            name="payerName"
            required
            value={payerName}
            onChange={(e) => setPayerName(e.target.value)}
          />
        </div>
        <div>
          <Label htmlFor="payerEmail" required>Email (for receipt)</Label>
          <TextInput
            id="payerEmail"
            name="payerEmail"
            type="email"
            required
            value={payerEmail}
            onChange={(e) => setPayerEmail(e.target.value)}
          />
        </div>
        <div>
          <Label htmlFor="paymentType" required>Payment type</Label>
          <Select
            id="paymentType"
            name="paymentType"
            value={paymentType}
            onChange={(e) => setPaymentType(e.target.value)}
          >
            <option>Rent</option>
            <option>Security Deposit</option>
            <option>Service Charge</option>
            <option>Application Fee</option>
            <option>Other</option>
          </Select>
        </div>
        <div>
          <Label htmlFor="reference">Property / reference</Label>
          <TextInput
            id="reference"
            name="reference"
            placeholder="e.g. Flat 2, Palm Court"
            value={reference}
            onChange={(e) => setReference(e.target.value)}
          />
        </div>
        <div className="sm:col-span-2">
          <Label htmlFor="amount" required>Amount ($)</Label>
          <TextInput
            id="amount"
            name="amount"
            type="number"
            min={0}
            required
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0.00"
          />
        </div>
      </div>

      {!enabled ? (
        <div className="mt-6 rounded-[12px] border border-dashed border-gold/50 bg-gold/5 p-4 text-[13px] text-ink">
          <strong>Online payments coming soon.</strong> Card and bank payments will open
          once the payment gateway is connected for this account.
        </div>
      ) : (
        <div className="mt-6 rounded-[12px] border border-dashed border-gold/50 bg-gold/5 p-4 text-[13px] text-ink">
          <strong>Secure payments via Paystack.</strong> Your card details are handled
          entirely by Paystack and never stored on our servers.
        </div>
      )}

      {error && (
        <p className="mt-5 rounded-[10px] border border-[#f1c7cf] bg-[#fdeef0] px-4 py-3 text-sm text-[#b02a3d]">
          {error}
        </p>
      )}

      {enabled ? (
        <button
          type="submit"
          disabled={pending}
          className="btn btn-gold mt-5 w-full disabled:opacity-60 sm:w-auto"
        >
          {pending ? "Redirecting to Paystack…" : `Pay ${amountLabel} with Paystack`}
        </button>
      ) : (
        <button
          type="button"
          disabled
          className="btn btn-gold mt-5 w-full cursor-not-allowed opacity-60 sm:w-auto"
          title="Online payments are not configured yet"
        >
          Pay {amountLabel} with Paystack
        </button>
      )}
    </form>
  );
}
