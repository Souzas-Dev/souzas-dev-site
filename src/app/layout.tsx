import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";

import { StructuredData } from "@/components/seo/structured-data";
import { CodeBackground } from "@/components/site/code-background";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { siteConfig } from "@/config/site";

import "./globals.css";

// Baixada no build e servida pelo próprio site (sem requisição ao
// Google em tempo de execução). Exposta como --font-inter no CSS.
const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: siteConfig.url,
  // Páginas públicas usam createPageMetadata (título completo); o
  // modelo vale para as demais, como a 404.
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    siteName: siteConfig.name,
  },
};

export const viewport: Viewport = {
  themeColor: siteConfig.themeColor,
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      data-scroll-behavior="smooth"
      className={inter.variable}
    >
      <body>
        {/* Primeiro elemento focável: leva direto ao conteúdo principal. */}
        <a className="skip-link" href="#conteudo-principal">
          Pular para o conteúdo
        </a>
        <StructuredData />
        <CodeBackground />
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
