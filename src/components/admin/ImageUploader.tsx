"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Icon from "@/components/Icon";

const MAX_IMAGES = 12;
const MAX_BYTES = 5 * 1024 * 1024;
const MAX_DIMENSION = 1600;
const QUALITY = 0.82;
const CONCURRENCY = 3;
const ACCEPT = "image/jpeg,image/png,image/webp";

type Item = {
  id: string;
  url?: string; // set once uploaded (or for existing images)
  preview?: string; // local object URL while uploading
  status: "done" | "uploading" | "error";
  error?: string;
  name: string;
};

let counter = 0;
const newId = () => `img-${Date.now()}-${counter++}`;

/** Resize to MAX_DIMENSION and re-encode. Falls back to the original file on failure. */
async function compress(file: File): Promise<File> {
  try {
    const bitmap = await createImageBitmap(file);
    const scale = Math.min(1, MAX_DIMENSION / Math.max(bitmap.width, bitmap.height));
    const w = Math.max(1, Math.round(bitmap.width * scale));
    const h = Math.max(1, Math.round(bitmap.height * scale));
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d");
    if (!ctx) return file;
    ctx.drawImage(bitmap, 0, 0, w, h);
    bitmap.close?.();
    const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob(resolve, "image/webp", QUALITY),
    );
    if (!blob || (blob.type !== "image/webp" && blob.type !== "image/jpeg")) return file;
    const ext = blob.type === "image/webp" ? "webp" : "jpg";
    const base = file.name.replace(/\.[^.]+$/, "") || "photo";
    return new File([blob], `${base}.${ext}`, { type: blob.type });
  } catch {
    return file;
  }
}

async function uploadOne(file: File): Promise<string> {
  const body = new FormData();
  body.append("file", file);
  const res = await fetch("/api/admin/upload", {
    method: "POST",
    body,
    credentials: "include",
  });
  let data: { url?: string; message?: string } = {};
  try {
    data = await res.json();
  } catch {
    /* non-JSON response */
  }
  if (!res.ok || !data.url) throw new Error(data.message || `Upload failed (${res.status}).`);
  return data.url;
}

export function ImageUploader({ initial = [] }: { initial?: string[] }) {
  const [items, setItems] = useState<Item[]>(() =>
    initial.slice(0, MAX_IMAGES).map((url) => ({ id: newId(), url, status: "done", name: "Photo" })),
  );
  const [dragging, setDragging] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef(items);
  useEffect(() => {
    itemsRef.current = items;
  }, [items]);
  const queue = useRef<{ id: string; file: File }[]>([]);
  const active = useRef(0);

  const busy = items.some((i) => i.status === "uploading");
  const urls = items.filter((i) => i.status === "done" && i.url).map((i) => i.url as string);

  const patch = useCallback((id: string, change: Partial<Item>) => {
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, ...change } : i)));
  }, []);

  // Block form submission (and disable the submit button) while uploads run.
  useEffect(() => {
    const form = rootRef.current?.closest("form");
    if (!form) return;
    const onSubmit = (e: Event) => {
      if (itemsRef.current.some((i) => i.status === "uploading")) {
        e.preventDefault();
        setNotice("Photos are still uploading. Please wait a moment, then save.");
      }
    };
    form.addEventListener("submit", onSubmit);
    return () => form.removeEventListener("submit", onSubmit);
  }, []);

  useEffect(() => {
    const btn = rootRef.current
      ?.closest("form")
      ?.querySelector<HTMLButtonElement>('button[type="submit"]');
    if (!btn) return;
    btn.disabled = busy;
    btn.setAttribute("aria-busy", String(busy));
    btn.classList.toggle("opacity-60", busy);
    btn.classList.toggle("cursor-not-allowed", busy);
  }, [busy]);

  const pump = () => {
    while (active.current < CONCURRENCY && queue.current.length > 0) {
      const job = queue.current.shift()!;
      active.current++;
      (async () => {
        try {
          const file = await compress(job.file);
          if (file.size > MAX_BYTES) throw new Error("Image is larger than 5 MB.");
          if (!ACCEPT.split(",").includes(file.type)) throw new Error("Only JPG, PNG or WebP images are allowed.");
          const url = await uploadOne(file);
          patch(job.id, { url, status: "done", error: undefined });
        } catch (err) {
          patch(job.id, {
            status: "error",
            error: err instanceof Error ? err.message : "Upload failed.",
          });
        } finally {
          active.current--;
          if (active.current === 0 && queue.current.length === 0) setNotice(null);
          pump();
        }
      })();
    }
  };

  const addFiles = (list: FileList | File[]) => {
      const files = Array.from(list);
      if (files.length === 0) return;
      const room = MAX_IMAGES - itemsRef.current.length;
      if (room <= 0) {
        setNotice(`You can add up to ${MAX_IMAGES} photos per property.`);
        return;
      }
      const accepted: Item[] = [];
      const skipped: string[] = [];
      for (const file of files) {
        if (!ACCEPT.split(",").includes(file.type)) {
          skipped.push(`${file.name} (not JPG, PNG or WebP)`);
          continue;
        }
        if (accepted.length >= room) {
          skipped.push(`${file.name} (limit of ${MAX_IMAGES} reached)`);
          continue;
        }
        const id = newId();
        accepted.push({ id, status: "uploading", name: file.name, preview: URL.createObjectURL(file) });
        queue.current.push({ id, file });
      }
      setNotice(skipped.length ? `Skipped: ${skipped.join(", ")}` : null);
      if (accepted.length) {
        setItems((prev) => [...prev, ...accepted]);
        pump();
      }
  };

  // Revoke local previews on unmount.
  useEffect(
    () => () => {
      itemsRef.current.forEach((i) => i.preview && URL.revokeObjectURL(i.preview));
    },
    [],
  );

  const remove = (id: string) => {
    queue.current = queue.current.filter((j) => j.id !== id);
    setItems((prev) => prev.filter((i) => i.id !== id));
  };

  const move = (index: number, to: number) => {
    setItems((prev) => {
      if (to < 0 || to >= prev.length) return prev;
      const next = [...prev];
      const [it] = next.splice(index, 1);
      next.splice(to, 0, it);
      return next;
    });
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    addFiles(e.dataTransfer.files);
  };

  const full = items.length >= MAX_IMAGES;

  return (
    <div ref={rootRef}>
      <div className="mb-2 flex items-center justify-between">
        <span id="images-label" className="text-[13px] font-bold text-ink">
          Photos
        </span>
        <span className="text-xs font-semibold text-muted" aria-live="polite">
          {items.length} / {MAX_IMAGES}
        </span>
      </div>

      <input type="hidden" name="images" value={urls.join("\n")} />

      <div
        role="button"
        tabIndex={0}
        aria-labelledby="images-label"
        aria-disabled={full}
        onClick={() => !full && inputRef.current?.click()}
        onKeyDown={(e) => {
          if ((e.key === "Enter" || e.key === " ") && !full) {
            e.preventDefault();
            inputRef.current?.click();
          }
        }}
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={onDrop}
        className={`cursor-pointer rounded-brand border-2 border-dashed px-4 py-8 text-center transition ${
          dragging ? "border-gold bg-gold/10" : "border-[#dfe5ea] bg-mist hover:border-gold"
        } ${full ? "cursor-not-allowed opacity-60" : ""}`}
      >
        <div className="text-2xl text-gold" aria-hidden="true"><Icon name="camera" className="h-8 w-8" /></div>
        <p className="mt-1 text-sm font-bold text-navy">Drag &amp; drop photos here, or click to browse</p>
        <p className="mt-1 text-xs text-muted">
          JPG, PNG or WebP. Add several angles: front, sides, kitchen, bedrooms. Photos are resized automatically.
        </p>
        <input
          ref={inputRef}
          type="file"
          multiple
          accept={ACCEPT}
          className="hidden"
          aria-label="Choose property photos"
          onChange={(e) => {
            if (e.target.files) addFiles(e.target.files);
            e.target.value = "";
          }}
        />
      </div>

      {notice && (
        <p role="status" className="mt-2 text-xs font-semibold text-[#b45309]">
          {notice}
        </p>
      )}
      {busy && (
        <p role="status" className="mt-2 text-xs font-semibold text-navy">
          Uploading… you can save once all photos finish.
        </p>
      )}

      {items.length > 0 && (
        <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
          {items.map((item, index) => {
            const src = item.url ?? item.preview;
            return (
              <li key={item.id} className="overflow-hidden rounded-[10px] border border-[#dfe5ea] bg-white">
                <div className="relative aspect-[4/3] bg-mist">
                  {src && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={src}
                      alt={`Property photo ${index + 1}`}
                      className={`h-full w-full object-cover ${item.status !== "done" ? "opacity-50" : ""}`}
                    />
                  )}
                  {index === 0 && item.status === "done" && (
                    <span className="absolute left-2 top-2 rounded-[6px] bg-gold px-2 py-[2px] text-[10px] font-black text-navy">
                      Cover
                    </span>
                  )}
                  {item.status === "uploading" && (
                    <span className="absolute inset-0 grid place-items-center" role="status">
                      <span className="h-6 w-6 animate-spin rounded-full border-2 border-navy border-t-transparent" />
                      <span className="sr-only">Uploading {item.name}</span>
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => remove(item.id)}
                    aria-label={`Remove photo ${index + 1}`}
                    className="absolute right-2 top-2 grid h-6 w-6 place-items-center rounded-full bg-white/90 text-sm font-black text-[#d7445b]"
                  >
                    <Icon name="close" className="h-4 w-4" />
                  </button>
                </div>
                {item.status === "error" ? (
                  <p className="p-2 text-[11px] font-semibold text-[#d7445b]">{item.error}</p>
                ) : (
                  <div className="flex items-center justify-between gap-1 p-2">
                    <button
                      type="button"
                      onClick={() => move(index, index - 1)}
                      disabled={index === 0}
                      aria-label={`Move photo ${index + 1} left`}
                      className="rounded px-2 py-1 text-xs font-bold text-navy disabled:opacity-30"
                    >
                      ←
                    </button>
                    {index > 0 && item.status === "done" ? (
                      <button
                        type="button"
                        onClick={() => move(index, 0)}
                        className="text-[11px] font-bold text-navy underline"
                      >
                        Make cover
                      </button>
                    ) : (
                      <span />
                    )}
                    <button
                      type="button"
                      onClick={() => move(index, index + 1)}
                      disabled={index === items.length - 1}
                      aria-label={`Move photo ${index + 1} right`}
                      className="rounded px-2 py-1 text-xs font-bold text-navy disabled:opacity-30"
                    >
                      →
                    </button>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
