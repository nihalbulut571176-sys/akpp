import type { Metadata } from "next";

import { FooterNote } from "@/components/footer-note";
import { Hero } from "@/components/hero";
import { ServicesExplorer } from "@/components/services-explorer";
import { reviewPages } from "@/lib/content";
import { buildPageMetadata } from "@/lib/seo";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildItemListSchema,
  buildLocalBusinessSchemas
} from "@/lib/schema";
import { getPublicServicesByType } from "@/lib/services";
import type { ServiceType } from "@/types/service";

type ReviewPageProps = {
  serviceType: ServiceType;
};

export function getReviewMetadata(serviceType: ServiceType): Metadata {
  return buildPageMetadata(reviewPages[serviceType]);
}

export function ReviewPage({ serviceType }: ReviewPageProps) {
  const content = reviewPages[serviceType];
  const services = getPublicServicesByType(serviceType);

  const jsonLd = [
    buildItemListSchema(services, content),
    buildFaqSchema(content.faq.items),
    buildBreadcrumbSchema(content),
    ...buildLocalBusinessSchemas(services)
  ];

  return (
    <main className="pb-10">
      {jsonLd.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <Hero content={content.hero} />
      <ServicesExplorer services={services} content={content} />
      <FooterNote updatedAt={content.footerUpdatedAt} />
    </main>
  );
}
