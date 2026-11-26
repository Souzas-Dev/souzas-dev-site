import {
  ServicePageCta,
  ServicePageHero,
  ServicePagePurpose,
  ServicePageScope,
} from "@/components/service-page/service-page-sections";
import { siteConfig } from "@/config/site";
import { createPageMetadata } from "@/lib/seo/page-metadata";

export const metadata = createPageMetadata({
  title: "Catálogos e cardápios",
  description:
    "Catálogos e cardápios digitais para organizar produtos, serviços e informações em uma experiência responsiva.",
  path: "/servicos/catalogos-cardapios",
});

const aplicacoes = [
  {
    title: "Catálogos de produtos",
    description:
      "Organização de itens em categorias, com imagens, descrições e informações relevantes para o público.",
  },
  {
    title: "Cardápios digitais",
    description:
      "Apresentação clara de pratos, bebidas, opções e informações de estabelecimentos.",
  },
  {
    title: "Catálogos de serviços",
    description:
      "Estrutura para apresentar serviços, especialidades e formas de atendimento.",
  },
  {
    title: "Canais de contato",
    description:
      "Caminhos para acessar WhatsApp, telefone ou outros meios de atendimento definidos pelo negócio.",
  },
];

const etapas = [
  {
    title: "Levantamento do conteúdo",
    description:
      "Identificação dos produtos, serviços, categorias e informações que serão apresentados.",
  },
  {
    title: "Organização da navegação",
    description:
      "Definição de uma estrutura que facilite a localização das informações.",
  },
  {
    title: "Interface responsiva",
    description:
      "Apresentação adaptada para celulares, tablets e computadores.",
  },
  {
    title: "Recursos adicionais",
    description:
      "Filtros, buscas e integrações podem ser avaliados conforme a necessidade de cada projeto.",
  },
];

export default function CatalogosCardapiosPage() {
  return (
    <main id="conteudo-principal">
      <ServicePageHero
        eyebrow="Catálogos e cardápios"
        title="Seus produtos e serviços apresentados com clareza."
        paragraphs={[
          "Catálogos e cardápios digitais organizam informações para facilitar a consulta e a apresentação do que seu negócio oferece.",
          "Cada projeto considera o conteúdo disponível, o público e os canais de atendimento necessários.",
        ]}
        action={{
          href: siteConfig.contact.whatsapp.url,
          label: "Conversar sobre um projeto",
        }}
      />

      <ServicePagePurpose
        id="catalogos-purpose-title"
        eyebrow="Aplicações"
        title="Informações organizadas para diferentes negócios."
        items={aplicacoes}
      />

      <ServicePageScope
        id="catalogos-scope-title"
        eyebrow="Estrutura do projeto"
        title="Uma experiência definida a partir do conteúdo."
        description="A solução deve facilitar a consulta sem adicionar funcionalidades desnecessárias."
        items={etapas}
      />

      <ServicePageCta
        id="catalogos-cta-title"
        title="Quer apresentar seus produtos ou serviços online?"
        description="Podemos entender sua necessidade e definir uma estrutura digital adequada ao seu negócio."
        secondaryAction={{ href: "/servicos", label: "Ver todos os serviços" }}
      />
    </main>
  );
}
