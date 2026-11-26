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
  // `||` (e não `??`) para que SITE_URL vazia, como no .env.example,
  // também use o padrão.
  url: new URL(process.env.SITE_URL || DEFAULT_SITE_URL),
  // Cor da interface do navegador no celular (mesma de --background).
  themeColor: "#080a12",
  founder: {
    name: "Eduardo Souza",
    role: "Fundador e Desenvolvedor Web",
  },
  contact: {
    email: "contato@souzasdev.com",
    city: "Campo Grande",
    region: "MS",
    country: "BR",
  },
  social: [
    { label: "GitHub", href: "https://github.com/Souzas-Dev" },
    { label: "Instagram", href: "https://www.instagram.com/souzasdev/" },
  ],
} as const;
