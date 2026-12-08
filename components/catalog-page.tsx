import { CmsText } from "@/components/editable-content";
import Link from "next/link";
import { notFound } from "next/navigation";
import { IoArrowForward } from "react-icons/io5";
import { ContentCard, PageHeading, SitePhoto } from "@/components/site-content";
import { explore, facilities, services } from "@/lib/catalog";

export const catalogSections = {
  facilities: { title: "Facilities", description: "Fasilitas untuk makan, bersantai, dan menikmati waktu di D’Bango.", items: facilities },
  explore: { title: "Tours & Experiences", description: "Program untuk mengenal sungai, kampung, Kota Malang, dan lanskap Jawa Timur.", items: explore },
  services: { title: "Transportation", description: "Pilihan sewa kendaraan untuk menjelajahi Malang dan sekitarnya.", items: services },
};

type SectionKey = keyof typeof catalogSections;

export function CatalogOverview({ section }: { section: SectionKey }) {
  const { title, description, items } = catalogSections[section];
  return (
    <>
      <PageHeading title={title} description={description} />
      <section className={`site-container site-section card-grid ${items.length === 4 ? "card-grid-wide" : ""}`} aria-label={title}>
        {items.map((item) => <ContentCard key={item.slug} {...item} href={`/${section}/${item.slug}`} />)}
      </section>
    </>
  );
}

export function CatalogDetail({ section, slug }: { section: SectionKey; slug: string }) {
  const { title, items } = catalogSections[section];
  const item = items.find((entry) => entry.slug === slug);
  if (!item) notFound();

  return (
    <>
      <PageHeading title={item.title} description={item.summary} parent={{ title, href: `/${section}` }} />
      <div className="site-container site-section detail-layout">
        <div>
          <SitePhoto image={item.image} imageAlt={item.imageAlt} priority sizes="(max-width: 740px) 100vw, 56vw" />
          {item.gallery && (
            <div className="detail-gallery">
              {item.gallery.map((photo) => <SitePhoto key={photo.image} {...photo} sizes="(max-width: 740px) 50vw, 28vw" />)}
            </div>
          )}
        </div>
        <div className="detail-copy">
          {item.itinerary && (
            <>
              <h2><CmsText value={"Gambaran itinerary"} /></h2>
              <ol className="itinerary">{item.itinerary.map((step) => <li key={step}><CmsText value={step} /></li>)}</ol>
            </>
          )}
          <h2><CmsText value={section === "facilities" ? "Informasi fasilitas" : "Detail pemesanan"} /></h2>
          <dl className="info-list">
            {item.details?.map(([label, value]) => <div key={label}><dt><CmsText value={label} /></dt><dd><CmsText value={value} /></dd></div>)}
          </dl>
          {section === "facilities" ? (
            <Link href="/contact" className="button button-outline"><CmsText value={"Kontak & Lokasi"} /> <IoArrowForward aria-hidden /></Link>
          ) : (
            <Link href={{ pathname: "/booking", query: { [section === "explore" ? "tour" : "rental"]: item.slug } }}
              className="button button-primary"><CmsText value={section === "explore" ? "Booking Wisata" : "Ajukan Sewa"} /> <IoArrowForward aria-hidden /></Link>
          )}
        </div>
      </div>
    </>
  );
}
