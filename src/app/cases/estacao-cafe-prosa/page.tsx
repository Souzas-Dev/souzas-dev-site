import {
  ServicePageCta,
  ServicePageHero,
  ServicePagePurpose,
} from "@/components/service-page/service-page-sections";
import { createPageMetadata } from "@/lib/seo/page-metadata";

export const metadata = createPageMetadata({
  title: "Estação Café & Prosa (estudo conceitual)",
  description:
    "Estudo conceitual de interface e apresentação digital para uma cafeteria fictícia. Projeto de demonstração da Souzas Dev.",
  path: "/cases/estacao-cafe-prosa",
});

const pontos = [
  {
    title: "Atmosfera",
    description:
      "Tipografia, cores e hierarquia usadas para comunicar acolhimento e personalidade.",
  },
  {
    title: "Apresentação de produtos",
    description:
      "Organização do cardápio e dos destaques para facilitar a consulta pelo celular.",
  },
  {
    title: "Ambiente e marca",
    description:
      "Espaço para mostrar o local, a proposta e os canais de contato do estabelecimento.",
  },
];

export default function CafeCasePage() {
  return (
    <main id="conteudo-principal">
      <ServicePageHero
        eyebrow="Estudo conceitual · Não comercial"
        title="Estação Café & Prosa."
        paragraphs={[
          "Um exercício de identidade visual e interface para imaginar a presença digital de uma cafeteria.",
          "Trata-se de uma demonstração conceitual, não de uma empresa ou cliente contratado. Uma versão funcional poderá ser publicada em uma etapa posterior.",
        ]}
        action={{ href: "/cases", label: "Voltar aos projetos" }}
      />

      <ServicePagePurpose
        id="case-cafe-conceito-title"
        eyebrow="Conceito"
        title="Uma atmosfera traduzida em interface."
        items={pontos}
      />

      <ServicePageCta
        id="case-cafe-cta-title"
        title="Tem um estabelecimento para apresentar online?"
        description="Cardápios e catálogos digitais ajudam a organizar o que seu negócio oferece."
        secondaryAction={{
          href: "/servicos/catalogos-cardapios",
          label: "Conhecer catálogos e cardápios",
        }}
      />
    </main>
  );
}
