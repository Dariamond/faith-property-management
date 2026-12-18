import "server-only";
import { PaymentType } from "@prisma/client";

/**
 * Server-only Paystack helpers. Never import this from a client component.
 *
 * Amounts on the Paystack API are subunits (cents for USD): initialize sends
 * `amount * 100` and the verify response reports the same subunit amount, so
 * callers divide by 100 again before storing a Payment row.
 */
export const PAYSTACK_API = "https://api.paystack.co";

export const isPaystackConfigured = Boolean(process.env.PAYSTACK_SECRET_KEY);

export function paystackSecret(): string {
  return process.env.PAYSTACK_SECRET_KEY ?? "";
}

/** Maps the PaymentForm option labels to the Prisma PaymentType enums. */
export function toPaymentType(label: string | undefined): PaymentType {
  switch (label) {
    case "Rent":
      return PaymentType.RENT;
    case "Security Deposit":
      return PaymentType.DEPOSIT;
    case "Service Charge":
      return PaymentType.SERVICE_CHARGE;
    case "Application Fee":
      return PaymentType.APPLICATION_FEE;
    default:
      return PaymentType.OTHER;
  }
}
