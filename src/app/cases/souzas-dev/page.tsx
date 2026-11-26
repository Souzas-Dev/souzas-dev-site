import {
  ServicePageCta,
  ServicePageHero,
  ServicePagePurpose,
} from "@/components/service-page/service-page-sections";
import { createPageMetadata } from "@/lib/seo/page-metadata";

export const metadata = createPageMetadata({
  title: "Case: reconstrução do site oficial",
  description:
    "O processo de reconstrução da presença digital da Souzas Dev, com Next.js, React e TypeScript.",
  path: "/cases/souzas-dev",
});

const decisoes = [
  {
    title: "Base técnica",
    description:
      "App Router do Next.js, React e TypeScript, com componentes reutilizáveis e páginas geradas de forma estática.",
  },
  {
    title: "Identidade visual",
    description:
      "Linguagem visual própria, com tema escuro, tipografia Inter e contraste revisado para leitura.",
  },
  {
    title: "Acessibilidade e SEO",
    description:
      "Estrutura semântica, foco visível, redução de movimento quando o sistema pede, metadata por página e sitemap.",
  },
  {
    title: "Evolução contínua",
    description:
      "Cada mudança passa por branch própria, Pull Request e validação automática antes de chegar ao site.",
  },
];

export default function SouzasDevCasePage() {
  return (
    <main id="conteudo-principal">
      <ServicePageHero
        eyebrow="Projeto próprio · Em evolução"
        title="Um novo espaço para apresentar ideias digitais."
        paragraphs={[
          "A reconstrução do site da Souzas Dev reúne identidade visual, apresentação de serviços, projetos e uma estrutura técnica preparada para evoluir.",
          "Este case documenta um projeto próprio em andamento. Não representa um trabalho realizado para cliente externo.",
        ]}
        action={{ href: "/", label: "Explorar o site" }}
      />

      <ServicePagePurpose
        id="case-souzas-decisoes-title"
        eyebrow="Decisões do projeto"
        title="Clareza para apresentar o trabalho."
        items={decisoes}
      />

      <ServicePageCta
        id="case-souzas-cta-title"
        title="Quer construir uma presença digital assim?"
        description="Podemos entender sua necessidade e definir uma estrutura adequada ao seu negócio."
        secondaryAction={{ href: "/cases", label: "Ver outros projetos" }}
      />
    </main>
  );
}
