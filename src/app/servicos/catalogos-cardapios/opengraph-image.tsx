import { createOgImage, ogImageSize } from "@/lib/seo/og-image";

export const alt = "Catálogos e cardápios | Souzas Dev";
export const size = ogImageSize;
export const contentType = "image/png";

export default function Image() {
  return createOgImage({
    tag: "Serviço",
    title: "Catálogos e cardápios",
    subtitle: "Produtos e serviços organizados numa experiência responsiva.",
    path: "/servicos/catalogos-cardapios",
    size: "large",
  });
}
