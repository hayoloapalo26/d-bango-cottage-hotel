import "server-only";
import { cache } from "react";
import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import { randomUUID } from "node:crypto";
import { join } from "node:path";
import { prisma } from "@/lib/prisma";

const directory = process.env.DBANGO_CMS_DIR || join(process.cwd(), ".dbango");
const filename = join(directory, "content.json");
const hasDatabase = () => Boolean(process.env.POSTGRES_PRISMA_URL?.trim());
const localEnabled = () => process.env.NODE_ENV !== "production" || process.env.DBANGO_CMS_LOCAL === "1";
export const cmsWritable = () => hasDatabase() || localEnabled();

async function readLocal(): Promise<Record<string, string>> {
  try {
    return JSON.parse(await readFile(filename, "utf8"));
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return {};
    throw error;
  }
}

export async function readContent(): Promise<Record<string, string>> {
  if (hasDatabase()) {
    const [entries, images] = await Promise.all([
      prisma.siteContent.findMany({ where: { NOT: [{ key: { startsWith: "image:" } }, { key: { startsWith: "room-image:" } }] }, select: { key: true, value: true } }),
      prisma.siteContent.findMany({ where: { key: { startsWith: "image:" } }, select: { key: true } }),
    ]);
    return Object.fromEntries([...entries.map(({ key, value }) => [key, value]), ...images.map(({ key }) => [key, "1"])]);
  }
  return localEnabled() ? Object.fromEntries(Object.entries(await readLocal()).map(([key, value]) => [key, key.startsWith("image:") ? "1" : value])) : {};
}

export async function getImageContent(key: string) {
  if (hasDatabase()) return (await prisma.siteContent.findUnique({ where: { key }, select: { value: true } }))?.value;
  return localEnabled() ? (await readLocal())[key] : undefined;
}

export const getContent = cache(async () => {
  try {
    return await readContent();
  } catch (error) {
    console.error("Gagal membaca konten situs", error);
    return {};
  }
});

let localWrites: Promise<void> = Promise.resolve();

export async function writeContent(key: string, value: string | null) {
  if (hasDatabase()) {
    if (value === null) {
      await prisma.siteContent.deleteMany({ where: { key } });
    } else {
      await prisma.siteContent.upsert({ where: { key }, create: { key, value }, update: { value } });
    }
    return;
  }
  if (!localEnabled()) throw new Error("Penyimpanan konten belum diaktifkan.");
  const write = localWrites.then(async () => {
    const content = await readLocal();
    if (value === null) delete content[key];
    else content[key] = value;
    await mkdir(directory, { recursive: true });
    const temporary = join(directory, randomUUID() + ".tmp");
    await writeFile(temporary, JSON.stringify(content), { flag: "wx" });
    await rename(temporary, filename);
  });
  localWrites = write.catch(() => {});
  await write;
}
