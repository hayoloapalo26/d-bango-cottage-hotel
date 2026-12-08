import { NextResponse } from "next/server";
import Midtrans from "midtrans-client";
import { isOnlineBookingConfigured } from "@/lib/booking-config";
import { getReservationById } from "@/lib/data";

export const POST = async (request: Request) => {
  if (!isOnlineBookingConfigured()) return NextResponse.json({ message: "Pembayaran belum tersedia." }, { status: 503 });
  const body = await request.json().catch(() => null);
  const id = body?.reservationId;
  if (typeof id !== "string" || !id.trim()) return NextResponse.json({ message: "Reservasi tidak valid." }, { status: 400 });
  const reservation = await getReservationById(id);
  if (!reservation?.Payment) return NextResponse.json({ message: "Reservasi tidak ditemukan." }, { status: 404 });
  if (reservation.Payment.status !== "unpaid") {
    return NextResponse.json({ message: "Periksa status pada halaman reservasi Anda." }, { status: 409 });
  }

  try {
    const snap = new Midtrans.Snap({
      isProduction: false,
      serverKey: process.env.MIDTRANS_SERVER_KEY,
      clientKey: process.env.NEXT_PUBLIC_MIDTRANS_CLIENT_KEY,
    });
    const token = await snap.createTransactionToken({
      transaction_details: { order_id: reservation.id, gross_amount: reservation.Payment.amount },
      credit_card: { secure: true },
      customer_details: { first_name: reservation.User.name, email: reservation.User.email },
    });
    return NextResponse.json({ token });
  } catch {
    return NextResponse.json({ message: "Pembayaran belum bisa diproses. Silakan coba lagi." }, { status: 502 });
  }
};
