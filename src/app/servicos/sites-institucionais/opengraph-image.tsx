import { createOgImage, ogImageSize } from "@/lib/seo/og-image";

export const alt = "Sites institucionais | Souzas Dev";
export const size = ogImageSize;
export const contentType = "image/png";

export default function Image() {
  return createOgImage({
    tag: "Serviço",
    title: "Sites institucionais",
    subtitle: "Apresente o negócio, os serviços e os canais de contato com clareza.",
    path: "/servicos/sites-institucionais",
    size: "large",
  });
}
