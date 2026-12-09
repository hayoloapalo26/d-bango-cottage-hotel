"use client";

import Image from "next/image";
import Link from "next/link";
import { IoArrowForward, IoBookmark } from "react-icons/io5";
import type { ManagedJournalArticle } from "@/lib/journal-store";

interface CategoryInfo {
  readonly slug: string;
  readonly title: string;
}

function resolveArticleImage(image: string): string {
  if (!image) return "/dbango/malang-city.webp";
  if (image.startsWith("/") || image.startsWith("http")) return image;
  return `/dbango/${image}.webp`;
}

export default function JournalSlideshow({
  articles,
  categories,
}: {
  articles: ManagedJournalArticle[];
  categories: readonly CategoryInfo[];
}) {
  if (articles.length === 0) return null;

  const trackArticles = [...articles, ...articles];

  return (
    <div className="journal-marquee-wrap" style={{ overflow: "hidden", width: "100%" }}>
      <div className="journal-marquee-track">
        {trackArticles.map((article, idx) => {
          const categoryTitle =
            categories.find((c) => c.slug === article.category)?.title ??
            article.category;
          return (
            <article
              key={`${article.slug}-${idx}`}
              className="content-card"
              style={{
                flex: "0 0 clamp(280px, 28vw, 380px)",
                minWidth: 0,
              }}
            >
              <Link
                href={`/journal/${article.slug}`}
                className="card-media"
                style={{ position: "relative", display: "block", overflow: "hidden" }}
              >
                <Image
                  src={resolveArticleImage(article.image)}
                  alt={article.imageAlt}
                  width={640}
                  height={420}
                  className="w-full h-full object-cover"
                />
                {article.pinned && (
                  <span
                    style={{
                      position: "absolute",
                      top: "12px",
                      left: "12px",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "4px",
                      padding: "4px 10px",
                      borderRadius: "999px",
                      background: "#dac194",
                      color: "#253a2f",
                      fontSize: "11px",
                      fontWeight: 700,
                      letterSpacing: "0.04em",
                      boxShadow: "0 2px 8px rgba(0,0,0,0.18)",
                    }}
                  >
                    <IoBookmark aria-hidden /> Unggulan
                  </span>
                )}
              </Link>
              <div className="card-body">
                <p className="eyebrow">{categoryTitle}</p>
                <h3>
                  <Link href={`/journal/${article.slug}`}>{article.title}</Link>
                </h3>
                <p>{article.summary}</p>
                <Link href={`/journal/${article.slug}`} className="text-link">
                  Baca artikel <IoArrowForward aria-hidden />
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
