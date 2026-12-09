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
  const [perView, setPerView] = useState(3);
  const total = articles.length;

  useEffect(() => {
    const updatePerView = () => {
      if (window.innerWidth < 640) setPerView(1);
      else if (window.innerWidth < 1024) setPerView(2);
      else setPerView(3);
    };
    updatePerView();
    window.addEventListener("resize", updatePerView);
    return () => window.removeEventListener("resize", updatePerView);
  }, []);

  const maxIndex = Math.max(0, total - perView);

  useEffect(() => {
    if (paused || total <= perView) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
    }, 4500);
    return () => window.clearInterval(timer);
  }, [paused, total, perView, maxIndex]);

  if (total === 0) return null;

  const prev = () => setIndex((i) => (i <= 0 ? maxIndex : i - 1));
  const next = () => setIndex((i) => (i >= maxIndex ? 0 : i + 1));
  const safeIndex = Math.min(index, maxIndex);

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      style={{ position: "relative" }}
    >
      <div style={{ overflow: "hidden", width: "100%" }}>
        <div
          style={{
            display: "flex",
            gap: "1.5rem",
            transform: `translateX(calc(-${safeIndex} * (100% + 1.5rem) / ${perView}))`,
            transition: "transform 0.65s cubic-bezier(0.22, 1, 0.36, 1)",
            willChange: "transform",
          }}
        >
          {articles.map((article) => {
            const categoryTitle =
              categories.find((c) => c.slug === article.category)?.title ??
              article.category;
            return (
              <article
                key={article.slug}
                className="content-card"
                style={{
                  flex: `0 0 calc((100% - ${(perView - 1) * 1.5}rem) / ${perView})`,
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

      {maxIndex > 0 && (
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
            {Array.from({ length: maxIndex + 1 }, (_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Slide ${i + 1}`}
                onClick={() => setIndex(i)}
                style={{
                  width: i === safeIndex ? "28px" : "10px",
                  height: "10px",
                  borderRadius: "999px",
                  border: "none",
                  cursor: "pointer",
                  transition: "all 0.25s ease",
                  background: i === safeIndex ? "var(--site-dark, #253a2f)" : "#c5cec2",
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
