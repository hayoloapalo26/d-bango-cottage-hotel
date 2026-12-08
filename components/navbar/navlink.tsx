"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut, useSession } from "next-auth/react";
import { useEffect, useRef, useState } from "react";
import { IoArrowForward, IoChevronDown, IoClose, IoMenu, IoPersonOutline } from "react-icons/io5";
import { navigation } from "@/lib/site";
import { cmsTextKey } from "@/lib/cms-keys";
import { useLanguage } from "@/components/language-provider";

const EN_LABELS: Record<string, string> = {
  "Beranda": "Home",
  "Tentang": "About",
  "Menginap": "Stay",
  "Kamar": "Rooms",
  "Kamar & Pondok": "Rooms & Cottages",
  "Fasilitas": "Facilities",
  "Layanan": "Services",
  "Jelajah": "Explore",
  "Jurnal": "Journal",
  "Kontak": "Contact",
  "Lihat semua": "View all",
};

const ID_LABELS: Record<string, string> = {
  "Home": "Beranda",
  "About": "Tentang",
  "Stay": "Menginap",
  "Rooms": "Kamar",
  "Facilities": "Fasilitas",
  "Services": "Layanan",
  "Explore": "Jelajah",
  "Journal": "Jurnal",
  "Contact": "Kontak",
  "View all": "Lihat semua",
  // About submenu
  "Our Story": "Kisah Kami",
  "Location": "Lokasi",
  "Concept": "Konsep",
  // Stay submenu
  "Family Room": "Kamar Keluarga",
  "Private Room": "Kamar Privat",
  "Dormitory": "Dormitori",
  // Facilities submenu
  "Restaurant": "Restoran",
  "Cafe": "Kafe",
  "Fishing Pond": "Kolam Pancing",
  "Swimming Pool": "Kolam Renang",
  // Explore submenu
  "River Heritage": "Wisata Sungai",
  "East Java Adventure": "Petualangan Jawa Timur",
  "Social & Cultural": "Sosial & Budaya",
  "Malang City Tour": "Tur Kota Malang",
  // Services submenu
  "Motorcycle": "Sepeda Motor",
  "Bicycle": "Sepeda",
  "Car Rental": "Sewa Mobil",
  // Journal submenu
  "History": "Sejarah",
  "River & Heritage": "Sungai & Warisan",
  "Destinations": "Destinasi",
  "Culinary": "Kuliner",
  "Culture": "Budaya",
};

export default function Navlink({ translations }: { translations: Record<string, string> }) {
  const { lang, setLang, t } = useLanguage();
  const text = (value: string) => {
    const base = translations[cmsTextKey(value)] ?? value;
    if (lang === "en") return EN_LABELS[base] ?? base;
    return ID_LABELS[base] ?? base;
  };
  const [mobileOpen, setMobileOpen] = useState(false);
  const [open, setOpen] = useState<string | null>(null);
  const { data: session } = useSession();
  const pathname = usePathname();
  const panel = useRef<HTMLElement>(null);
  const mobileToggle = useRef<HTMLButtonElement>(null);
  const activeTrigger = useRef<HTMLButtonElement>(null);

  function closeMenus() {
    setOpen(null);
    setMobileOpen(false);
  }

  useEffect(() => {
    function onPointerDown(event: PointerEvent) {
      if (event.target instanceof Node && !panel.current?.contains(event.target) &&
          !mobileToggle.current?.contains(event.target)) {
        closeMenus();
      }
    }
    function onEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      if (open) {
        setOpen(null);
        activeTrigger.current?.focus();
      } else if (mobileOpen) {
        setMobileOpen(false);
        mobileToggle.current?.focus();
      }
    }
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onEscape);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onEscape);
    };
  }, [open, mobileOpen]);

  return (
    <>
      <nav id="site-navigation" ref={panel} aria-label="Navigasi utama" className="site-nav" data-mobile-open={mobileOpen}>
        <ul className="nav-items">
          {navigation.map(({ label, href, items }) => {
            const expanded = open === href;
            const active = pathname === href || pathname.startsWith(`${href}/`);
            const submenuId = `nav-${label.toLowerCase()}`;
            return (
              <li key={href} className="nav-item">
                <button type="button" className="nav-trigger" aria-expanded={expanded} aria-controls={submenuId}
                  data-active={active}
                  onClick={(event) => {
                    activeTrigger.current = event.currentTarget;
                    setOpen(expanded ? null : href);
                  }}>
                  {text(label)} <IoChevronDown aria-hidden />
                </button>
                <ul id={submenuId} className="nav-submenu" hidden={!expanded}>
                  <li><Link href={href} onClick={closeMenus} aria-current={pathname === href ? "page" : undefined}>{text("Lihat semua")} <IoArrowForward aria-hidden /></Link></li>
                  {items.map((item) => (
                    <li key={item.href}>
                      <Link href={item.href} onClick={closeMenus} aria-current={pathname === item.href ? "page" : undefined}>{text(item.label)}</Link>
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
          {session?.user && (
            <li className="nav-item">
              <button type="button" className="nav-trigger" aria-label="Akun" aria-expanded={open === "account"} aria-controls="nav-account"
                onClick={(event) => {
                  activeTrigger.current = event.currentTarget;
                  setOpen(open === "account" ? null : "account");
                }}>
                <IoPersonOutline aria-hidden /> <span className="nav-account-label">{t("Akun", "Account")}</span> <IoChevronDown aria-hidden />
              </button>
              <ul id="nav-account" className="nav-submenu nav-submenu-end" hidden={open !== "account"}>
                <li><Link href="/myreservation" onClick={closeMenus}>{t("Reservasi Saya", "My Reservation")}</Link></li>
                {session.user.role === "admin" && (
                  <>
                    <li><Link href="/admin/dashboard" onClick={closeMenus}>Dashboard</Link></li>
                    <li><Link href="/admin/room" onClick={closeMenus}>{t("Kelola Kamar", "Manage Rooms")}</Link></li>
                  </>
                )}
                <li><button type="button" onClick={() => signOut({ redirectTo: "/" })}>{t("Keluar", "Sign Out")}</button></li>
              </ul>
            </li>
          )}
        </ul>
      </nav>
      <div
        role="group"
        aria-label="Language switcher"
        style={{
          display: "inline-flex",
          alignItems: "center",
          border: "1px solid currentColor",
          borderRadius: "4px",
          padding: "2px",
          gap: "2px",
          fontSize: "12px",
          fontWeight: 700,
        }}
      >
        <button
          type="button"
          onClick={() => setLang("id")}
          style={{
            padding: "4px 8px",
            borderRadius: "3px",
            cursor: "pointer",
            background: lang === "id" ? "var(--site-dark, #364225)" : "transparent",
            color: lang === "id" ? "#fff" : "inherit",
            border: "none",
          }}
        >
          ID
        </button>
        <button
          type="button"
          onClick={() => setLang("en")}
          style={{
            padding: "4px 8px",
            borderRadius: "3px",
            cursor: "pointer",
            background: lang === "en" ? "var(--site-dark, #364225)" : "transparent",
            color: lang === "en" ? "#fff" : "inherit",
            border: "none",
          }}
        >
          EN
        </button>
      </div>
      <Link href="/admin/login" className="button button-primary header-cta" onClick={closeMenus}>
        {t("Login", "Sign In")} <IoArrowForward aria-hidden />
      </Link>
      <button type="button" ref={mobileToggle} className="mobile-toggle"
        aria-label={mobileOpen ? "Tutup menu" : "Buka menu"} aria-controls="site-navigation" aria-expanded={mobileOpen}
        onClick={() => {
          setMobileOpen(!mobileOpen);
          setOpen(null);
        }}>
        {mobileOpen ? <IoClose aria-hidden /> : <IoMenu aria-hidden />}
      </button>
    </>
  );
}
