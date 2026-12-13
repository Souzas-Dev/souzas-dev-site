import { createOgImage, ogImageSize } from "@/lib/seo/og-image";

export const alt = "Suporte técnico em Campo Grande | Souzas Dev";
export const size = ogImageSize;
export const contentType = "image/png";

export default function Image() {
  return createOgImage({
    tag: "Serviço",
    title: "Suporte técnico",
    subtitle: "Computadores, Wi-Fi e impressoras em Campo Grande/MS.",
    path: "/servicos/suporte-tecnico",
    size: "large",
  });
}
