import catalog from "./cms-fields.json";
import { cmsImageKey, cmsTextKey } from "./cms-keys";

export type Field = { kind: string; value: string; key: string; label?: string };
export const styleFields: Field[] = [
  { kind: "color", key: "style:ink", value: "#26382e", label: "Warna teks utama" },
  { kind: "color", key: "style:background", value: "#fdfdf9", label: "Warna latar" },
  { kind: "color", key: "style:accent", value: "#426471", label: "Warna aksen" },
  { kind: "color", key: "style:buttons", value: "#253a2f", label: "Warna tombol utama" },
];
export const contactFields: Field[] = [
  { kind: "setting", key: "contact:email", value: "", label: "Email reservasi" },
  { kind: "setting", key: "contact:whatsapp", value: "", label: "Nomor WhatsApp dengan kode negara" },
  { kind: "setting", key: "contact:address", value: "", label: "Alamat lengkap" },
  { kind: "setting", key: "contact:maps", value: "", label: "Tautan HTTPS Google Maps" },
];
export const editorSections: Record<string, Field[]> = {
  ...Object.fromEntries(Object.entries(catalog).map(([section, fields]) => [
    section, fields.map(({ kind, value }) => ({
      kind, value, key: kind === "image" ? cmsImageKey(value) : cmsTextKey(value),
    })),
  ])),
  "Kontak resmi": contactFields,
  "Warna website": styleFields,
};

export function getEditorField(key: string) {
  return Object.values(editorSections).flat().find((field) => field.key === key);
}

export function cmsAssetUrl(path: string) {
  return "/api/content/image?path=" + encodeURIComponent(path);
}
