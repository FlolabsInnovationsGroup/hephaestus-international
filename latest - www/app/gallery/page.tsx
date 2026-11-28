import type { Metadata } from "next";
import { Container, Col, Section } from "@/components/layout/container";
import { ContentColumn } from "@/components/layout/content-column";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { GalleryTile } from "@/components/gallery/gallery-tile";
import { ProseParagraph, SectionHeading } from "@/components/ui/typography";
import { JsonLd } from "@/components/seo/json-ld";
import { galleryItems, galleryPage } from "@/content/site-content";
import { buildMetadata } from "@/lib/metadata";
import { pageJsonLd } from "@/lib/schema";

const metaDescription =
  "Lemnos from above, the Ancient Theatre of Hephaistia, Carl Sagan's Cosmos on Hypatia, Talos and updates from the FloLabs ecosystem in the Hephaestus International gallery.";

export const metadata: Metadata = buildMetadata({
  title: `${galleryPage.title} | Hephaestus International`,
  description: metaDescription,
  path: "/gallery",
});

export default function GalleryPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <Section className="pt-12">
          <Container>
            <ContentColumn centered>
              <SectionHeading as="h1">{galleryPage.heading}</SectionHeading>
            </ContentColumn>
            {galleryItems.length > 0 ? (
              galleryItems.map((item) => (
                <Col key={item.id} span={4} className="mt-6 md:mt-8">
                  <GalleryTile item={item} />
                </Col>
              ))
            ) : (
              <ContentColumn className="mt-8">
                <ProseParagraph className="italic">{galleryPage.empty}</ProseParagraph>
              </ContentColumn>
            )}
          </Container>
        </Section>
      </main>
      <SiteFooter />
      <JsonLd
        data={pageJsonLd({
          type: "CollectionPage",
          name: `${galleryPage.title} | Hephaestus International`,
          description: metaDescription,
          path: "/gallery",
          trail: [{ name: galleryPage.title, path: "/gallery" }],
        })}
      />
    </>
  );
}
