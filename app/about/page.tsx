import { CmsText } from "@/components/editable-content";
import type { Metadata } from "next";
import Link from "next/link";
import { IoArrowForward } from "react-icons/io5";
import { PageHeading, SitePhoto } from "@/components/site-content";

export const metadata: Metadata = {
  title: "About",
  description: "Mengenal D’Bango River Cottage & Dorm, tempat menginap di antara Sungai Bango dan Kali Talang.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeading title="Mengenal D’Bango" description="Penginapan di lingkungan alam, tak jauh dari pusat Kota Malang." />
      <div className="site-container site-section about-layout">
        <SitePhoto image="cottage-garden" imageAlt="Ilustrasi cottage dengan taman dan pepohonan" priority sizes="(max-width: 740px) 100vw, 56vw" />
        <div className="about-copy">
          <section id="our-story">
            <h2><CmsText value={"Our Story"} /></h2>
            <p><CmsText value={"D’Bango River Cottage & Dorm adalah tempat singgah bagi keluarga, pasangan, backpacker, dan rombongan yang ingin menikmati suasana alam sambil tetap dekat dengan kehidupan Kota Malang."} /></p>
          </section>
          <section id="location">
            <h2><CmsText value={"Location"} /></h2>
            <p><CmsText value={"Di antara Sungai Bango dan Kali Talang, D’Bango berada di lingkungan yang asri dan tenang. Dari penginapan, Anda dapat merencanakan perjalanan ke pusat kota serta destinasi lain di Malang dan Jawa Timur."} /></p>
            <Link href="/contact" className="text-link"><CmsText value={"Kontak & Lokasi"} /> <IoArrowForward aria-hidden /></Link>
          </section>
          <section id="concept">
            <h2><CmsText value={"Concept"} /></h2>
            <p><CmsText value={"Cottage, kamar privat, dan dormitory memberi pilihan sesuai cara Anda bepergian. Gunakan waktu untuk bersantai di lokasi atau mengenal Malang lewat program susur sungai, perjalanan kota, dan perjumpaan dengan warga."} /></p>
            <Link href="/room" className="text-link"><CmsText value={"Lihat pilihan menginap"} /> <IoArrowForward aria-hidden /></Link>
          </section>
        </div>
      </div>
    </>
  );
}
