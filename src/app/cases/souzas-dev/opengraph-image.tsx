import { createOgImage, ogImageSize } from "@/lib/seo/og-image";

export const alt = "Nova presença digital da Souzas Dev | Souzas Dev";
export const size = ogImageSize;
export const contentType = "image/png";

export default function Image() {
  return createOgImage({
    tag: "Projeto próprio",
    title: "Nova presença digital da Souzas Dev",
    subtitle: "Reconstrução do site oficial com Next.js, React e TypeScript.",
    path: "/cases/souzas-dev",
  });
}
