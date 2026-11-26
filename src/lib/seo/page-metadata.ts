import type { Metadata } from "next";

import { siteConfig } from "@/config/site";

type PageMetadataInput = {
  // Título da página sem a marca; " | Souzas Dev" é acrescentado aqui.
  title: string;
  description: string;
  path: string;
  // Usa `title` exatamente como informado, sem acrescentar a marca.
  // Reservado para a home, cujo título já começa com o nome do site.
  absoluteTitle?: boolean;
};

export function formatPageTitle(title: string) {
  return `${title} | ${siteConfig.name}`;
}

// Gera a metadata padrão de uma página pública: título, descrição,
// URL canônica e Open Graph coerentes entre si.
export function createPageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
}: PageMetadataInput): Metadata {
  const fullTitle = absoluteTitle ? title : formatPageTitle(title);

  return {
    title: { absolute: fullTitle },
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      type: "website",
      locale: siteConfig.locale,
      siteName: siteConfig.name,
      title: fullTitle,
      description,
      url: path,
    },
    // Cartão grande no X/Twitter; a imagem vem do opengraph-image da rota.
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
  };
}
