import { NextRequest, NextResponse } from "next/server";
import { randomUUID } from "node:crypto";
import { PAYSTACK_API, paystackSecret, toPaymentType } from "@/lib/paystack";
import { isDbConfigured, prisma } from "@/lib/prisma";

export const runtime = "nodejs";

type InitializeBody = {
  amount?: unknown;
  email?: unknown;
  payerName?: unknown;
  paymentType?: unknown;
  note?: unknown;
};

export async function POST(req: NextRequest) {
  const secret = paystackSecret();
  if (!secret) {
    return NextResponse.json(
      {
        message:
          "Online payments are not configured yet. Add the Paystack keys to .env to enable card payments.",
      },
      { status: 503 },
    );
  }

  let body: InitializeBody;
  try {
    body = (await req.json()) as InitializeBody;
  } catch {
    return NextResponse.json({ message: "Invalid payment request." }, { status: 400 });
  }

  const amount = Number(body.amount);
  if (!Number.isFinite(amount) || amount <= 0 || amount > 1_000_000_000) {
    return NextResponse.json({ message: "Enter a valid payment amount." }, { status: 400 });
  }

  const email = typeof body.email === "string" ? body.email.trim() : "";
  if (!email || !email.includes("@")) {
    return NextResponse.json(
      { message: "Enter a valid email address for the receipt." },
      { status: 400 },
    );
  }

  const payerName =
    typeof body.payerName === "string" && body.payerName.trim() ? body.payerName.trim() : undefined;
  const paymentType = typeof body.paymentType === "string" ? body.paymentType : undefined;
  const note = typeof body.note === "string" ? body.note : undefined;

  const reference = `fpm-${randomUUID()}`;

  let data: { authorization_url?: string; reference?: string };
  try {
    const res = await fetch(`${PAYSTACK_API}/transaction/initialize`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${secret}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
        amount: Math.round(amount * 100),
        currency: "USD",
        reference,
        callback_url: `${new URL(req.url).origin}/api/payments/paystack/callback`,
        metadata: { payerName, paymentType, note },
      }),
    });
    if (!res.ok) {
      return NextResponse.json(
        { message: "Could not reach the payment provider. Please try again." },
        { status: 502 },
      );
    }
    data = (await res.json()).data;
  } catch (err) {
    console.error("Paystack initialize failed:", err instanceof Error ? err.message : "unknown error");
    return NextResponse.json(
      { message: "Could not reach the payment provider. Please try again." },
      { status: 502 },
    );
  }

  // Best-effort PENDING record only: nothing here ever marks a payment PAID.
  if (isDbConfigured) {
    try {
      await prisma.payment.create({
        data: {
          payerName: payerName ?? email,
          payerEmail: email,
          type: toPaymentType(paymentType),
          amount,
          currency: "USD",
          reference,
          status: "PENDING",
          provider: "paystack",
        },
      });
    } catch (err) {
      console.error("Failed to record pending payment:", err instanceof Error ? err.message : "unknown error");
    }
  }

  return NextResponse.json({
    authorization_url: data.authorization_url,
    reference: data.reference ?? reference,
  });
}
