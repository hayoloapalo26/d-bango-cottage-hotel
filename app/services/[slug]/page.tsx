import type { Metadata } from "next";
import { CatalogDetail, catalogSections } from "@/components/catalog-page";

type RouteProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: RouteProps): Promise<Metadata> {
  const { slug } = await params;
  const item = catalogSections.services.items.find((entry) => entry.slug === slug);
  return item ? { title: item.title, description: item.summary } : {};
}

export default async function ServicesDetailPage({ params }: RouteProps) {
  const { slug } = await params;
  return <CatalogDetail section="services" slug={slug} />;
}
