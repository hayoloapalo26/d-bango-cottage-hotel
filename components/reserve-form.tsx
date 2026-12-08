"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { IoArrowForward } from "react-icons/io5";
import { createReserve } from "@/lib/actions";

export default function ReserveForm({ roomId, earliestDate, signedIn, blocked }: {
  roomId: string;
  earliestDate: string;
  signedIn: boolean;
  blocked: { start: string; end: string }[];
}) {
  const [arrival, setArrival] = useState("");
  const [departure, setDeparture] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [state, action, pending] = useActionState(createReserve.bind(null, roomId), null);
  const ordered = Boolean(arrival && departure && departure > arrival);
  const unavailable = ordered && blocked.some(({ start, end }) => start < departure && end > arrival);
  const ready = ordered && !unavailable;

  return (
    <form action={action} className="form-fields">
      <div className="form-row">
        <label>Check-in<input name="arrival" type="date" min={earliestDate} required value={arrival} onChange={(event) => setArrival(event.target.value)} /></label>
        <label>Check-out<input name="departure" type="date" min={arrival || earliestDate} required value={departure} onChange={(event) => setDeparture(event.target.value)} /></label>
      </div>
      <div aria-live="polite" className={ready ? "text-sm" : "form-error"}>
        {arrival && departure && (unavailable ? "Tanggal tersebut sudah terisi." : ready ? "Kamar tersedia untuk tanggal yang dipilih." : "Tanggal check-out harus setelah check-in.")}
      </div>
      {signedIn ? (
        <>
          <label>Nama lengkap<input required name="name" autoComplete="name" maxLength={100} value={name} onChange={(event) => setName(event.target.value)} /></label>
          {state?.error?.name && <p className="form-error" role="alert">{state.error.name.join(" ")}</p>}
          <label>Nomor telepon<input required name="phone" type="tel" autoComplete="tel" maxLength={22} value={phone} onChange={(event) => setPhone(event.target.value)} /></label>
          {state?.error?.phone && <p className="form-error" role="alert">{state.error.phone.join(" ")}</p>}
          {state?.message && <p className="form-error" role="alert">{state.message}</p>}
          <button type="submit" disabled={pending || !ready} className="button button-primary">{pending ? "Memproses…" : "Lanjut ke Pembayaran"}</button>
        </>
      ) : (
        <Link href={{ pathname: "/signin", query: { redirect_url: `room/${roomId}` } }} className="button button-primary">
          Masuk untuk Memesan <IoArrowForward aria-hidden />
        </Link>
      )}
    </form>
  );
}
