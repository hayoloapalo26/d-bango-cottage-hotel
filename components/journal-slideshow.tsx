"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { IoArrowBack, IoArrowForward, IoBookmark } from "react-icons/io5";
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
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = articles.length;

  useEffect(() => {
    if (paused || total <= 1) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % total);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [paused, total]);

  if (total === 0) return null;

  const visibleCount = Math.min(3, total);
  const visibleArticles = Array.from({ length: visibleCount }, (_, offset) => {
    return articles[(index + offset) % total];
  });

  const prev = () => setIndex((i) => (i - 1 + total) % total);
  const next = () => setIndex((i) => (i + 1) % total);

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      style={{ position: "relative" }}
    >
      <div className="card-grid">
        {visibleArticles.map((article) => {
          const categoryTitle =
            categories.find((c) => c.slug === article.category)?.title ??
            article.category;
          return (
            <article key={article.slug} className="content-card">
              <Link href={`/journal/${article.slug}`} className="card-media" style={{ position: "relative", display: "block", overflow: "hidden" }}>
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

      {total > 1 && (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginTop: "1.5rem",
            gap: "1rem",
          }}
        >
          <div style={{ display: "flex", gap: "6px", alignItems: "center" }}>
            {articles.map((a, i) => (
              <button
                key={a.slug}
                type="button"
                aria-label={`Slide ${i + 1}: ${a.title}`}
                onClick={() => setIndex(i)}
                style={{
                  width: i === index ? "28px" : "10px",
                  height: "10px",
                  borderRadius: "999px",
                  border: "none",
                  cursor: "pointer",
                  transition: "all 0.25s ease",
                  background: i === index ? "var(--site-dark, #253a2f)" : "#c5cec2",
                }}
              />
            ))}
          </div>
          <div style={{ display: "flex", gap: "8px" }}>
            <button
              type="button"
              onClick={prev}
              aria-label="Slide sebelumnya"
              className="button button-outline"
              style={{ minHeight: "40px", padding: "0.5rem 0.85rem" }}
            >
              <IoArrowBack aria-hidden />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Slide berikutnya"
              className="button button-outline"
              style={{ minHeight: "40px", padding: "0.5rem 0.85rem" }}
            >
              <IoArrowForward aria-hidden />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
