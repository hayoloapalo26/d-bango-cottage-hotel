import { CmsText, CmsImage, CmsCaption } from "@/components/editable-content";
import HeroCarousel from "@/components/hero-carousel";
import Link from "next/link";
import { IoArrowForward, IoCompassOutline, IoLocationOutline, IoWaterOutline } from "react-icons/io5";

const heroSlides = [
  {
    src: "/dbango/cottage-riverside.webp",
    alt: "Ilustrasi deretan cottage kayu di tengah pepohonan",
    label: "cottage tepi sungai",
  },
  {
    src: "/dbango/cottage-garden.webp",
    alt: "Ilustrasi cottage dengan taman dan pepohonan",
    label: "taman cottage",
  },
  {
    src: "/dbango/river-heritage.webp",
    alt: "Ilustrasi susur sungai di antara pepohonan",
    label: "wisata susur sungai",
  },
];

export default function Hero() {
  const slides = heroSlides.map(({ src, alt, label }, index) => ({
    label,
    image: (
      <CmsImage
        src={src}
        alt={alt}
        fill
        sizes="100vw"
        priority={index === 0}
        fetchPriority={index === 0 ? undefined : "low"}
        className="hero-image"
      />
    ),
    caption: <CmsCaption src={src} className="hero-image-credit" />,
  }));

  return (
    <>
      <HeroCarousel slides={slides}>
        <div className="site-container hero-inner">
          <p className="eyebrow hero-label" lang="en"><CmsText value={"Cottage & Dorm"} /> <span aria-hidden /> <CmsText value={"Malang, East Java"} /></p>
          <h1 id="home-title" lang="en"><CmsText value="Stay, Explore & Experience Malang.">Stay, Explore &amp; <em>Experience Malang.</em></CmsText></h1>
          <p className="hero-summary" lang="en"><CmsText value={"A riverside destination for accommodation, nature exploration and local experiences."} /></p>
          <div className="hero-actions">
            <Link className="button button-light" href="/room"><CmsText value={"Jelajahi Akomodasi"} /> <IoArrowForward aria-hidden /></Link>
            <Link className="button button-glass" href="/explore"><CmsText value={"Lihat Program Wisata"} /></Link>
          </div>
        </div>
      </HeroCarousel>
      <div className="hero-strip">
        <ul className="site-container hero-strip-inner">
          <li><IoLocationOutline aria-hidden /> <CmsText value={"Malang, Jawa Timur"} /></li>
          <li><IoWaterOutline aria-hidden /> <CmsText value={"Sungai Bango & Kali Talang"} /></li>
          <li><IoCompassOutline aria-hidden /> <CmsText value={"Menginap & Menjelajah"} /></li>
        </ul>
      </div>
    </>
  );
}
