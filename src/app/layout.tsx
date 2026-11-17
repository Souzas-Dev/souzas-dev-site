import type { Metadata } from "next";

import { CodeBackground } from "@/components/site/code-background";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";

import "./globals.css";
import "./studio.css";

export const metadata: Metadata = {
  title: {
    default: "Souzas Dev",
    template: "%s",
  },
  description:
    "Desenvolvimento web, interfaces digitais e projetos com clareza, identidade e atenção aos detalhes.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>
        <a href="#conteudo-principal" className="studio-skip-link">
          Pular para o conteúdo principal
        </a>
        <CodeBackground />
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
