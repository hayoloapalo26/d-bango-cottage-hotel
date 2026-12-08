import { CmsText, CmsImage } from "@/components/editable-content";
import Link from "next/link";
import { IoArrowForward, IoLocationOutline } from "react-icons/io5";
import { navigation } from "@/lib/site";
import { isOnlineBookingConfigured } from "@/lib/booking-config";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-container footer-grid">
        <div>
          <Link href="/" className="wordmark footer-wordmark" aria-label="D’Bango River Cottage & Dorm, beranda">
            <CmsImage src="/dbango/logo.webp" width={48} height={48} alt="" />
            <span><strong><CmsText value={"D’Bango River"} /></strong><small><CmsText value={"COTTAGE & DORM"} /></small></span>
          </Link>
          <p><CmsText value={"Tempat singgah di antara Sungai Bango dan Kali Talang untuk menginap dan mengenal Malang lebih dekat."} /></p>
        </div>
        <div>
          <h2><CmsText value={"Jelajahi D’Bango"} /></h2>
          <ul className="footer-links">
            {navigation.map(({ href, label }) => <li key={href}><Link href={href}><CmsText value={label} /></Link></li>)}
          </ul>
        </div>
        <div>
          <h2><CmsText value={"Rencanakan kunjungan"} /></h2>
          <p className="footer-location"><IoLocationOutline aria-hidden /> <CmsText value={"Malang, Jawa Timur"} /></p>
          <p><Link href="/contact"><CmsText value={"Kontak & Lokasi"} /> <IoArrowForward aria-hidden /></Link></p>
          {isOnlineBookingConfigured() && <p><Link href="/signin"><CmsText value={"Masuk ke akun"} /></Link></p>}
          <p><Link href="/admin/login">Login Admin</Link></p>
        </div>
      </div>
      <div className="site-container footer-bottom">
        <span>© {new Date().getFullYear()} <CmsText value={"D’Bango River Cottage & Dorm"} /></span>
        <span data-no-translate style={{ fontSize: "12px", opacity: 0.78, letterSpacing: "0.02em" }}>
          Developed by <strong>M2HA Technology Solution</strong>
        </span>
        <Link href="/booking"><CmsText value={"Book Now"} /> <IoArrowForward aria-hidden /></Link>
      </div>
    </footer>
  );
}
