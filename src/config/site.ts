// Endereço público usado em URLs absolutas (canonical, Open Graph,
// sitemap e robots). Pode ser sobrescrito pela variável SITE_URL no
// ambiente de build, por exemplo para um ambiente de homologação.
// new URL() interrompe o build se o valor for inválido.
const DEFAULT_SITE_URL = "https://souzasdev.com";

export const siteConfig = {
  name: "Souzas Dev",
  description:
    "Desenvolvimento web com organização, transparência e responsabilidade.",
  locale: "pt_BR",
  url: new URL(process.env.SITE_URL ?? DEFAULT_SITE_URL),
} as const;
