import { CmsText } from "@/components/editable-content";
import type { Metadata } from "next";
import { Suspense } from "react";
import RoomCard from "@/components/card";
import { ContentCard, PageHeading } from "@/components/site-content";
import { stay } from "@/lib/catalog";
import { getRooms } from "@/lib/data";
import { getRoomCategory } from "@/lib/room-category";

export const metadata: Metadata = {
  title: "Accommodation",
  description: "Pilih Family Room, Private Room, atau Dormitory di D’Bango River Cottage & Dorm.",
};

async function AdditionalRooms() {
  const rooms = (await getRooms())?.filter((room) => !getRoomCategory(room));
  if (!rooms?.length) return null;
  return (
    <section className="site-container site-section">
      <div className="section-heading"><h2><CmsText value={"Kamar lainnya"} /></h2></div>
      <div className="card-grid">{rooms.map((room) => <RoomCard room={room} key={room.id} />)}</div>
    </section>
  );
}

export default function RoomPage() {
  return (
    <>
      <PageHeading title="Accommodation" description="Pilih ruang yang sesuai untuk liburan keluarga, perjalanan solo, atau kunjungan bersama rombongan." />
      <section className="site-container site-section card-grid" aria-label="Kategori akomodasi">
        {stay.map((item) => <ContentCard key={item.slug} {...item} href={`/room/${item.slug}`} />)}
      </section>
      <Suspense><AdditionalRooms /></Suspense>
    </>
  );
}
