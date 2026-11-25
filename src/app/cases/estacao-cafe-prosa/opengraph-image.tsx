import { createOgImage, ogImageSize } from "@/lib/seo/og-image";

export const alt = "Estação Café & Prosa | Souzas Dev";
export const size = ogImageSize;
export const contentType = "image/png";

export default function Image() {
  return createOgImage({
    tag: "Estudo conceitual",
    title: "Estação Café & Prosa",
    subtitle: "Interface para uma cafeteria fictícia. Projeto de demonstração.",
    path: "/cases/estacao-cafe-prosa",
    size: "large",
  });
}
