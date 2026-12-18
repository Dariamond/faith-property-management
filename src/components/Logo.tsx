import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/config/site";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label={siteConfig.name}
      className={`flex items-center gap-[10px] font-black leading-none tracking-[.2px] ${className}`}
    >
      <Image
        src={siteConfig.logo}
        alt={`${siteConfig.name} logo`}
        width={44}
        height={44}
        className="h-11 w-11 rounded-full object-contain"
        priority
      />
      <span className="flex flex-col">
        <span className="text-[15px]">Faith Property</span>
        <small className="text-[9px] tracking-[2.5px] text-[#aebbc5]">
          MANAGEMENT INTERNATIONAL
        </small>
      </span>
    </Link>
  );
}
