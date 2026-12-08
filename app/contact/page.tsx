import { CmsText } from "@/components/editable-content";
import type { Metadata } from "next";
import Link from "next/link";
import { IoArrowForward, IoLocationOutline } from "react-icons/io5";
import ContactForm from "@/components/contact-form";
import { PageHeading } from "@/components/site-content";
import { getPublicContact } from "@/lib/cms-public-settings";

export const metadata: Metadata = { title: "Kontak & Lokasi" };

export default async function ContactPage() {
  const { whatsapp, email, address, maps } = await getPublicContact();
  return (
    <>
      <PageHeading title="Kontak & Lokasi" description="Informasi kunjungan dan pemesanan di D’Bango River Cottage & Dorm." />
      <div className="site-container site-section detail-layout">
        <div className="detail-copy">
          <h2><CmsText value={"Temukan D’Bango"} /></h2>
          <p><CmsText value={"Di antara Sungai Bango dan Kali Talang, dekat pusat Kota Malang."} /></p>
          <dl className="info-list">
            <div><dt><CmsText value={"Lokasi"} /></dt><dd>{address}</dd></div>
            {whatsapp && <div><dt><CmsText value={"WhatsApp"} /></dt><dd><a className="text-link" href={`https://wa.me/${whatsapp}`}>+{whatsapp}</a></dd></div>}
            {email && <div><dt><CmsText value={"Email"} /></dt><dd><a className="text-link break-all" href={`mailto:${email}`}>{email}</a></dd></div>}
          </dl>
          {maps && <a href={maps} className="button button-outline"><IoLocationOutline aria-hidden /> <CmsText value={"Buka Peta"} /></a>}
        </div>
        {whatsapp || email ? (
          <ContactForm whatsapp={whatsapp} email={email} subject="Informasi D’Bango" />
        ) : (
          <div className="detail-copy form-panel">
            <h2><CmsText value={"Rencanakan kunjungan"} /></h2>
            <p className="notice"><CmsText value={"Nomor kontak dan email reservasi akan ditampilkan di halaman ini setelah tersedia."} /></p>
            <Link href="/booking" className="button button-primary"><CmsText value={"Pilihan Pemesanan"} /> <IoArrowForward aria-hidden /></Link>
          </div>
        )}
      </div>
    </>
  );
}
