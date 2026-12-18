"use client";

import { useState } from "react";
import { Label, TextInput, Select } from "./Field";

export function PaymentForm() {
  const [amount, setAmount] = useState("");

  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="rounded-brand border border-[#edf0f2] bg-white p-6 shadow-card"
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="payerName" required>Full name</Label>
          <TextInput id="payerName" name="payerName" required />
        </div>
        <div>
          <Label htmlFor="payerEmail" required>Email (for receipt)</Label>
          <TextInput id="payerEmail" name="payerEmail" type="email" required />
        </div>
        <div>
          <Label htmlFor="paymentType" required>Payment type</Label>
          <Select id="paymentType" name="paymentType" defaultValue="Rent">
            <option>Rent</option>
            <option>Security Deposit</option>
            <option>Service Charge</option>
            <option>Application Fee</option>
            <option>Other</option>
          </Select>
        </div>
        <div>
          <Label htmlFor="reference">Property / reference</Label>
          <TextInput id="reference" name="reference" placeholder="e.g. Flat 2, Palm Court" />
        </div>
        <div className="sm:col-span-2">
          <Label htmlFor="amount" required>Amount (₦)</Label>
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

      <div className="mt-6 rounded-[12px] border border-dashed border-gold/50 bg-gold/5 p-4 text-[13px] text-ink">
        <strong>Secure payments via Paystack.</strong> Online card and bank payment goes live
        in Phase 5 once the payment gateway is connected. The form and flow are ready.
      </div>

      <button
        type="button"
        disabled
        className="btn btn-gold mt-5 w-full cursor-not-allowed opacity-60 sm:w-auto"
        title="Payment processing connects in Phase 5"
      >
        Pay {amount ? `₦${Number(amount).toLocaleString()}` : ""} with Paystack
      </button>
    </form>
  );
}
