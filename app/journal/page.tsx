import type { Metadata } from "next";
import JournalList from "@/components/journal-list";
import { PageHeading } from "@/components/site-content";

const description = "Bacaan tentang sejarah Kota Malang, sungai, destinasi, kuliner, dan kehidupan masyarakat.";
export const metadata: Metadata = { title: "Journal", description };

export default function JournalPage() {
  return <><PageHeading title="Journal" description={description} /><JournalList /></>;
}
