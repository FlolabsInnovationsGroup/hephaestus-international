import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/contact-form";
import { PageShell } from "@/components/layout/page-shell";
import { ProseParagraph, SectionHeading } from "@/components/ui/typography";
import { JsonLd } from "@/components/seo/json-ld";
import { contactPage, siteConfig } from "@/content/site-content";
import { buildMetadata } from "@/lib/metadata";
import { pageJsonLd } from "@/lib/schema";
import { type } from "@/lib/typography";
import { externalBodyLinkClass } from "@/lib/ui-styles";

const metaDescription = `Contact Hephaestus International, the experiential learning pathway of FloLabs Innovations Group. Email ${siteConfig.contactEmail} or send us a message.`;

export const metadata: Metadata = buildMetadata({
  title: `${contactPage.title} | Hephaestus International`,
  description: metaDescription,
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageShell title={contactPage.heading}>
        <ProseParagraph balance className={`${type.titleLarge} text-foreground`}>
          {contactPage.intro}
        </ProseParagraph>
        <div>
          <SectionHeading as="h2" className="mb-4">
            {contactPage.formTitle}
          </SectionHeading>
          <ContactForm />
        </div>
        <div>
          <SectionHeading as="h2" className="mb-4">
            {contactPage.otherTitle}
          </SectionHeading>
          <ProseParagraph>
            Email:{" "}
            <a
              href={`mailto:${siteConfig.contactEmail}`}
              className="text-brand-primary hover:underline"
            >
              {siteConfig.contactEmail}
            </a>
          </ProseParagraph>
          <ProseParagraph>
            LinkedIn:{" "}
            <a
              href={siteConfig.linkedInUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={externalBodyLinkClass}
            >
              {siteConfig.linkedInLabel}
            </a>
          </ProseParagraph>
        </div>
      </PageShell>
      <JsonLd
        data={pageJsonLd({
          type: "ContactPage",
          name: `${contactPage.title} | Hephaestus International`,
          description: metaDescription,
          path: "/contact",
          trail: [{ name: contactPage.title, path: "/contact" }],
        })}
      />
    </>
  );
}
