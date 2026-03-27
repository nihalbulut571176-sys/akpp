import type { Metadata } from "next";

const siteUrl = "https://example.com";

export const pageMetadata = {
  title: "Ремонт АКПП в Минске — 8 сервисов, цены, карта и сравнение",
  description:
    "Честный обзор сервисов по ремонту АКПП в Минске. Сравнили цены, гарантии, условия и отметили плюсы и минусы. Выберите ближайший сервис на карте.",
  canonical: `${siteUrl}/remont-akpp-minsk`
};

export function buildPageMetadata(): Metadata {
  return {
    title: pageMetadata.title,
    description: pageMetadata.description,
    alternates: {
      canonical: pageMetadata.canonical
    },
    openGraph: {
      title: pageMetadata.title,
      description: pageMetadata.description,
      url: pageMetadata.canonical,
      type: "article",
      locale: "ru_BY",
      siteName: "АКПП Минск"
    },
    twitter: {
      card: "summary_large_image",
      title: pageMetadata.title,
      description: pageMetadata.description
    }
  };
}
