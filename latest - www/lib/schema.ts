/**
 * schema.org structured data built only from facts already published on the site
 * (content/site-content.ts). URLs use siteConfig.url, the same base as the canonical tags.
 */
import { aboutPage, seo, siteConfig, socialMediaLinks } from "@/content/site-content";
import { brandLogoPath } from "@/lib/brand-assets";

const siteUrl = siteConfig.url.replace(/\/$/, "");

export const organizationId = `${siteUrl}/#organization`;
export const websiteId = `${siteUrl}/#website`;

/** Absolute URL for a site path ("" or "/about"). */
export function absoluteUrl(path = ""): string {
  return path ? `${siteUrl}${path}` : `${siteUrl}/`;
}

/** Sitewide Organization + WebSite graph (rendered once from the root layout). */
export function siteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "EducationalOrganization",
        "@id": organizationId,
        name: siteConfig.name,
        alternateName: `${siteConfig.name} - ${siteConfig.tagline}`,
        slogan: siteConfig.tagline,
        url: absoluteUrl(),
        logo: {
          "@type": "ImageObject",
          url: `${siteUrl}${brandLogoPath}`,
        },
        image: `${siteUrl}/og-image.png`,
        description: aboutPage.description,
        email: siteConfig.contactEmail,
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "customer support",
          email: siteConfig.contactEmail,
          url: absoluteUrl("/contact"),
        },
        address: {
          "@type": "PostalAddress",
          addressLocality: "Lemnos",
          addressCountry: "GR",
        },
        parentOrganization: {
          "@type": "Organization",
          name: "FloLabs Innovations Group",
          url: aboutPage.floLabs.href,
          // The linked social profiles are FloLabs-branded accounts.
          sameAs: socialMediaLinks.map((link) => link.href),
        },
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: absoluteUrl(),
        name: siteConfig.name,
        description: seo.defaultDescription,
        inLanguage: "en",
        publisher: { "@id": organizationId },
      },
    ],
  };
}

type Crumb = { name: string; path: string };

/**
 * Page-level graph: a typed WebPage node plus a BreadcrumbList
 * (Home first, then the given trail; the last crumb is the current page).
 */
export function pageJsonLd({
  type = "WebPage",
  name,
  description,
  path,
  trail,
}: {
  type?: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage";
  name: string;
  description?: string;
  path: string;
  trail: Crumb[];
}) {
  const url = absoluteUrl(path);
  const crumbs: Crumb[] = [{ name: "Home", path: "" }, ...trail];

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": type,
        "@id": `${url}#webpage`,
        url,
        name,
        ...(description ? { description } : {}),
        inLanguage: "en",
        isPartOf: { "@id": websiteId },
        about: { "@id": organizationId },
        breadcrumb: { "@id": `${url}#breadcrumb` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: crumbs.map((crumb, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: crumb.name,
          item: absoluteUrl(crumb.path),
        })),
      },
    ],
  };
}
