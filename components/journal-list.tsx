import { CmsText } from "@/components/editable-content";
import Link from "next/link";
import { ContentCard } from "@/components/site-content";
import { journalArticles, journalCategories } from "@/lib/journal";

export default function JournalList({ category }: { category?: string }) {
  const articles = journalArticles.filter((article) => !category || article.category === category);
  return (
    <section className="site-container site-section" aria-label="Artikel Journal">
      <nav className="topic-links" aria-label="Rubrik Journal">
        <Link href="/journal" aria-current={category ? undefined : "page"}><CmsText value={"Semua artikel"} /></Link>
        {journalCategories.map(({ slug, title }) => (
          <Link key={slug} href={`/journal/category/${slug}`} aria-current={category === slug ? "page" : undefined}><CmsText value={title} /></Link>
        ))}
      </nav>
      <div className="card-grid">
        {articles.map((article) => <ContentCard key={article.slug} {...article} href={`/journal/${article.slug}`} label={journalCategories.find(({ slug }) => slug === article.category)?.title} action="Baca artikel" />)}
      </div>
    </section>
  );
}
