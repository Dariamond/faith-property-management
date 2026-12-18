"use client";

import { useState } from "react";
import Link from "next/link";
import Icon from "@/components/Icon";
import type { PropertyView } from "@/lib/properties";
import { whatsappPropertyLink } from "@/config/site";

export function PropertyCard({ property }: { property: PropertyView }) {
  const [liked, setLiked] = useState(false);

  const tagColor = property.listing === "For Rent" ? "bg-[#1d6fe0]" : "bg-[#2cbf70]";

  return (
    <article className="overflow-hidden rounded-brand border border-[#edf0f2] bg-white shadow-card transition hover:-translate-y-[5px] hover:shadow-brand">
      <div
        className="relative h-[190px] bg-cover bg-center"
        style={{ backgroundImage: `url('${property.image}')` }}
      >
        <Link
          href={`/properties/${property.slug}`}
          aria-label={`View ${property.title}`}
          className="absolute inset-0"
        />
        <span
          className={`pointer-events-none absolute left-3 top-3 rounded-[7px] px-[9px] py-[5px] text-[10px] font-black text-white ${tagColor}`}
        >
          {property.listing}
        </span>
        <button
          type="button"
          aria-label={liked ? "Remove from favourites" : "Add to favourites"}
          aria-pressed={liked}
          onClick={() => setLiked((v) => !v)}
          className={`absolute right-3 top-3 grid h-[34px] w-[34px] place-items-center rounded-full bg-white/90 text-[17px] ${
            liked ? "text-[#d7445b]" : "text-[#64727d]"
          }`}
        >
          {liked ? "♥" : "♡"}
        </button>
        {property.images.length > 1 && (
          <span className="pointer-events-none absolute bottom-3 left-3 rounded-[7px] bg-navy/80 px-2 py-[4px] text-[11px] font-bold text-white">
            📷 {property.images.length}
          </span>
        )}
      </div>

      <div className="p-[17px]">
        <Link href={`/properties/${property.slug}`} className="block hover:text-gold-dark">
          <div className="mb-1 text-[20px] font-black">{property.price}</div>
          <div className="mb-[2px] text-xs text-[#657580]">{property.title}</div>
          <div className="mb-[11px] flex items-center gap-1 text-xs text-[#657580]"><Icon name="pin" className="h-3.5 w-3.5" /> {property.location}</div>
        </Link>

        <div className="flex gap-3 border-t border-[#edf0f2] pt-3 text-[11px] text-[#73818a]">
          {property.beds != null && (
            <span>
              <b className="text-[#273846]">{property.beds}</b> Beds
            </span>
          )}
          {property.baths != null && (
            <span>
              <b className="text-[#273846]">{property.baths}</b> Baths
            </span>
          )}
          <span>
            <b className="text-[#273846]">{property.area}</b>
          </span>
        </div>

        <a
          href={whatsappPropertyLink(property.title, property.price)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 flex w-full items-center justify-center gap-2 rounded-[10px] bg-[#25D366] px-3 py-[10px] text-xs font-extrabold text-white transition hover:brightness-95"
        >
          <WhatsAppIcon /> Contact on WhatsApp
        </a>
      </div>
    </article>
  );
}

function WhatsAppIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.87 9.87 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 18.13h-.01a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.11.82.83-3.04-.2-.31a8.22 8.22 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.24-8.23 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.82c0 4.54-3.69 8.23-8.23 8.23Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.14.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.57.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.28Z" />
    </svg>
  );
}
