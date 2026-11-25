import { createOgImage, ogImageSize } from "@/lib/seo/og-image";

export const alt = "Sites e soluções web para fortalecer a presença digital do seu negócio. | Souzas Dev";
export const size = ogImageSize;
export const contentType = "image/png";

export default function Image() {
  return createOgImage({
    tag: "Desenvolvimento web · Campo Grande/MS",
    title: "Sites e soluções web para fortalecer a presença digital do seu negócio.",
    subtitle: "Sites institucionais, landing pages, catálogos e soluções personalizadas.",
    path: "/",
  });
}
