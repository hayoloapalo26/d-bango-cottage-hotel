import type { Metadata } from "next";
import { notFound } from "next/navigation";
import JournalList from "@/components/journal-list";
import { PageHeading } from "@/components/site-content";
import { journalCategories } from "@/lib/journal";

type RouteProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: RouteProps): Promise<Metadata> {
  const { slug } = await params;
  const category = journalCategories.find((entry) => entry.slug === slug);
  return category ? { title: category.title, description: category.summary } : {};
}

export default async function JournalCategoryPage({ params }: RouteProps) {
  const { slug } = await params;
  const category = journalCategories.find((entry) => entry.slug === slug);
  if (!category) notFound();
  return (
    <>
      <PageHeading title={category.title} description={category.summary} parent={{ title: "Journal", href: "/journal" }} />
      <JournalList category={slug} />
    </>
  );
}
