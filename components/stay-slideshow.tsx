"use client";

import Image from "next/image";
import Link from "next/link";
import { IoArrowForward } from "react-icons/io5";
import type { CatalogItem } from "@/lib/catalog";

function resolveStayImage(image: string): string {
  if (!image) return "/dbango/cottage-riverside.webp";
  if (image.startsWith("/") || image.startsWith("http")) return image;
  return `/dbango/${image}.webp`;
}

export default function StaySlideshow({
  items,
}: {
  items: readonly CatalogItem[];
}) {
  if (items.length === 0) return null;

  const trackItems = [...items, ...items, ...items];

  return (
    <div className="journal-marquee-wrap" style={{ overflow: "hidden", width: "100%" }}>
      <div className="journal-marquee-track">
        {trackItems.map((item, idx) => (
          <article
            key={`${item.slug}-${idx}`}
            className="content-card"
            style={{
              flex: "0 0 clamp(280px, 28vw, 380px)",
              minWidth: 0,
            }}
          >
            <Link
              href={`/room/${item.slug}`}
              className="card-media"
              style={{ position: "relative", display: "block", overflow: "hidden" }}
            >
              <Image
                src={resolveStayImage(item.image)}
                alt={item.imageAlt}
                width={640}
                height={420}
                className="w-full h-full object-cover"
              />
            </Link>
            <div className="card-body">
              <h3>
                <Link href={`/room/${item.slug}`}>{item.title}</Link>
              </h3>
              <p>{item.summary}</p>
              <Link href={`/room/${item.slug}`} className="text-link">
                Lihat detail <IoArrowForward aria-hidden />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
