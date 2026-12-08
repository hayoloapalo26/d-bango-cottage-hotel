import { getContent } from "@/lib/cms-store";
import { CmsText, CmsImage } from "@/components/editable-content";
import Link from "next/link";
import Navlink from "@/components/navbar/navlink";

export default async function Navbar() {
  return (
    <header className="site-header">
      <div className="site-container header-inner">
        <Link href="/" className="wordmark" aria-label="D’Bango River Cottage & Dorm, beranda">
          <CmsImage src="/dbango/logo.webp" width={46} height={46} alt="" priority />
          <span>
            <strong><CmsText value={"D’Bango River"} /></strong>
            <small><CmsText value={"COTTAGE & DORM"} /></small>
          </span>
        </Link>
        <Navlink translations={Object.fromEntries(Object.entries(await getContent()).filter(([key]) => key.startsWith("text:")))} />
      </div>
    </header>
  );
}
