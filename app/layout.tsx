import { getContent } from "@/lib/cms-store";
import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Navbar from "@/components/navbar/navbar";
import Footer from "@/components/footer";
import { SessionProvider } from "next-auth/react";
import { auth } from "@/auth";
import { LanguageProvider } from "@/components/language-provider";
import AmbientAudio from "@/components/ambient-audio";
import "./globals.css";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: {
    default: "D'Bango — River Cottage & Dorm",
    template: "%s | D'Bango",
  },
  description: "Menginap di antara Sungai Bango dan Kali Talang. Jelajahi cottage, dormitory, dan pengalaman lokal di Malang, Jawa Timur.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  let session = null;
  try {
    session = await auth();
  } catch {
    session = null;
  }
  const content = await getContent();
  const style = Object.fromEntries(Object.entries({ "--site-ink": "ink", "--site-white": "background", "--site-river": "accent", "--site-dark": "buttons" }).flatMap(([variable, key]) => content["style:" + key] ? [[variable, content["style:" + key]]] : [])) as CSSProperties;
  return (
    <html lang="id">
      <body className="antialiased" style={style}>
        <a className="skip-link" href="#main-content">Lewati ke konten</a>
        <SessionProvider session={session}>
          <LanguageProvider>
            <Navbar />
            <main id="main-content">{children}</main>
            <Footer />
            <AmbientAudio />
          </LanguageProvider>
        </SessionProvider>
      </body>
    </html>
  );
}
