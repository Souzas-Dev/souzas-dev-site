import type { Metadata } from "next";
import { Inter } from "next/font/google";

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
  title: "Souzas Dev",
  description: siteConfig.description,
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    siteName: siteConfig.name,
  },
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
        <CodeBackground />
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
