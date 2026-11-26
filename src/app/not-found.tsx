import type { Metadata } from "next";

import { ServicePageHero } from "@/components/service-page/service-page-sections";

export const metadata: Metadata = {
  title: "Página não encontrada",
  robots: {
    index: false,
  },
};

export default function NotFound() {
  return (
    <main id="conteudo-principal">
      <ServicePageHero
        eyebrow="Erro 404"
        title="Página não encontrada."
        paragraphs={[
          "O endereço acessado não existe ou ainda não foi publicado.",
          "Use o menu acima ou volte para a página inicial para continuar navegando.",
        ]}
        action={{ href: "/", label: "Voltar ao início" }}
      />
    </main>
  );
}
