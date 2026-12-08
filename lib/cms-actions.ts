"use server";

import sharp from "sharp";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { auth } from "@/auth";
import { getEditorField } from "@/lib/cms-fields";
import { writeContent } from "@/lib/cms-store";

export async function saveContent(section: string, key: string, query: string, page: number, data: FormData) {
  if ((await auth())?.user?.role !== "admin") redirect("/admin/login");
  const field = getEditorField(key);
  const params = new URLSearchParams({ section, query, page: String(page) });
  let status = "saved";
  try {
    if (!field) throw new Error("field");
    let value: string | null = null;
    if (data.get("operation") !== "reset") {
      if (field.kind === "image") {
        const image = data.get("image");
        if (!(image instanceof File) || !image.size || image.size > 5 * 1024 * 1024) throw new Error("image");
        const source = sharp(Buffer.from(await image.arrayBuffer()), { limitInputPixels: 30_000_000 });
        const { format, compression } = await source.metadata();
        if (!["jpeg", "png", "webp"].includes(format ?? "") && !(format === "heif" && compression === "av1")) throw new Error("image");
        value = (await source.rotate().resize({ width: 1800, height: 1800, fit: "inside", withoutEnlargement: true }).webp({ quality: 80 }).toBuffer()).toString("base64");
      } else {
        const input = data.get("value");
        if (typeof input !== "string" || input.length > 5000) throw new Error("text");
        value = input.trim();
        if (field.kind === "text" && !value) throw new Error("text");
        if (field.kind === "color" && !/^#[0-9a-f]{6}$/i.test(value)) throw new Error("color");
        if (key === "contact:email" && value && !/^[^\s@?&#]+@[^\s@?&#]+\.[^\s@?&#]+$/.test(value)) throw new Error("email");
        if (key === "contact:whatsapp" && value && !/^\+?[1-9]\d{7,14}$/.test(value.replace(/[ ()-]/g, ""))) throw new Error("phone");
        if (key === "contact:maps" && value && new URL(value).protocol !== "https:") throw new Error("maps");
      }
    }
    await writeContent(key, value);
    revalidatePath("/", "layout");
    revalidatePath("/api/content/image");
  } catch {
    status = "error";
  }
  params.set("status", status);
  redirect("/admin/dashboard?" + params);
}
