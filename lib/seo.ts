import type { Metadata } from "next";

import { siteUrl } from "@/lib/site";
import type { ReviewPageContent } from "@/lib/content";

export function buildPageMetadata(content: ReviewPageContent): Metadata {
  const canonical = `${siteUrl}${content.path}`;

  return {
    title: content.metadata.title,
    description: content.metadata.description,
    alternates: {
      canonical
    },
    openGraph: {
      title: content.metadata.ogTitle,
      description: content.metadata.description,
      url: canonical,
      type: "article",
      locale: "ru_BY",
      siteName: "Трансмиссии Минск"
    },
    twitter: {
      card: "summary_large_image",
      title: content.metadata.ogTitle,
      description: content.metadata.description
    }
  };
}
