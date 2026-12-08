import { CmsText } from "@/components/editable-content";
import Link from "next/link";
import { IoArrowForward, IoBicycleOutline, IoRestaurantOutline, IoWaterOutline } from "react-icons/io5";
import Hero from "@/components/hero";
import { ContentCard, SitePhoto } from "@/components/site-content";
import { explore, stay } from "@/lib/catalog";
import { journalArticles, journalCategories } from "@/lib/journal";

export default function Home() {
  const riverTour = explore[0];
  const selectedArticles = journalArticles.filter(({ category }) => ["history", "river-heritage", "culinary"].includes(category));

  return (
    <>
      <Hero />
      <section className="site-container intro-section">
        <IoWaterOutline className="intro-icon" aria-hidden />
        <p className="eyebrow"><CmsText value={"Selamat datang di D’Bango"} /></p>
        <h2><CmsText value={"Di antara dua sungai,"} /><br className="intro-break" /> <CmsText value={"dekat dengan kota."} /></h2>
        <p className="section-copy"><CmsText value={"Berada di antara Sungai Bango dan Kali Talang, D’Bango menawarkan suasana alam yang tenang, tak jauh dari pusat Kota Malang. Singgah di cottage atau dormitory, lalu kenali Malang dan Jawa Timur dari sini."} /></p>
        <Link href="/about" className="text-link"><CmsText value={"Mengenal D’Bango"} /> <IoArrowForward aria-hidden /></Link>
      </section>

      <section className="site-section section-tinted">
        <div className="site-container">
          <div className="section-heading">
            <div>
              <p className="eyebrow"><CmsText value={"Stay"} /></p>
              <h2><CmsText value={"Pilihan menginap"} /></h2>
              <p><CmsText value={"Dari kamar keluarga sampai dormitory untuk perjalanan bersama."} /></p>
            </div>
            <Link href="/room" className="text-link"><CmsText value={"Lihat semua akomodasi"} /> <IoArrowForward aria-hidden /></Link>
          </div>
          <div className="card-grid">
            {stay.map((item) => <ContentCard key={item.slug} {...item} href={`/room/${item.slug}`} />)}
          </div>
        </div>
      </section>

      <section className="site-container site-section feature-section">
        <SitePhoto image={riverTour.image} imageAlt={riverTour.imageAlt} sizes="(max-width: 740px) 100vw, 56vw" />
        <div className="feature-copy">
          <p className="eyebrow"><CmsText value={"Explore"} /></p>
          <h2><CmsText value={"Jelajahi Malang dari tepi sungai."} /></h2>
          <p><CmsText value={"Ikuti cerita aliran Sungai Bango, mampir ke kampung warga, atau berangkat lebih jauh ke lanskap Jawa Timur."} /></p>
          <Link href="/explore" className="button button-primary"><CmsText value={"Lihat Program Wisata"} /> <IoArrowForward aria-hidden /></Link>
        </div>
      </section>

      <div className="site-container home-utilities">
        <Link href="/facilities"><IoRestaurantOutline aria-hidden /><span><strong><CmsText value={"Fasilitas di D’Bango"} /></strong><small><CmsText value={"Restoran, kafe, pemancingan, dan kolam renang"} /></small></span><IoArrowForward aria-hidden /></Link>
        <Link href="/services"><IoBicycleOutline aria-hidden /><span><strong><CmsText value={"Sewa kendaraan"} /></strong><small><CmsText value={"Sepeda motor, sepeda, dan mobil"} /></small></span><IoArrowForward aria-hidden /></Link>
      </div>

      <section className="site-section section-tinted">
        <div className="site-container">
          <div className="section-heading">
            <div>
              <p className="eyebrow"><CmsText value={"Journal"} /></p>
              <h2><CmsText value={"Catatan dari Malang"} /></h2>
              <p><CmsText value={"Cerita kota, sungai, dan keseharian warga untuk menemani perjalanan Anda."} /></p>
            </div>
            <Link href="/journal" className="text-link"><CmsText value={"Jelajahi journal"} /> <IoArrowForward aria-hidden /></Link>
          </div>
          <div className="card-grid">
            {selectedArticles.map((article) => <ContentCard key={article.slug} {...article} href={`/journal/${article.slug}`} label={journalCategories.find(({ slug }) => slug === article.category)?.title} action="Baca artikel" />)}
          </div>
        </div>
      </section>
    </>
  );
}
