import type { MetadataRoute } from "next";

import { siteConfig } from "@/config/site";

// Somente rotas publicadas e válidas (ver docs/ROUTES.md).
// Ao publicar uma nova página, adicione o caminho aqui.
const publicRoutes = [
  "/",
  "/sobre",
  "/servicos",
  "/servicos/sites-institucionais",
  "/servicos/landing-pages",
  "/servicos/catalogos-cardapios",
  "/cases",
  "/cases/souzas-dev",
  "/cases/estacao-cafe-prosa",
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  return publicRoutes.map((path) => ({
    url: new URL(path, siteConfig.url).toString(),
  }));
}
