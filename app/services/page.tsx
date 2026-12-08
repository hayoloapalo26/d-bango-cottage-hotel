import type { Metadata } from "next";
import { CatalogOverview, catalogSections } from "@/components/catalog-page";

const { title, description } = catalogSections.services;
export const metadata: Metadata = { title, description };

export default function ServicesPage() {
  return <CatalogOverview section="services" />;
}
