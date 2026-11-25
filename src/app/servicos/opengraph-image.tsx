import { createOgImage, ogImageSize } from "@/lib/seo/og-image";

export const alt = "Soluções web para cada momento do seu negócio. | Souzas Dev";
export const size = ogImageSize;
export const contentType = "image/png";

export default function Image() {
  return createOgImage({
    tag: "Serviços",
    title: "Soluções web para cada momento do seu negócio.",
    subtitle: "Sites institucionais, landing pages, catálogos, portfólios e integrações.",
    path: "/servicos",
  });
}
