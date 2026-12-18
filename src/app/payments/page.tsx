import type { Metadata } from "next";
import { SiteShell } from "@/components/SiteShell";
import { PageBanner } from "@/components/PageBanner";
import { PaymentForm } from "@/components/forms/PaymentForm";
import { siteConfig } from "@/config/site";
import Icon from "@/components/Icon";

export const metadata: Metadata = {
  title: `Online Payment — ${siteConfig.shortName}`,
  description: "Pay your rent and fees online securely via Paystack.",
};

const POINTS = [
  { icon: "lock", title: "Secure", desc: "Payments processed by Paystack with bank-grade security." },
  { icon: "bolt", title: "Instant", desc: "Your payment is confirmed and receipted immediately." },
  { icon: "receipt", title: "Tracked", desc: "Every payment is recorded in your tenant history." },
];

export default async function PaymentsPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const { status } = await searchParams;

  return (
    <SiteShell>
      <PageBanner
        title="Online Payment"
        subtitle="Pay your rent, deposits and fees online — quickly and securely."
        crumbs={[{ label: "Online Payment" }]}
      />

      <section className="py-[60px]">
        <div className="container-brand grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <div className="kicker">Make a Payment</div>
            <h2 className="mt-2 text-[28px] font-black tracking-[-0.5px]">
              Fast, secure online payments
            </h2>
            <p className="mt-3 text-[15px] text-muted">
              No more bank queues or cash handovers. Pay from anywhere and get an instant
              receipt.
            </p>

            <div className="mt-6 space-y-4">
              {POINTS.map((p) => (
                <div key={p.title} className="flex gap-3">
                  <span className="grid h-10 w-10 flex-none place-items-center rounded-[12px] bg-gold/15 text-gold">
                    <Icon name={p.icon} className="h-5 w-5" />
                  </span>
                  <div>
                    <strong className="text-[14px]">{p.title}</strong>
                    <p className="text-[13px] text-muted">{p.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            {status === "success" && (
              <div className="mb-6 flex items-start gap-3 rounded-brand border border-[#d6efe0] bg-[#eefaf3] p-4">
                <span className="grid h-9 w-9 flex-none place-items-center rounded-full bg-[#2cbf70] text-white">
                  <Icon name="check" className="h-5 w-5" />
                </span>
                <div>
                  <strong className="text-[14px]">Payment successful</strong>
                  <p className="text-[13px] text-muted">
                    Your payment was confirmed and a receipt has been sent to your email.
                  </p>
                </div>
              </div>
            )}
            {status === "failed" && (
              <div className="mb-6 rounded-brand border border-[#f1c7cf] bg-[#fdeef0] p-4">
                <strong className="text-[14px] text-[#b02a3d]">Payment not completed</strong>
                <p className="text-[13px] text-muted">
                  The payment was cancelled or could not be verified. No payment was taken —
                  please try again.
                </p>
              </div>
            )}

            <PaymentForm enabled={Boolean(process.env.NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY)} />
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
