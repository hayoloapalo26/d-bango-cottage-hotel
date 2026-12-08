import { CmsText } from "@/components/editable-content";
import type { Metadata } from "next";
import Link from "next/link";
import { IoArrowForward } from "react-icons/io5";
import ContactForm from "@/components/contact-form";
import { PageHeading } from "@/components/site-content";
import { getPublicContact } from "@/lib/cms-public-settings";
import { explore, services, stay } from "@/lib/catalog";

export const metadata: Metadata = { title: "Book Now" };

const choices = [
  { title: "Akomodasi", href: "/room", summary: "Pilih Family Room, Private Room, atau Dormitory." },
  { title: "Program wisata", href: "/explore", summary: "Pilih pengalaman sungai, budaya, kota, atau petualangan Jawa Timur." },
  { title: "Sewa kendaraan", href: "/services", summary: "Pilih sepeda motor, sepeda, atau mobil." },
];

export default async function BookingPage({ searchParams }: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { room, tour, rental } = await searchParams;
  const item = tour ? explore.find(({ slug }) => slug === tour)
    : rental ? services.find(({ slug }) => slug === rental)
      : stay.find(({ slug }) => slug === room);
  const { whatsapp, email } = await getPublicContact();
  return (
    <>
      <PageHeading title="Book Now" description={item ? `Ajukan pemesanan untuk ${item.title}.` : "Pilih akomodasi, program wisata, atau kendaraan untuk kunjungan Anda."} />
      <div className="site-container site-section">
        {item && (
          <div className="detail-layout mb-10">
            <div className="detail-copy">
              <h2>{item.title}</h2><p>{item.summary}</p>
              <Link href="/booking" className="text-link"><CmsText value={"Ubah jenis pemesanan"} /> <IoArrowForward aria-hidden /></Link>
            </div>
            {whatsapp || email ? (
              <ContactForm whatsapp={whatsapp} email={email} subject={item.title} />
            ) : (
              <p className="notice"><CmsText value={"Saluran pemesanan untuk pilihan ini akan tersedia setelah informasi kontak D’Bango ditambahkan."} /></p>
            )}
          </div>
        )}
        <div className="choice-grid">
          {choices.map(({ title, href, summary }) => (
            <Link key={href} href={href}>
              <IoArrowForward aria-hidden />
              <h2><CmsText value={title} /></h2>
              <p><CmsText value={summary} /></p>
            </Link>
          ))}
        </div>
        <Link href="/contact" className="text-link mt-6"><CmsText value={"Kontak & Lokasi"} /> <IoArrowForward aria-hidden /></Link>
      </div>
    </>
  );
}
