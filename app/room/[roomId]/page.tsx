import { CmsText } from "@/components/editable-content";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { IoArrowForward } from "react-icons/io5";
import RoomCard from "@/components/card";
import RoomDetail from "@/components/room-detail";
import { PageHeading, SitePhoto } from "@/components/site-content";
import { stay } from "@/lib/catalog";
import { getRoomDetailById, getRooms } from "@/lib/data";
import { getRoomCategory } from "@/lib/room-category";

type RouteProps = { params: Promise<{ roomId: string }> };
const parent = { title: "Accommodation", href: "/room" };

export async function generateMetadata({ params }: RouteProps): Promise<Metadata> {
  const { roomId } = await params;
  const category = stay.find(({ slug }) => slug === roomId);
  return category ? { title: category.title, description: category.summary } : { title: "Detail Kamar" };
}

export default async function RoomDetailPage({ params }: RouteProps) {
  const { roomId } = await params;
  const category = stay.find(({ slug }) => slug === roomId);
  if (!category) {
    const room = await getRoomDetailById(roomId);
    if (room === undefined) {
      return <><PageHeading title="Detail Kamar" parent={parent} /><div className="site-container site-section"><p className="notice"><CmsText value={"Detail kamar sedang tidak dapat dimuat. Silakan coba lagi nanti."} /></p></div></>;
    }
    if (!room) notFound();
    return <RoomDetail room={room} />;
  }

  const inventory = await getRooms();
  const available = inventory?.filter((room) => getRoomCategory(room) === category.slug) ?? [];
  return (
    <>
      <PageHeading title={category.title} description={category.summary} parent={parent} />
      {!available.length && (
        <div className="site-container site-section detail-layout">
          <SitePhoto image={category.image} imageAlt={category.imageAlt} priority sizes="(max-width: 740px) 100vw, 56vw" />
          <div className="detail-copy">
            <h2><CmsText value={"Informasi kamar"} /></h2>
            <dl className="info-list">
              <div><dt><CmsText value={"Kapasitas"} /></dt><dd><CmsText value={"Akan ditampilkan saat detail kamar tersedia."} /></dd></div>
              <div><dt><CmsText value={"Fasilitas kamar"} /></dt><dd><CmsText value={"Akan diperbarui untuk setiap kamar."} /></dd></div>
              <div><dt><CmsText value={"Harga"} /></dt><dd><CmsText value={"Tarif per malam akan diperbarui."} /></dd></div>
              <div><dt><CmsText value={"Ketersediaan"} /></dt><dd>{inventory ? "Belum ada kamar yang ditampilkan untuk kategori ini." : "Ketersediaan sedang tidak dapat dimuat."}</dd></div>
            </dl>
            <Link href={{ pathname: "/booking", query: { room: category.slug } }} className="button button-primary"><CmsText value={"Tanya Pemesanan"} /> <IoArrowForward aria-hidden /></Link>
          </div>
        </div>
      )}
      {available.length > 0 && (
        <section className="site-container site-section">
          <div className="section-heading">
            <div><h2><CmsText value={"Pilihan kamar"} /></h2><p><CmsText value={"Pilih kamar untuk melihat fasilitas dan mengecek tanggal menginap."} /></p></div>
          </div>
          <div className="card-grid">{available.map((room) => <RoomCard room={room} key={room.id} />)}</div>
        </section>
      )}
    </>
  );
}
