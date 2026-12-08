import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";

const protectedRoutes = ["/myreservation", "/checkout"];

export async function middleware(request: NextRequest) {
  let session = null;
  try {
    session = await auth();
  } catch {
    session = null;
  }
  const isLoggedIn = !!session?.user;
  const { pathname } = request.nextUrl;

  if (
    !session?.user?.id &&
    protectedRoutes.some((route) => pathname === route || pathname.startsWith(route + "/"))
  ) {
    return NextResponse.redirect(new URL("/signin", request.url));
  }

  if (isLoggedIn && pathname.startsWith("/signin")) {
    return NextResponse.redirect(new URL("/", request.url));
  }
}

export const config = {
  matcher: ["/myreservation/:path*", "/checkout/:path*", "/signin"],
};
