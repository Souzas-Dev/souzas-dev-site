import type { MetadataRoute } from "next";

import { publicRoutes } from "@/config/routes";
import { siteConfig } from "@/config/site";

// Somente rotas publicadas e válidas, definidas em src/config/routes.ts.
export default function sitemap(): MetadataRoute.Sitemap {
  return publicRoutes.map(({ path, lastModified }) => ({
    url: new URL(path, siteConfig.url).toString(),
    lastModified,
  }));
}
