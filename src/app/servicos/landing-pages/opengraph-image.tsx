import { createOgImage, ogImageSize } from "@/lib/seo/og-image";

export const alt = "Landing pages | Souzas Dev";
export const size = ogImageSize;
export const contentType = "image/png";

export default function Image() {
  return createOgImage({
    tag: "Serviço",
    title: "Landing pages",
    subtitle: "Campanhas, ofertas e lançamentos com foco no objetivo.",
    path: "/servicos/landing-pages",
    size: "large",
  });
}
