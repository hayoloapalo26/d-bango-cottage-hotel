import "server-only";

export function isGoogleSignInConfigured() {
  return Boolean(
    process.env.POSTGRES_PRISMA_URL?.trim() &&
    process.env.AUTH_SECRET?.trim() &&
    process.env.AUTH_GOOGLE_ID?.trim() &&
    process.env.AUTH_GOOGLE_SECRET?.trim()
  );
}

export function isOnlineBookingConfigured() {
  return Boolean(
    isGoogleSignInConfigured() &&
    process.env.NEXT_PUBLIC_MIDTRANS_CLIENT_KEY?.trim() &&
    process.env.MIDTRANS_SERVER_KEY?.trim()
  );
}

export function getContactDetails() {
  const whatsapp = process.env.DBANGO_WHATSAPP?.replace(/\D/g, "") ?? "";
  const email = process.env.DBANGO_EMAIL?.trim() ?? "";
  const maps = process.env.DBANGO_MAPS_URL?.trim() ?? "";
  return {
    whatsapp: /^[1-9]\d{7,14}$/.test(whatsapp) ? whatsapp : "",
    email: /^[^\s@?&#]+@[^\s@?&#]+\.[^\s@?&#]+$/.test(email) ? email : "",
    address: process.env.DBANGO_ADDRESS?.trim() || "Malang, Jawa Timur",
    maps: /^https:\/\//i.test(maps) ? maps : "",
  };
}
