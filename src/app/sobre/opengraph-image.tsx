import { createOgImage, ogImageSize } from "@/lib/seo/og-image";

export const alt = "Desenvolvimento web com clareza, organização e responsabilidade. | Souzas Dev";
export const size = ogImageSize;
export const contentType = "image/png";

export default function Image() {
  return createOgImage({
    tag: "Sobre",
    title: "Desenvolvimento web com clareza, organização e responsabilidade.",
    subtitle: "Conheça a Souzas Dev e os princípios que orientam cada projeto.",
    path: "/sobre",
  });
}
