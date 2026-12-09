import { journalArticles, journalCategories } from "@/lib/journal";
import { getContent, readContent, writeContent } from "@/lib/cms-store";

export type JournalArticle = (typeof journalArticles)[number];

export interface ManagedJournalArticle extends JournalArticle {
  pinned?: boolean;
  custom?: boolean;
}

export const CUSTOM_ARTICLES_KEY = "journal:custom_articles";
export const PINNED_SLUGS_KEY = "journal:pinned_slugs";

function parseJsonArray<T>(raw: string | undefined, fallback: T[]): T[] {
  if (!raw) return fallback;
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as T[]) : fallback;
  } catch {
    return fallback;
  }
}

export async function getAllJournalArticles(useFresh = false): Promise<ManagedJournalArticle[]> {
  const content = useFresh ? await readContent().catch(() => ({} as Record<string, string>)) : await getContent().catch(() => ({} as Record<string, string>));
  const customArticles = parseJsonArray<JournalArticle>(content[CUSTOM_ARTICLES_KEY], []);
  const pinnedSlugs = new Set(parseJsonArray<string>(content[PINNED_SLUGS_KEY], []));

  const combined: ManagedJournalArticle[] = [
    ...customArticles.map((a) => ({
      ...a,
      custom: true,
      pinned: pinnedSlugs.has(a.slug),
    })),
    ...journalArticles.map((a) => ({
      ...a,
      custom: false,
      pinned: pinnedSlugs.has(a.slug),
    })),
  ];

  // Pinned articles always appear first
  return combined.sort((a, b) => Number(Boolean(b.pinned)) - Number(Boolean(a.pinned)));
}

export async function getJournalArticleBySlug(slug: string): Promise<ManagedJournalArticle | undefined> {
  const all = await getAllJournalArticles();
  return all.find((item) => item.slug === slug);
}

export async function getJournalArticlesByCategory(categorySlug: string): Promise<ManagedJournalArticle[]> {
  const all = await getAllJournalArticles();
  return all.filter((item) => item.category === categorySlug);
}

export async function saveCustomArticles(articles: JournalArticle[]) {
  await writeContent(CUSTOM_ARTICLES_KEY, JSON.stringify(articles));
}

export async function savePinnedSlugs(slugs: string[]) {
  await writeContent(PINNED_SLUGS_KEY, JSON.stringify(Array.from(new Set(slugs))));
}

export function isValidCategory(slug: string) {
  return journalCategories.some((c) => c.slug === slug);
}
