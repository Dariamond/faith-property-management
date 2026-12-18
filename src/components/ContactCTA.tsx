import Link from "next/link";
import { whatsappLink, siteConfig } from "@/config/site";

export function ContactCTA({
  heading = "Have a question? Talk to our team.",
  message,
}: {
  heading?: string;
  message?: string;
}) {
  const waMessage =
    message ?? `Hello ${siteConfig.name}, I'd like to speak with an agent.`;

  return (
    <section className="py-[20px]">
      <div className="mx-auto flex w-[92%] max-w-container flex-col items-start justify-between gap-5 rounded-[18px] bg-navy p-[34px] text-white md:flex-row md:items-center md:px-[42px]">
        <div>
          <h3 className="text-[23px] font-black">{heading}</h3>
          <p className="mt-1 text-[13px] text-[#c5d0d7]">
            Reach us on WhatsApp, send a message through our contact form, or email {" "}
            <a href={`mailto:${siteConfig.supportEmail}`} className="text-gold">
              {siteConfig.supportEmail}
            </a>
            .
          </p>
        </div>
        <div className="flex flex-none flex-col gap-3 sm:flex-row">
          <Link href="/contact" className="btn btn-outline whitespace-nowrap">
            Send a message
          </Link>
          <a
            href={whatsappLink(waMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-gold whitespace-nowrap"
          >
            Chat on WhatsApp →
          </a>
        </div>
      </div>
    </section>
  );
}
