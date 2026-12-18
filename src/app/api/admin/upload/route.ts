import { NextRequest, NextResponse } from "next/server";
import { randomUUID } from "node:crypto";
import { auth } from "../../../../../auth";
import {
  STORAGE_BUCKET,
  ensureBucket,
  getSupabaseAdmin,
  isStorageConfigured,
} from "@/lib/supabase-server";

export const runtime = "nodejs";

const MAX_BYTES = 5 * 1024 * 1024;
const EXT_BY_MIME: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
};

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ message: "Please sign in to upload images." }, { status: 401 });
  }
  if (session.user.role !== "ADMIN") {
    return NextResponse.json({ message: "Admin access is required to upload images." }, { status: 403 });
  }

  if (!isStorageConfigured) {
    return NextResponse.json(
      { message: "Image storage is not configured yet. Add the Supabase keys to .env." },
      { status: 503 },
    );
  }

  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return NextResponse.json({ message: "Invalid upload request." }, { status: 400 });
  }

  const file = form.get("file");
  if (!(file instanceof File) || file.size === 0) {
    return NextResponse.json({ message: "No image file was received." }, { status: 400 });
  }
  const ext = EXT_BY_MIME[file.type];
  if (!ext) {
    return NextResponse.json({ message: "Only JPG, PNG or WebP images are allowed." }, { status: 400 });
  }
  if (file.size > MAX_BYTES) {
    return NextResponse.json({ message: "Image is larger than 5 MB." }, { status: 413 });
  }

  const path = `properties/${new Date().getUTCFullYear()}/${randomUUID()}.${ext}`;

  try {
    await ensureBucket();
    const supabase = getSupabaseAdmin();
    const { error } = await supabase.storage
      .from(STORAGE_BUCKET)
      .upload(path, Buffer.from(await file.arrayBuffer()), {
        contentType: file.type,
        upsert: false,
      });
    if (error) throw new Error(error.message);
    const { data } = supabase.storage.from(STORAGE_BUCKET).getPublicUrl(path);
    return NextResponse.json({ url: data.publicUrl, path });
  } catch (err) {
    console.error("Image upload failed:", err instanceof Error ? err.message : "unknown error");
    return NextResponse.json({ message: "Could not store the image. Please try again." }, { status: 502 });
  }
}
