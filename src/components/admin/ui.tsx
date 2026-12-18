import Link from "next/link";
import React from "react";

export function AdminPageHeader({
  title,
  subtitle,
  action,
}: {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
      <div>
        <h1 className="text-[26px] font-black tracking-[-0.5px]">{title}</h1>
        {subtitle && <p className="mt-1 text-sm text-muted">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

export function StatCard({
  label,
  value,
  href,
  accent = false,
}: {
  label: string;
  value: number | string;
  href?: string;
  accent?: boolean;
}) {
  const body = (
    <div
      className={`rounded-brand border p-5 shadow-card transition ${
        accent ? "border-gold/40 bg-gold/10" : "border-[#edf0f2] bg-white"
      } ${href ? "hover:-translate-y-0.5 hover:shadow-brand" : ""}`}
    >
      <div className="text-[28px] font-black">{value}</div>
      <div className="mt-1 text-[12px] font-semibold uppercase tracking-wide text-muted">
        {label}
      </div>
    </div>
  );
  return href ? <Link href={href}>{body}</Link> : body;
}

export function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`rounded-brand border border-[#edf0f2] bg-white shadow-card ${className}`}>
      {children}
    </div>
  );
}

export function EmptyState({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-brand border border-dashed border-[#d7dde2] bg-white p-10 text-center text-sm text-muted">
      {children}
    </div>
  );
}

export function Badge({ tone, children }: { tone: "green" | "amber" | "red" | "blue" | "gray"; children: React.ReactNode }) {
  const tones: Record<string, string> = {
    green: "bg-[#e6f7ee] text-[#1a7f4b]",
    amber: "bg-[#fdf1dc] text-[#9a6b11]",
    red: "bg-[#fdeaed] text-[#b02a3d]",
    blue: "bg-[#e7f0fd] text-[#1d5fc0]",
    gray: "bg-[#eef1f3] text-[#5a6b77]",
  };
  return (
    <span className={`inline-block rounded-full px-[10px] py-[3px] text-[11px] font-bold ${tones[tone]}`}>
      {children}
    </span>
  );
}

export function DbNotice() {
  return (
    <div className="mb-6 rounded-brand border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">
      <strong>Database not connected.</strong> Set <code>DATABASE_URL</code> and{" "}
      <code>DIRECT_URL</code> in <code>.env</code>, then run{" "}
      <code>npm run db:migrate</code> and <code>npm run db:seed</code>. Live data and
      management actions activate once the database is connected.
    </div>
  );
}
