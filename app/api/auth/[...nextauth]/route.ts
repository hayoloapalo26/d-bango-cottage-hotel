import type { NextRequest } from "next/server";
import { handlers } from "@/auth";
import { isGoogleSignInConfigured } from "@/lib/booking-config";
import { isAdminPasswordConfigured } from "@/lib/admin-config";

function unavailable() {
  return Response.json({ message: "Akses akun belum tersedia." }, { status: 503 });
}

export function GET(request: NextRequest) {
  if (isGoogleSignInConfigured() || isAdminPasswordConfigured()) return handlers.GET(request);
  return request.nextUrl.pathname.endsWith("/session") ? Response.json(null) : unavailable();
}

export function POST(request: NextRequest) {
  return isGoogleSignInConfigured() || isAdminPasswordConfigured() ? handlers.POST(request) : unavailable();
}
