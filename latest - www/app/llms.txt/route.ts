import { aboutPage, contactPage, galleryPage, siteConfig } from "@/content/site-content";
import { getProjectTileIntro, getProjectsCatalogSorted } from "@/lib/projects";
import { getAllInternships } from "@/lib/strapi";

export const dynamic = "force-static";

/** /llms.txt: a plain markdown map of the site for AI agents, built from site content. */
export async function GET() {
  const base = siteConfig.url.replace(/\/$/, "");
  const internships = (await getAllInternships()).filter((item) => item.status === "Open");

  const lines: string[] = [
    `# ${siteConfig.name}`,
    "",
    `> ${aboutPage.intro}`,
    "",
    `${siteConfig.name} (${siteConfig.tagline}) is part of FloLabs Innovations Group (${aboutPage.floLabs.href}).`,
    "",
    "## About",
    "",
    `- [${aboutPage.title}](${base}/about): ${aboutPage.description}`,
    `- [${galleryPage.title}](${base}/gallery): photos, reels and stories from Lemnos, Greece, and the FloLabs ecosystem`,
    "",
    "## Projects",
    "",
    ...getProjectsCatalogSorted().map((project) => {
      const intro = getProjectTileIntro(project);
      return `- [${project.title}](${base}/projects/${project.id})${intro ? `: ${intro}` : ""}`;
    }),
    "",
    "## Open internships",
    "",
    `- [All internship positions](${base}/internships)`,
    ...internships.map((item) => {
      const details = [item.location, item.duration].filter(Boolean).join(", ");
      return `- [${item.title}](${base}/internships/${item.slug})${details ? `: ${details}` : ""}`;
    }),
    "",
    "## Contact",
    "",
    `- [${contactPage.title}](${base}/contact)`,
    `- Email: ${siteConfig.contactEmail}`,
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
