import type { Service } from "@/types/service";

const siteUrl = "https://example.com";

export function buildItemListSchema(services: Service[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: services.map((service, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: `${siteUrl}/remont-akpp-minsk#${service.id}`,
      name: service.name
    }))
  };
}

export function buildFaqSchema(faqs: Array<{ question: string; answer: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer
      }
    }))
  };
}

export function buildBreadcrumbSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Главная",
        item: siteUrl
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Ремонт АКПП в Минске",
        item: `${siteUrl}/remont-akpp-minsk`
      }
    ]
  };
}

export function buildLocalBusinessSchemas(services: Service[]) {
  return services.map((service) => ({
    "@context": "https://schema.org",
    "@type": "AutoRepair",
    name: service.name,
    url: service.site,
    telephone: service.phoneTracking,
    address: service.addresses[0]
      ? {
          "@type": "PostalAddress",
          addressLocality: "Минск",
          streetAddress: service.addresses[0],
          addressCountry: "BY"
        }
      : undefined,
    areaServed: "Минск",
    openingHours: service.hours,
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: service.rating,
      bestRating: 5
    },
    priceRange: service.priceFrom
  }));
}
