import { getPublicContact } from "@/lib/cms-public-settings";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { IoArrowForward } from "react-icons/io5";
import ReserveForm from "@/components/reserve-form";
import { PageHeading } from "@/components/site-content";
import { auth } from "@/auth";
import { isOnlineBookingConfigured } from "@/lib/booking-config";
import { getReservationByRoomId } from "@/lib/data";
import { getRoomCategory } from "@/lib/room-category";
import { malangDateKey } from "@/lib/stay-dates";
import { formatCurrency } from "@/lib/utils";
import type { RoomProps2 } from "@/types/room";

export default async function RoomDetail({ room }: { room: RoomProps2 }) {
  if (!room) notFound();
  const category = getRoomCategory(room);
  const { whatsapp, email } = await getPublicContact();
  const online = isOnlineBookingConfigured();
  const [reservations, session] = online ? await Promise.all([
    getReservationByRoomId(room.id).catch(() => undefined),
    auth().catch(() => null),
  ]) : [undefined, null];
  return (
    <>
      <PageHeading title={room.name} parent={{ title: "Accommodation", href: category ? `/room/${category}` : "/room" }} />
      <div className="site-container site-section detail-layout">
        <div className="detail-copy">
          <div className="site-photo mb-5"><Image src={room.image} alt={room.name} fill priority sizes="(max-width: 740px) 100vw, 56vw" /></div>
          <h2>Tentang kamar</h2>
          <p className="whitespace-pre-line">{room.description}</p>
          <dl className="info-list">
            <div><dt>Kapasitas</dt><dd>{room.capacity} tamu</dd></div>
            <div><dt>Fasilitas</dt><dd>{room.RoomAmenities.map(({ Amenities }) => Amenities.name).join(", ") || "Informasi fasilitas akan diperbarui."}</dd></div>
            <div><dt>Harga</dt><dd>{formatCurrency(room.price)} per malam</dd></div>
          </dl>
        </div>
        <div className="form-panel detail-copy">
          <h2>Cek ketersediaan</h2>
          {reservations ? (
            <ReserveForm roomId={room.id} earliestDate={malangDateKey()} signedIn={Boolean(session?.user)}
              blocked={reservations.map(({ starDate, endDate }) => ({ start: malangDateKey(starDate), end: malangDateKey(endDate) }))} />
          ) : (
            <p className="notice">{online ? "Jadwal kamar sedang tidak dapat dimuat. Silakan coba lagi nanti." : "Pemesanan online belum tersedia. Ketersediaan mengikuti konfirmasi D’Bango."}</p>
          )}
          {(whatsapp || email || !reservations) && (
            <Link href={category ? { pathname: "/booking", query: { room: category } } : "/contact"}
              className="button button-outline">Tanya Pemesanan <IoArrowForward aria-hidden /></Link>
          )}
        </div>
      </div>
    </>
  );
}
