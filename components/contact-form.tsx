"use client";

import { useState, type FormEvent } from "react";
import { IoArrowForward } from "react-icons/io5";

export default function ContactForm({ whatsapp, email, subject }: { whatsapp: string; email: string; subject: string }) {
  const [preset, setPreset] = useState(false);

  function prepareMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const choice = (event.nativeEvent as SubmitEvent).submitter?.getAttribute("value");
    const body = [
      `Halo D’Bango, saya ingin menanyakan ${subject}.`,
      `Nama: ${data.get("name")}`,
      data.get("date") ? `Rencana tanggal: ${data.get("date")}` : "",
      data.get("guests") ? `Jumlah tamu: ${data.get("guests")}` : "",
      String(data.get("message") ?? "").trim(),
    ].filter(Boolean).join("\n");
    const viaEmail = choice === "email" || !whatsapp;
    const url = viaEmail
      ? `mailto:${email}?subject=${encodeURIComponent(`D’Bango – ${subject}`)}&body=${encodeURIComponent(body)}`
      : `https://wa.me/${whatsapp}?text=${encodeURIComponent(body)}`;
    window.location.assign(url);
    setPreset(true);
  }

  return (
    <form className="form-panel detail-copy" onSubmit={prepareMessage}>
      <h2>{subject}</h2>
      <p>Isi informasi singkat, lalu lanjutkan ke aplikasi pilihan Anda untuk mengirim pesan.</p>
      <div className="form-fields">
        <label>Nama<input name="name" autoComplete="name" required maxLength={90} /></label>
        <div className="form-row">
          <label>Rencana tanggal<input name="date" type="date" /></label>
          <label>Jumlah tamu<input name="guests" type="number" min="1" max="500" /></label>
        </div>
        <label>Pesan<textarea name="message" rows={3} maxLength={750} /></label>
        <div className="form-actions">
          {whatsapp && <button type="submit" name="channel" value="whatsapp" className="button button-primary">Lanjut ke WhatsApp <IoArrowForward aria-hidden /></button>}
          {email && <button type="submit" name="channel" value="email" className={`button ${whatsapp ? "button-outline" : "button-primary"}`}>Lanjut ke Email <IoArrowForward aria-hidden /></button>}
        </div>
        {preset && <p role="status">Pesan disiapkan. Kirim dari aplikasi yang Anda pilih.</p>}
      </div>
    </form>
  );
}
