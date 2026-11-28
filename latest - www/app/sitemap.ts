import type { MetadataRoute } from "next";
import { siteConfig } from "@/content/site-content";
import { getAllProjectIds } from "@/lib/projects";
import { getAllInternships } from "@/lib/strapi";

export const dynamic = "force-static";

/**
 * Only real content dates are emitted as lastmod (Strapi updatedAt for internships).
 * Static pages and projects have no tracked edit date, so lastModified is omitted
 * rather than stamping every URL with the build time. changefreq/priority are
 * ignored by Google and are left out.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = siteConfig.url.replace(/\/$/, "");
  const internships = await getAllInternships();

  const entry = (route: string, lastModified?: string): MetadataRoute.Sitemap[number] => {
    const date = lastModified ? new Date(lastModified) : undefined;
    return {
      url: `${base}${route}`,
      ...(date && !Number.isNaN(date.getTime()) ? { lastModified: date } : {}),
    };
  };

  return [
    entry(""),
    entry("/about"),
    entry("/projects"),
    ...getAllProjectIds().map((id) => entry(`/projects/${id}`)),
    entry("/internships"),
    ...internships.map((item) => entry(`/internships/${item.slug}`, item.updatedAt)),
    entry("/gallery"),
    entry("/contact"),
  ];
}
