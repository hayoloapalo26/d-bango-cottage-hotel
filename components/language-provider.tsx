"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  ReactNode,
} from "react";

export type Language = "id" | "en";

interface LanguageContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  t: (idText: string, enText: string) => string;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(
  undefined
);

// Comprehensive exact-match Indonesian -> English dictionary for D'Bango
const ID_TO_EN: Record<string, string> = {
  // Hero & Home
  "Jelajahi Akomodasi": "Explore Accommodations",
  "Lihat Program Wisata": "View Tour Programs",
  "Wisata susur sungai": "River tubing adventure",
  "Foto ilustrasi": "Illustration photo",
  "Malang, Jawa Timur": "Malang, East Java",
  "Sungai Bango & Kali Talang": "Bango River & Kali Talang",
  "Menginap & Menjelajah": "Stay & Explore",
  "Selamat datang di D'Bango": "Welcome to D'Bango",
  "SELAMAT DATANG DI D'BANGO": "WELCOME TO D'BANGO",
  "Di antara dua sungai,": "Between two rivers,",
  "dekat dengan kota.": "close to the city.",
  "Di antara dua sungai, dekat dengan kota.":
    "Between two rivers, close to the city.",
  "Berada di antara Sungai Bango dan Kali Talang, D'Bango menawarkan suasana alam yang tenang, tak jauh dari pusat Kota Malang. Singgah di cottage atau dormitory, lalu kenali Malang dan Jawa Timur dari sini.":
    "Nestled between the Bango River and Kali Talang, D'Bango offers a serene natural atmosphere not far from downtown Malang. Stay in a cottage or dormitory, then explore Malang and East Java from here.",
  "Mengenal D'Bango": "Discover D'Bango",
  "Pilihan menginap": "Stay options",
  "Dari kamar keluarga sampai dormitory untuk perjalanan bersama.":
    "From family cottages to dormitories for group trips.",
  "Lihat semua akomodasi": "View all accommodations",
  "Jelajahi Malang dari tepi sungai.": "Explore Malang from the riverside.",
  "Ikuti cerita aliran Sungai Bango, mampir ke kampung warga, atau berangkat lebih jauh ke lanskap Jawa Timur.":
    "Follow the story of the Bango River, visit local villages, or venture further into East Java's landscapes.",
  "Fasilitas di D'Bango": "Facilities at D'Bango",
  "Restoran, kafe, pemancingan, dan kolam renang":
    "Restaurant, café, fishing pond, and swimming pool",
  "Sewa kendaraan": "Vehicle rental",
  "Sepeda motor, sepeda, dan mobil": "Motorcycles, bicycles, and cars",
  "Catatan dari Malang": "Notes from Malang",
  "Kamar & Pondok": "Rooms & Cottages",
  "Lihat semua": "View all",
  "Pesan Sekarang": "Book Now",
  "Hubungi Kami": "Contact Us",
  "Lihat Detail": "View Detail",
  "Kapasitas": "Capacity",
  "orang": "guests",
  "/malam": "/night",
  "Mulai dari": "Starting from",

  // Sections & Pages
  "Tentang Kami": "About Us",
  "Fasilitas Kami": "Our Facilities",
  "Layanan Kami": "Our Services",
  "Jelajah Malang": "Explore Malang",
  "Jurnal & Cerita": "Journal & Stories",
  "Reservasi Saya": "My Reservation",
  "Kelola Kamar": "Manage Rooms",
  "Belum Ada Kamar Tersedia": "No Rooms Available Yet",
  "Kembali ke Beranda": "Back to Home",
  "Kirim Pesan": "Send Message",
  "Masuk": "Sign In",
  "Keluar": "Sign Out",
  "Akun": "Account",
  "Beranda": "Home",
  "Tentang": "About",
  "Kamar": "Rooms",
  "Fasilitas": "Facilities",
  "Layanan": "Services",
  "Jelajah": "Explore",
  "Jurnal": "Journal",
  "Kontak": "Contact",
  "Lewati ke konten": "Skip to content",

  // Footer
  "Tautan": "Links",
  "Legal": "Legal",
  "Syarat & Ketentuan": "Terms & Conditions",
  "Metode Pembayaran": "Payment Method",
  "Kebijakan Privasi": "Privacy Policy",
  "Buletin": "Newsletter",
  "Berlangganan": "Subscribe",
};

// Phrase-level replacements for longer or dynamic Indonesian sentences
const PHRASE_REPLACEMENTS: Array<[RegExp, string]> = [
  [/\bSelamat datang di\b/gi, "Welcome to"],
  [/\bMenginap di\b/gi, "Stay at"],
  [/\bJelajahi\b/gi, "Explore"],
  [/\bLihat semua\b/gi, "View all"],
  [/\bSelengkapnya\b/gi, "Read more"],
  [/\bPesan Sekarang\b/gi, "Book Now"],
  [/\bHubungi Kami\b/gi, "Contact Us"],
  [/\bTentang Kami\b/gi, "About Us"],
  [/\bFasilitas\b/gi, "Facilities"],
  [/\bLayanan\b/gi, "Services"],
  [/\bKamar\b/gi, "Rooms"],
  [/\bSungai\b/gi, "River"],
  [/\bMalang, Jawa Timur\b/gi, "Malang, East Java"],
  [/\bJawa Timur\b/gi, "East Java"],
  [/\bKota Malang\b/gi, "Malang City"],
  [/\bmalam\b/gi, "night"],
  [/\borang\b/gi, "guests"],
];

function translateText(original: string): string {
  const trimmed = original.trim();
  if (!trimmed) return original;

  const normalized = trimmed.replace(/[\u2018\u2019]/g, "'");
  const exact = ID_TO_EN[normalized] ?? ID_TO_EN[trimmed];
  if (exact) {
    return original.replace(trimmed, exact);
  }

  let result = original;
  for (const [pattern, replacement] of PHRASE_REPLACEMENTS) {
    result = result.replace(pattern, replacement);
  }
  return result;
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>("id");
  const originalTextMap = useRef<WeakMap<Text, string>>(new WeakMap());

  useEffect(() => {
    const saved = window.localStorage.getItem("dbango-lang");
    if (saved === "id" || saved === "en") {
      setLangState(saved);
      document.documentElement.lang = saved;
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;

    const applyTranslation = (root: Node) => {
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
        acceptNode(node) {
          const parent = node.parentElement;
          if (!parent) return NodeFilter.FILTER_REJECT;
          const tag = parent.tagName;
          if (
            tag === "SCRIPT" ||
            tag === "STYLE" ||
            tag === "NOSCRIPT" ||
            parent.closest("[data-no-translate]")
          ) {
            return NodeFilter.FILTER_REJECT;
          }
          if (!node.nodeValue || !node.nodeValue.trim()) {
            return NodeFilter.FILTER_REJECT;
          }
          return NodeFilter.FILTER_ACCEPT;
        },
      });

      const nodes: Text[] = [];
      let current = walker.nextNode();
      while (current) {
        nodes.push(current as Text);
        current = walker.nextNode();
      }

      for (const textNode of nodes) {
        if (!originalTextMap.current.has(textNode)) {
          originalTextMap.current.set(textNode, textNode.nodeValue || "");
        }
        const original = originalTextMap.current.get(textNode) || "";
        const nextValue = lang === "en" ? translateText(original) : original;
        if (textNode.nodeValue !== nextValue) {
          textNode.nodeValue = nextValue;
        }
      }
    };

    applyTranslation(document.body);

    const observer = new MutationObserver((mutations) => {
      if (lang !== "en") return;
      for (const mutation of mutations) {
        for (const added of mutation.addedNodes) {
          if (added.nodeType === Node.TEXT_NODE) {
            const textNode = added as Text;
            if (!originalTextMap.current.has(textNode)) {
              originalTextMap.current.set(textNode, textNode.nodeValue || "");
            }
            const original = originalTextMap.current.get(textNode) || "";
            const nextValue = translateText(original);
            if (textNode.nodeValue !== nextValue) {
              textNode.nodeValue = nextValue;
            }
          } else if (added.nodeType === Node.ELEMENT_NODE) {
            applyTranslation(added);
          }
        }
      }
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true,
    });

    return () => observer.disconnect();
  }, [lang]);

  const setLang = (next: Language) => {
    setLangState(next);
    window.localStorage.setItem("dbango-lang", next);
    document.documentElement.lang = next;
  };

  const toggleLang = () => {
    setLang(lang === "id" ? "en" : "id");
  };

  const t = (idText: string, enText: string) =>
    lang === "id" ? idText : enText;

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return ctx;
}
