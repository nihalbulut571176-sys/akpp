import servicesData from "@/data/services.akpp.minsk.json";
import { FooterNote } from "@/components/footer-note";
import { Hero } from "@/components/hero";
import { ServicesExplorer } from "@/components/services-explorer";
import { faqs } from "@/lib/content";
import { buildPageMetadata } from "@/lib/seo";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildItemListSchema,
  buildLocalBusinessSchemas
} from "@/lib/schema";
import type { Service } from "@/types/service";

export const metadata = buildPageMetadata();

const services = servicesData as Service[];

export default function RemontAkppMinskPage() {
  const faqForSchema = faqs.map((item) => ({
    question: item.question,
    answer: item.answer
  }));

  const jsonLd = [
    buildItemListSchema(services),
    buildFaqSchema(faqForSchema),
    buildBreadcrumbSchema(),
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
      <Hero />
      <ServicesExplorer services={services} />
      <FooterNote updatedAt="26 марта 2026" />
    </main>
  );
}
