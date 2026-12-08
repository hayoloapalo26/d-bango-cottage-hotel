import { CmsText } from "@/components/editable-content";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-[65vh] flex items-center justify-center px-4">
      <div className="bg-brand-cream-soft border border-brand-sage-light rounded-sm shadow-sm p-10 text-center max-w-md w-full">
        <p className="text-6xl font-extrabold text-brand-sage mb-2">404</p>
        <h1 className="text-2xl font-bold text-brand-wood mb-2">
          <CmsText value={"Halaman tidak ditemukan"} />
        </h1>
        <p className="text-gray-600 mb-6">
          <CmsText value={"Kembali ke beranda untuk melihat akomodasi dan program D’Bango."} />
        </p>
        <Link
          href="/"
          className="inline-block px-8 py-3 bg-brand-sage text-white font-semibold rounded-sm hover:bg-brand-sage-dark transition-colors"
        >
          <CmsText value={"Kembali ke Beranda"} />
        </Link>
      </div>
    </div>
  );
}
