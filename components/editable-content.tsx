import Image, { type ImageProps } from "next/image";
import { getContent } from "@/lib/cms-store";
import { cmsTextKey, cmsImageKey } from "@/lib/cms-keys";
import { cmsAssetUrl } from "@/lib/cms-fields";
import type { ReactNode } from "react";

export async function CmsText({ value, children }: { value: string; children?: ReactNode }) {
  return (await getContent())[cmsTextKey(value)] ?? children ?? value;
}

export async function CmsImage({ src, alt, ...props }: ImageProps & { src: string }) {
  const content = await getContent();
  const replacement = content[cmsImageKey(src)];
  return <Image {...props} src={replacement ? cmsAssetUrl(src) : src} alt={content[cmsTextKey(alt)] ?? alt} unoptimized={Boolean(replacement) || props.unoptimized} />;
}

export async function CmsCaption({ src, className }: { src: string; className: string }) {
  if ((await getContent())[cmsImageKey(src)]) return null;
  return <span className={className}><CmsText value="Foto ilustrasi" /></span>;
}
