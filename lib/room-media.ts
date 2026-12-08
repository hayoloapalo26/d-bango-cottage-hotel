import "server-only";
import { randomUUID } from "node:crypto";
import sharp from "sharp";
import { prisma } from "@/lib/prisma";

const pathPrefix = "/api/content/room-image/";

export function roomImageKey(url: string) {
  if (!url.startsWith(pathPrefix)) return null;
  const id = url.slice(pathPrefix.length);
  return /^[a-f\d]{8}(?:-[a-f\d]{4}){3}-[a-f\d]{12}$/.test(id) ? "room-image:" + id : null;
}

export async function uploadRoomImage(file: File) {
  const picture = sharp(Buffer.from(await file.arrayBuffer()), { limitInputPixels: 30_000_000 });
  const metadata = await picture.metadata();
  if (!["jpeg", "png", "webp"].includes(metadata.format ?? "") && !(metadata.format === "heif" && metadata.compression === "av1")) {
    throw new Error("Format foto tidak didukung.");
  }
  const url = pathPrefix + randomUUID();
  const value = await picture.rotate().resize({ width: 1800, height: 1800, fit: "inside", withoutEnlargement: true }).webp({ quality: 80 }).toBuffer();
  await prisma.siteContent.create({ data: { key: roomImageKey(url)!, value: value.toString("base64") } });
  return url;
}

export async function deleteUnusedRoomImage(url: string) {
  const key = roomImageKey(url);
  if (key && !await prisma.room.findFirst({ where: { image: url }, select: { id: true } })) {
    await prisma.siteContent.deleteMany({ where: { key } });
  }
}
