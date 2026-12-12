import { createOgImage, ogImageSize } from "@/lib/seo/og-image";

export const alt = "Moventra, gestão de entregas | Souzas Dev";
export const size = ogImageSize;
export const contentType = "image/png";

export default function Image() {
  return createOgImage({
    tag: "Produto próprio · Ciclo concluído",
    title: "Moventra: gestão de entregas",
    subtitle: "Sistema web com auditoria, segurança e uso offline no celular.",
    path: "/cases/moventra",
  });
}
