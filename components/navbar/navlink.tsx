"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut, useSession } from "next-auth/react";
import { useEffect, useRef, useState } from "react";
import { IoArrowForward, IoChevronDown, IoClose, IoMenu, IoPersonOutline } from "react-icons/io5";
import { navigation } from "@/lib/site";
import { cmsTextKey } from "@/lib/cms-keys";
import { SUPPORTED_LANGUAGES, type Language, useLanguage } from "@/components/language-provider";

function FlagIcon({ code }: { code: Language }) {
  switch (code) {
    case "id":
      const [langOpen, setLangOpen] = useState(false);
  const currentLang = SUPPORTED_LANGUAGES.find((item) => item.code === lang) ?? SUPPORTED_LANGUAGES[0];

  return (
        <svg width="20" height="14" viewBox="0 0 20 14" aria-hidden style={{ borderRadius: "2px", flexShrink: 0, boxShadow: "0 0 0 1px rgba(0,0,0,0.12)" }}>
          <rect width="20" height="7" fill="#CE1126" />
          <rect y="7" width="20" height="7" fill="#FFFFFF" />
        </svg>
      );
    case "en":
      const [langOpen, setLangOpen] = useState(false);
  const currentLang = SUPPORTED_LANGUAGES.find((item) => item.code === lang) ?? SUPPORTED_LANGUAGES[0];

  return (
        <svg width="20" height="14" viewBox="0 0 20 14" aria-hidden style={{ borderRadius: "2px", flexShrink: 0, boxShadow: "0 0 0 1px rgba(0,0,0,0.12)" }}>
          <rect width="20" height="14" fill="#012169" />
          <path d="M0 0L20 14M20 0L0 14" stroke="#FFFFFF" strokeWidth="2.4" />
          <path d="M0 0L20 14M20 0L0 14" stroke="#C8102E" strokeWidth="1.2" />
          <path d="M10 0V14M0 7H20" stroke="#FFFFFF" strokeWidth="4" />
          <path d="M10 0V14M0 7H20" stroke="#C8102E" strokeWidth="2.2" />
        </svg>
      );
    case "de":
      const [langOpen, setLangOpen] = useState(false);
  const currentLang = SUPPORTED_LANGUAGES.find((item) => item.code === lang) ?? SUPPORTED_LANGUAGES[0];

  return (
        <svg width="20" height="14" viewBox="0 0 20 14" aria-hidden style={{ borderRadius: "2px", flexShrink: 0, boxShadow: "0 0 0 1px rgba(0,0,0,0.12)" }}>
          <rect width="20" height="4.67" fill="#000000" />
          <rect y="4.67" width="20" height="4.67" fill="#DD0000" />
          <rect y="9.33" width="20" height="4.67" fill="#FFCE00" />
        </svg>
      );
    case "nl":
      const [langOpen, setLangOpen] = useState(false);
  const currentLang = SUPPORTED_LANGUAGES.find((item) => item.code === lang) ?? SUPPORTED_LANGUAGES[0];

  return (
        <svg width="20" height="14" viewBox="0 0 20 14" aria-hidden style={{ borderRadius: "2px", flexShrink: 0, boxShadow: "0 0 0 1px rgba(0,0,0,0.12)" }}>
          <rect width="20" height="4.67" fill="#AE1C28" />
          <rect y="4.67" width="20" height="4.67" fill="#FFFFFF" />
          <rect y="9.33" width="20" height="4.67" fill="#21468B" />
        </svg>
      );
    case "ja":
      const [langOpen, setLangOpen] = useState(false);
  const currentLang = SUPPORTED_LANGUAGES.find((item) => item.code === lang) ?? SUPPORTED_LANGUAGES[0];

  return (
        <svg width="20" height="14" viewBox="0 0 20 14" aria-hidden style={{ borderRadius: "2px", flexShrink: 0, boxShadow: "0 0 0 1px rgba(0,0,0,0.12)" }}>
          <rect width="20" height="14" fill="#FFFFFF" />
          <circle cx="10" cy="7" r="4" fill="#BC002D" />
        </svg>
      );
    case "zh-CN":
      const [langOpen, setLangOpen] = useState(false);
  const currentLang = SUPPORTED_LANGUAGES.find((item) => item.code === lang) ?? SUPPORTED_LANGUAGES[0];

  return (
        <svg width="20" height="14" viewBox="0 0 20 14" aria-hidden style={{ borderRadius: "2px", flexShrink: 0, boxShadow: "0 0 0 1px rgba(0,0,0,0.12)" }}>
          <rect width="20" height="14" fill="#DE2910" />
          <polygon points="4.5,2 5.1,3.8 7,3.8 5.5,4.9 6,6.7 4.5,5.6 3,6.7 3.5,4.9 2,3.8 3.9,3.8" fill="#FFDE00" />
        </svg>
      );
    case "fr":
      const [langOpen, setLangOpen] = useState(false);
  const currentLang = SUPPORTED_LANGUAGES.find((item) => item.code === lang) ?? SUPPORTED_LANGUAGES[0];

  return (
        <svg width="20" height="14" viewBox="0 0 20 14" aria-hidden style={{ borderRadius: "2px", flexShrink: 0, boxShadow: "0 0 0 1px rgba(0,0,0,0.12)" }}>
          <rect width="6.67" height="14" fill="#002395" />
          <rect x="6.67" width="6.67" height="14" fill="#FFFFFF" />
          <rect x="13.33" width="6.67" height="14" fill="#ED2939" />
        </svg>
      );
  }
}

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
    const [langOpen, setLangOpen] = useState(false);
  const currentLang = SUPPORTED_LANGUAGES.find((item) => item.code === lang) ?? SUPPORTED_LANGUAGES[0];

  return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onEscape);
    };
  }, [open, mobileOpen]);

  const [langOpen, setLangOpen] = useState(false);
  const currentLang = SUPPORTED_LANGUAGES.find((item) => item.code === lang) ?? SUPPORTED_LANGUAGES[0];

  return (
    <>
      <nav id="site-navigation" ref={panel} aria-label="Navigasi utama" className="site-nav" data-mobile-open={mobileOpen}>
        <ul className="nav-items">
          {navigation.map(({ label, href, items }) => {
            const expanded = open === href;
            const active = pathname === href || pathname.startsWith(`${href}/`);
            const submenuId = `nav-${label.toLowerCase()}`;
            const [langOpen, setLangOpen] = useState(false);
  const currentLang = SUPPORTED_LANGUAGES.find((item) => item.code === lang) ?? SUPPORTED_LANGUAGES[0];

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
      <div data-no-translate style={{ position: "relative", display: "inline-block" }}>
        <button
          type="button"
          onClick={() => setLangOpen((prev) => !prev)}
          aria-expanded={langOpen}
          aria-label="Pilih bahasa"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "6px",
            padding: "6px 10px",
            borderRadius: "4px",
            border: "1px solid currentColor",
            background: "transparent",
            color: "inherit",
            cursor: "pointer",
            fontSize: "12px",
            fontWeight: 700,
          }}
        >
          <FlagIcon code={currentLang.code} />
          <span>{currentLang.short}</span>
          <IoChevronDown aria-hidden />
        </button>
        {langOpen && (
          <ul
            role="menu"
            style={{
              position: "absolute",
              right: 0,
              top: "calc(100% + 6px)",
              minWidth: "160px",
              background: "#faf8f2",
              color: "#2c3322",
              border: "1px solid #dce2ce",
              borderRadius: "6px",
              boxShadow: "0 10px 24px rgba(0,0,0,0.14)",
              padding: "4px",
              margin: 0,
              listStyle: "none",
              zIndex: 60,
            }}
          >
            {SUPPORTED_LANGUAGES.map((item) => (
              <li key={item.code} role="none">
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setLang(item.code);
                    setLangOpen(false);
                  }}
                  style={{
                    width: "100%",
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    padding: "8px 10px",
                    border: "none",
                    borderRadius: "4px",
                    cursor: "pointer",
                    fontSize: "13px",
                    fontWeight: lang === item.code ? 700 : 500,
                    background: lang === item.code ? "#dce2ce" : "transparent",
                    color: "#2c3322",
                    textAlign: "left",
                  }}
                >
                  <FlagIcon code={item.code} />
                  <span>{item.label}</span>
                </button>
              </li>
            ))}
          </ul>
        )}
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
