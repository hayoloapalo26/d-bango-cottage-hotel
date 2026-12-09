"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  ReactNode,
} from "react";

export type Language = "id" | "en" | "de" | "nl" | "ja" | "zh-CN" | "fr";

export const SUPPORTED_LANGUAGES: readonly {
  code: Language;
  label: string;
  short: string;
}[] = [
  { code: "id", label: "Indonesia", short: "ID" },
  { code: "en", label: "English", short: "EN" },
  { code: "de", label: "Deutsch", short: "DE" },
  { code: "nl", label: "Nederlands", short: "NL" },
  { code: "ja", label: "日本語", short: "JP" },
  { code: "zh-CN", label: "中文", short: "CN" },
  { code: "fr", label: "Français", short: "FR" },
];

const VALID_LANGS = new Set<string>(SUPPORTED_LANGUAGES.map((l) => l.code));

interface LanguageContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  t: (idText: string, enText: string) => string;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(
  undefined
);

// Instant exact-match Indonesian -> English dictionary for core UI
const ID_TO_EN: Record<string, string> = {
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
  "Baca artikel": "Read article",
  "Kamar & Pondok": "Rooms & Cottages",
  "Lihat semua": "View all",
  "Pesan Sekarang": "Book Now",
  "Hubungi Kami": "Contact Us",
  "Lihat Detail": "View Detail",
  "Reservasi Saya": "My Reservation",
  "Kelola Kamar": "Manage Rooms",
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
};

const translationCache = new Map<string, string>();

function normalizeKey(text: string): string {
  return text.trim().replace(/[\u2018\u2019]/g, "'");
}

function isSkippable(text: string): boolean {
  const trimmed = text.trim();
  if (!trimmed || trimmed.length < 2) return true;
  if (/^[\d\s.,:/\-+()%Rp$]+$/.test(trimmed)) return true;
  if (/^https?:\/\//i.test(trimmed)) return true;
  return false;
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>("id");
  const originalTextMap = useRef<WeakMap<Text, string>>(new WeakMap());

  useEffect(() => {
    const saved = window.localStorage.getItem("dbango-lang");
    if (saved && VALID_LANGS.has(saved)) {
      setLangState(saved as Language);
      document.documentElement.lang = saved;
    }
    try {
      const cached = window.sessionStorage.getItem("dbango-tr-cache-v2");
      if (cached) {
        const entries = JSON.parse(cached) as Array<[string, string]>;
        for (const [k, v] of entries) translationCache.set(k, v);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    let cancelled = false;

    const collectTextNodes = (root: Node): Text[] => {
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
        acceptNode(node) {
          const parent = node.parentElement;
          if (!parent) return NodeFilter.FILTER_REJECT;
          const tag = parent.tagName;
          if (
            tag === "SCRIPT" ||
            tag === "STYLE" ||
            tag === "NOSCRIPT" ||
            tag === "TEXTAREA" ||
            tag === "INPUT" ||
            parent.closest("[data-no-translate]")
          ) {
            return NodeFilter.FILTER_REJECT;
          }
          if (!node.nodeValue || isSkippable(node.nodeValue)) {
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
      return nodes;
    };

    const translateNodes = async (root: Node) => {
      const nodes = collectTextNodes(root);
      const pendingNodes: Array<{ node: Text; trimmed: string; original: string }> = [];
      const missingTexts = new Set<string>();

      for (const textNode of nodes) {
        if (!originalTextMap.current.has(textNode)) {
          originalTextMap.current.set(textNode, textNode.nodeValue || "");
        }
        const original = originalTextMap.current.get(textNode) || "";

        if (lang === "id") {
          if (textNode.nodeValue !== original) {
            textNode.nodeValue = original;
          }
          continue;
        }

        const trimmed = original.trim();
        const normalized = normalizeKey(original);
        const cacheKey = `${lang}::${trimmed}`;
        const exact =
          (lang === "en" ? ID_TO_EN[normalized] ?? ID_TO_EN[trimmed] : undefined) ??
          translationCache.get(cacheKey);

        if (exact) {
          const nextValue = original.replace(trimmed, exact);
          if (textNode.nodeValue !== nextValue) {
            textNode.nodeValue = nextValue;
          }
        } else {
          pendingNodes.push({ node: textNode, trimmed, original });
          missingTexts.add(trimmed);
        }
      }

      if (lang === "id" || missingTexts.size === 0) return;

      const batch = Array.from(missingTexts);
      for (let i = 0; i < batch.length; i += 40) {
        if (cancelled) return;
        const slice = batch.slice(i, i + 40);
        try {
          const res = await fetch("/api/translate", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ texts: slice, target: lang }),
          });
          if (!res.ok || cancelled) continue;
          const data = (await res.json()) as { translations?: string[] };
          const results = data.translations ?? [];
          slice.forEach((src, idx) => {
            const translated = results[idx];
            if (translated && translated.trim()) {
              translationCache.set(`${lang}::${src}`, translated);
            }
          });
        } catch {
          // keep original text on network error
        }
      }

      if (cancelled) return;

      for (const { node, trimmed, original } of pendingNodes) {
        const translated = translationCache.get(`${lang}::${trimmed}`);
        if (translated) {
          const nextValue = original.replace(trimmed, translated);
          if (node.nodeValue !== nextValue) {
            node.nodeValue = nextValue;
          }
        }
      }

      try {
        window.sessionStorage.setItem(
          "dbango-tr-cache-v2",
          JSON.stringify(Array.from(translationCache.entries()).slice(-500))
        );
      } catch {
        // ignore storage quota errors
      }
    };

    void translateNodes(document.body);

    const observer = new MutationObserver((mutations) => {
      if (lang === "id") return;
      for (const mutation of mutations) {
        for (const added of mutation.addedNodes) {
          if (added.nodeType === Node.ELEMENT_NODE) {
            void translateNodes(added);
          }
        }
      }
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true,
    });

    return () => {
      cancelled = true;
      observer.disconnect();
    };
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
