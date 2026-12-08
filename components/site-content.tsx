import { CmsText, CmsImage, CmsCaption } from "@/components/editable-content";
import Link from "next/link";
import { IoArrowForward, IoChevronForward } from "react-icons/io5";

export function PageHeading({ title, description, parent }: {
  title: string;
  description?: string;
  parent?: { title: string; href: string };
}) {
  return (
    <div className="page-heading">
      <div className="site-container">
        <nav className="breadcrumbs" aria-label="Jejak navigasi">
          <Link href="/"><CmsText value={"Beranda"} /></Link>
          <IoChevronForward aria-hidden />
          {parent && <><Link href={parent.href}><CmsText value={parent.title} /></Link><IoChevronForward aria-hidden /></>}
          <span aria-current="page"><CmsText value={title} /></span>
        </nav>
        <h1><CmsText value={title} /></h1>
        {description && <p><CmsText value={description} /></p>}
      </div>
    </div>
  );
}

export function SitePhoto({ image, imageAlt, className = "", priority = false, sizes }: {
  image: string;
  imageAlt: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
}) {
  return (
    <figure className={`site-photo ${className}`}>
      <CmsImage src={`/dbango/${image}.webp`} alt={imageAlt} fill priority={priority}
        sizes={sizes ?? "(max-width: 740px) 100vw, (max-width: 1100px) 50vw, 420px"} />
      <CmsCaption src={`/dbango/${image}.webp`} className="image-credit" />
    </figure>
  );
}

export function ContentCard({ title, summary, image, imageAlt, href, label, action = "Lihat detail" }: {
  title: string;
  summary: string;
  image: string;
  imageAlt: string;
  href: string;
  label?: string;
  action?: string;
}) {
  return (
    <article className="content-card">
      <Link href={href} className="card-image-link" aria-label={title}><SitePhoto image={image} imageAlt={imageAlt} /></Link>
      <div className="card-copy">
        {label && <p className="eyebrow"><CmsText value={label} /></p>}
        <h3><Link href={href}><CmsText value={title} /></Link></h3>
        <p><CmsText value={summary} /></p>
        <Link className="text-link card-action" href={href} aria-label={`${action} ${title}`}><CmsText value={action} /> <IoArrowForward aria-hidden /></Link>
      </div>
    </article>
  );
}
