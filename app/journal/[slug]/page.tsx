import { CmsText } from "@/components/editable-content";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { IoArrowForward } from "react-icons/io5";
import { PageHeading, SitePhoto } from "@/components/site-content";
import { journalCategories } from "@/lib/journal";
import { getJournalArticleBySlug } from "@/lib/journal-store";

type RouteProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: RouteProps): Promise<Metadata> {
  const { slug } = await params;
  const article = await getJournalArticleBySlug(slug);
  return article ? { title: article.title, description: article.summary } : {};
}

export default async function JournalArticlePage({ params }: RouteProps) {
  const { slug } = await params;
  const article = await getJournalArticleBySlug(slug);
  if (!article) notFound();
  const category = journalCategories.find((entry) => entry.slug === article.category);
  return (
    <>
      <PageHeading title={article.title} description={article.summary} parent={{ title: "Journal", href: "/journal" }} />
      <article className="site-container site-section article-layout">
        <SitePhoto image={article.image} imageAlt={article.imageAlt} priority sizes="(max-width: 740px) 100vw, 940px" />
        <div className="article-body">
          {article.sections.map(({ title, paragraphs }) => (
            <section key={title}>
              <h2><CmsText value={title} /></h2>
              {paragraphs.map((paragraph) => <p key={paragraph}><CmsText value={paragraph} /></p>)}
            </section>
          ))}
          {article.sources.length > 0 && (
            <aside className="article-sources">
              <h3><CmsText value={"Referensi bacaan"} /></h3>
              <ul>{article.sources.map(({ href, label }) => <li key={href}><a href={href}><CmsText value={label} /></a></li>)}</ul>
            </aside>
          )}
          <Link className="text-link" href={`/journal/category/${article.category}`}><CmsText value={"Baca rubrik"} /> {category && <CmsText value={category.title} />} <IoArrowForward aria-hidden /></Link>
        </div>
      </article>
    </>
  );
}
