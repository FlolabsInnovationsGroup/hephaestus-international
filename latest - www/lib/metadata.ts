import type { Metadata } from "next";
import { seo, siteConfig } from "@/content/site-content";
import { brandLogoPath } from "@/lib/brand-assets";
import { siteImages } from "@/lib/site-images";
import { withBasePath } from "@/lib/site-url";

const socialPreviewImage = siteImages.ogImage;

const siteUrl = siteConfig.url;

export function buildMetadata({
  title,
  description,
  path = "",
  canonical = true,
}: {
  title?: string;
  description?: string;
  path?: string;
  /** false for the root layout, so error pages (404) do not inherit the homepage canonical. */
  canonical?: boolean;
}): Metadata {
  const pageTitle = title ?? seo.defaultTitle;
  const pageDescription = description ?? seo.defaultDescription;
  const url = `${siteUrl}${path}`;

  return {
    title: pageTitle,
    description: pageDescription,
    metadataBase: new URL(siteUrl),
    ...(canonical ? { alternates: { canonical: url } } : {}),
    icons: {
      icon: [{ url: withBasePath(brandLogoPath), type: "image/svg+xml" }],
      shortcut: withBasePath(brandLogoPath),
      apple: withBasePath(brandLogoPath),
    },
    openGraph: {
      type: "website",
      locale: "en_US",
      url,
      siteName: siteConfig.name,
      title: pageTitle,
      description: pageDescription,
      images: [
        {
          url: socialPreviewImage.src,
          width: socialPreviewImage.width,
          height: socialPreviewImage.height,
          alt: `${siteConfig.name}, ${siteConfig.tagline}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description: pageDescription,
      images: [
        { url: socialPreviewImage.src, alt: `${siteConfig.name}, ${siteConfig.tagline}` },
      ],
    },
  };
}
