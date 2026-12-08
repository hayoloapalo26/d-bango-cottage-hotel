import Image from "next/image";
import Link from "next/link";
import type { Room } from "@prisma/client";
import { IoArrowForward, IoPeopleOutline } from "react-icons/io5";
import { formatCurrency } from "@/lib/utils";

export default function RoomCard({ room }: { room: Room }) {
  const href = `/room/${room.id}`;
  return (
    <article className="content-card">
      <Link href={href} aria-label={room.name} className="site-photo card-image-link">
        <Image src={room.image} fill alt={room.name} sizes="(max-width: 485px) 100vw, (max-width: 740px) 50vw, 33vw" />
      </Link>
      <div className="card-copy">
        <h3><Link href={href}>{room.name}</Link></h3>
        <p>{formatCurrency(room.price)} / malam</p>
        <p className="flex items-center gap-2"><IoPeopleOutline aria-hidden /> {room.capacity} tamu</p>
        <Link href={href} className="text-link card-action">Lihat kamar <IoArrowForward aria-hidden /></Link>
      </div>
    </article>
  );
}
