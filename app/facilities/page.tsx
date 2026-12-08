import type { Metadata } from "next";
import { CatalogOverview, catalogSections } from "@/components/catalog-page";

const { title, description } = catalogSections.facilities;
export const metadata: Metadata = { title, description };

export default function FacilitiesPage() {
  return <CatalogOverview section="facilities" />;
}
