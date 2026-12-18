"use client";

import { useState } from "react";

export function SearchBox() {
  const [location, setLocation] = useState("");
  const [type, setType] = useState("");
  const [price, setPrice] = useState("");

  function onSearch() {
    const params = new URLSearchParams();
    if (location) params.set("location", location);
    if (type) params.set("type", type);
    if (price) params.set("price", price);
    // Phase 2: route to a full /properties results page with these filters.
    const target = document.getElementById("properties");
    target?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <div className="w-full rounded-[16px] bg-white p-[14px] text-ink shadow-brand">
      <div className="grid grid-cols-1 gap-[10px] sm:grid-cols-2 lg:grid-cols-[1.1fr_1fr_1fr_auto]">
        <Field label="Location">
          <select value={location} onChange={(e) => setLocation(e.target.value)}>
            <option value="">e.g. Chicago, Naperville, Evanston</option>
            <option>Lincoln Park, Chicago</option>
            <option>River North, Chicago</option>
            <option>Naperville, IL</option>
            <option>The Loop, Chicago</option>
            <option>Port Harcourt</option>
          </select>
        </Field>

        <Field label="Property Type">
          <select value={type} onChange={(e) => setType(e.target.value)}>
            <option value="">Any Type</option>
            <option>House</option>
            <option>Apartment</option>
            <option>Land</option>
            <option>Commercial</option>
          </select>
        </Field>

        <Field label="Price Range">
          <select value={price} onChange={(e) => setPrice(e.target.value)}>
            <option value="">Any Price</option>
            <option>Under $200k</option>
            <option>$200k – $600k</option>
            <option>$600k+</option>
          </select>
        </Field>

        <button className="btn btn-gold sm:col-span-2 lg:col-span-1" onClick={onSearch}>
          ⌕ Search
        </button>
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="rounded-[11px] border border-[#e2e7eb] px-[13px] py-[10px]">
      <label className="mb-[2px] block text-[10px] text-[#83909a]">{label}</label>
      <div className="[&>select]:w-full [&>select]:border-0 [&>select]:bg-white [&>select]:font-bold [&>select]:text-ink [&>select]:outline-none">
        {children}
      </div>
    </div>
  );
}
