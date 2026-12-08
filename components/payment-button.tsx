"use client";

import { useState, useTransition } from "react";

declare global {
  interface Window {
    snap?: { pay: (token: string) => void };
  }
}

export function PaymentButton({ reservationId }: { reservationId: string }) {
  const [isPending, startTransition] = useTransition();
  const [message, setMessage] = useState("");

  function handlePayment() {
    setMessage("");
    startTransition(async () => {
      if (!window.snap) {
        setMessage("Layanan pembayaran sedang dimuat. Silakan coba lagi.");
        return;
      }
      try {
        const response = await fetch("/api/payment", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ reservationId }),
        });
        const result = await response.json();
        if (!response.ok || typeof result.token !== "string") {
          setMessage(result.message || "Pembayaran belum bisa diproses. Silakan coba lagi.");
          return;
        }
        window.snap.pay(result.token);
      } catch {
        setMessage("Pembayaran belum bisa diproses. Silakan coba lagi.");
      }
    });
  }

  return (
    <div>
      <button type="button" onClick={handlePayment} disabled={isPending} className="button button-primary mt-2 w-full">
        {isPending ? "Memproses…" : "Proses Pembayaran"}
      </button>
      {message && <p role="alert" className="form-error mt-2">{message}</p>}
    </div>
  );
}
