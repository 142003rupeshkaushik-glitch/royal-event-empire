import type { Metadata } from "next";
import { seo, absoluteUrl } from "@/config/seo";
import type { SiteImage } from "@/config/images";

type PageMetaInput = {
  /** Page title without the brand suffix (template adds it). */
  title: string;
  description: string;
  path: string;
  image?: SiteImage;
  keywords?: string[];
  /** Use the title verbatim (no template), e.g. the home page. */
  absoluteTitle?: boolean;
  noIndex?: boolean;
};

/** Builds unique, complete metadata (canonical, Open Graph, Twitter) for a page. */
export function buildMetadata({
  title,
  description,
  path,
  image = seo.defaultImage,
  keywords,
  absoluteTitle,
  noIndex,
}: PageMetaInput): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | ${seo.siteName}`;
  const ogImage = {
    url: image.src.src,
    width: image.src.width,
    height: image.src.height,
    alt: image.alt,
  };
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    keywords,
    alternates: { canonical: absoluteUrl(path) },
    openGraph: {
      type: "website",
      locale: seo.locale,
      siteName: seo.siteName,
      url: absoluteUrl(path),
      title: fullTitle,
      description,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [ogImage.url],
    },
    robots: noIndex ? { index: false, follow: true } : undefined,
  };
}
