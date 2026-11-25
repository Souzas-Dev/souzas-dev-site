import { createOgImage, ogImageSize } from "@/lib/seo/og-image";

export const alt = "Projetos que mostram como uma ideia ganha estrutura. | Souzas Dev";
export const size = ogImageSize;
export const contentType = "image/png";

export default function Image() {
  return createOgImage({
    tag: "Projetos",
    title: "Projetos que mostram como uma ideia ganha estrutura.",
    subtitle: "Projetos próprios e estudos conceituais da Souzas Dev.",
    path: "/cases",
  });
}
