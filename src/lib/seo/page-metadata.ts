import type { Metadata } from "next";

import { siteConfig } from "@/config/site";

type PageMetadataInput = {
  title: string;
  description: string;
  path: string;
};

// Gera a metadata padrão de uma página pública: título, descrição,
// URL canônica e Open Graph coerentes entre si.
export function createPageMetadata({
  title,
  description,
  path,
}: PageMetadataInput): Metadata {
  return {
    title,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      type: "website",
      locale: siteConfig.locale,
      siteName: siteConfig.name,
      title,
      description,
      url: path,
    },
    // Cartão grande no X/Twitter; a imagem vem do opengraph-image da rota.
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}
