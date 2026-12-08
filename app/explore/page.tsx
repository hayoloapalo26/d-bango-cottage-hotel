import type { Metadata } from "next";
import { CatalogOverview, catalogSections } from "@/components/catalog-page";

const { title, description } = catalogSections.explore;
export const metadata: Metadata = { title, description };

export default function ExplorePage() {
  return <CatalogOverview section="explore" />;
}
