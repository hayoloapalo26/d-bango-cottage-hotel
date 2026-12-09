"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { readContent } from "@/lib/cms-store";
import {
  CUSTOM_ARTICLES_KEY,
  PINNED_SLUGS_KEY,
  isValidCategory,
  saveCustomArticles,
  savePinnedSlugs,
  type JournalArticle,
} from "@/lib/journal-store";

async function requireAdmin() {
  const session = await auth();
  if (!session?.user || session.user.role !== "admin") {
    redirect("/admin/login");
  }
}

function slugify(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .slice(0, 60);
}

export async function createJournalArticle(formData: FormData) {
  await requireAdmin();
  const title = String(formData.get("title") ?? "").trim();
  const category = String(formData.get("category") ?? "history").trim();
  const summary = String(formData.get("summary") ?? "").trim();
  const bodyText = String(formData.get("content") ?? "").trim();
  const image = String(formData.get("image") ?? "").trim() || "/dbango/malang-city.webp";
  const pinned = formData.get("pinned") === "on";

  if (!title || !summary || !bodyText || !isValidCategory(category)) {
    redirect("/admin/journal?status=error");
  }

  const content = await readContent().catch(() => ({} as Record<string, string>));
  let existing: JournalArticle[] = [];
  try {
    const parsed = JSON.parse(content[CUSTOM_ARTICLES_KEY] ?? "[]");
    if (Array.isArray(parsed)) existing = parsed;
  } catch {
    existing = [];
  }

  const baseSlug = slugify(title) || "artikel";
  const slug = `${baseSlug}-${Date.now().toString(36)}`;
  const paragraphs = bodyText
    .split(/\r?\n\s*\r?\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  const newArticle: JournalArticle = {
    slug,
    category: category as JournalArticle["category"],
    title,
    summary,
    image,
    imageAlt: title,
    sections: [
      {
        title,
        paragraphs: paragraphs.length > 0 ? paragraphs : [summary],
      },
    ],
    sources: [],
  };

  await saveCustomArticles([newArticle, ...existing]);

  if (pinned) {
    let pinnedSlugs: string[] = [];
    try {
      const parsed = JSON.parse(content[PINNED_SLUGS_KEY] ?? "[]");
      if (Array.isArray(parsed)) pinnedSlugs = parsed;
    } catch {
      pinnedSlugs = [];
    }
    await savePinnedSlugs([slug, ...pinnedSlugs]);
  }

  revalidatePath("/");
  revalidatePath("/journal");
  revalidatePath("/admin/journal");
  redirect("/admin/journal?status=saved");
}

export async function togglePinJournalArticle(slug: string) {
  await requireAdmin();
  const content = await readContent().catch(() => ({} as Record<string, string>));
  let pinnedSlugs: string[] = [];
  try {
    const parsed = JSON.parse(content[PINNED_SLUGS_KEY] ?? "[]");
    if (Array.isArray(parsed)) pinnedSlugs = parsed;
  } catch {
    pinnedSlugs = [];
  }

  const exists = pinnedSlugs.includes(slug);
  const next = exists
    ? pinnedSlugs.filter((item) => item !== slug)
    : [slug, ...pinnedSlugs];

  await savePinnedSlugs(next);
  revalidatePath("/");
  revalidatePath("/journal");
  revalidatePath("/admin/journal");
}

export async function deleteJournalArticle(slug: string) {
  await requireAdmin();
  const content = await readContent().catch(() => ({} as Record<string, string>));
  let existing: JournalArticle[] = [];
  try {
    const parsed = JSON.parse(content[CUSTOM_ARTICLES_KEY] ?? "[]");
    if (Array.isArray(parsed)) existing = parsed;
  } catch {
    existing = [];
  }

  await saveCustomArticles(existing.filter((item) => item.slug !== slug));

  let pinnedSlugs: string[] = [];
  try {
    const parsed = JSON.parse(content[PINNED_SLUGS_KEY] ?? "[]");
    if (Array.isArray(parsed)) pinnedSlugs = parsed;
  } catch {
    pinnedSlugs = [];
  }
  await savePinnedSlugs(pinnedSlugs.filter((item) => item !== slug));

  revalidatePath("/");
  revalidatePath("/journal");
  revalidatePath("/admin/journal");
}
