import { NextRequest, NextResponse } from "next/server";
import { PAYSTACK_API, paystackSecret, toPaymentType } from "@/lib/paystack";
import { isDbConfigured, prisma } from "@/lib/prisma";

export const runtime = "nodejs";

type VerifyMetadata = { payerName?: string; paymentType?: string };

type VerifyData = {
  status?: string;
  amount?: number;
  currency?: string;
  metadata?: VerifyMetadata;
  customer?: { email?: string };
};

function failedRedirect(req: NextRequest) {
  return NextResponse.redirect(new URL("/payments?status=failed", req.url));
}

export async function GET(req: NextRequest) {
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

  const reference = req.nextUrl.searchParams.get("reference");
  if (!reference) {
    return failedRedirect(req);
  }

  try {
    const res = await fetch(
      `${PAYSTACK_API}/transaction/verify/${encodeURIComponent(reference)}`,
      { headers: { Authorization: `Bearer ${secret}` }, cache: "no-store" },
    );
    if (!res.ok) {
      return failedRedirect(req);
    }
    const payload = (await res.json()) as { data?: VerifyData };
    const data = payload.data;

    // Only a verified "success" status from Paystack marks a payment as paid.
    if (!data || data.status !== "success") {
      return failedRedirect(req);
    }

    if (isDbConfigured) {
      try {
        const amount = Number(data.amount ?? 0) / 100;
        const currency = data.currency ?? "USD";
        const metadata = data.metadata ?? {};
        const customerEmail = data.customer?.email ?? "";

        const existing = await prisma.payment.findUnique({ where: { reference } });
        if (existing) {
          await prisma.payment.update({
            where: { reference },
            data: { status: "PAID", provider: "paystack", amount, currency },
          });
        } else {
          await prisma.payment.create({
            data: {
              payerName: metadata.payerName ?? customerEmail,
              payerEmail: customerEmail,
              type: toPaymentType(metadata.paymentType),
              amount,
              currency,
              reference,
              provider: "paystack",
              status: "PAID",
            },
          });
        }
      } catch (err) {
        console.error(
          "Failed to record verified payment:",
          err instanceof Error ? err.message : "unknown error",
        );
      }
    }

    return NextResponse.redirect(new URL("/payments?status=success", req.url));
  } catch (err) {
    console.error("Paystack verify failed:", err instanceof Error ? err.message : "unknown error");
    return failedRedirect(req);
  }
}
