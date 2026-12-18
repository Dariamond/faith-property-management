"use client";

import { deleteProperty } from "@/app/admin/properties/actions";

export function DeletePropertyButton({ id, title }: { id: string; title: string }) {
  return (
    <form
      action={deleteProperty.bind(null, id)}
      onSubmit={(e) => {
        if (!confirm(`Delete "${title}"? This cannot be undone.`)) {
          e.preventDefault();
        }
      }}
    >
      <button
        type="submit"
        className="rounded-[8px] border border-[#f1c7cf] px-3 py-1 text-[12px] font-bold text-[#b02a3d] hover:bg-[#fdeef0]"
      >
        Delete
      </button>
    </form>
  );
}
