import {
  ServicePageCta,
  ServicePageHero,
  ServicePagePurpose,
  ServicePageScope,
} from "@/components/service-page/service-page-sections";
import { siteConfig } from "@/config/site";
import { createPageMetadata } from "@/lib/seo/page-metadata";

export const metadata = createPageMetadata({
  title: "Sites institucionais",
  description:
    "Sites institucionais para apresentar o negócio, seus serviços e canais de contato com clareza, em uma estrutura responsiva e preparada para evoluir.",
  path: "/servicos/sites-institucionais",
});

const organiza = [
  {
    title: "Apresentação",
    description:
      "Informações sobre a empresa, sua atuação e o que ela oferece ficam organizadas em uma estrutura própria.",
  },
  {
    title: "Serviços",
    description:
      "Produtos ou serviços podem ser apresentados de forma compreensível, com espaço para detalhes relevantes.",
  },
  {
    title: "Informações essenciais",
    description:
      "Endereço, formas de atendimento, horários e outras informações importantes permanecem acessíveis em um só lugar.",
  },
  {
    title: "Contato",
    description:
      "O visitante encontra caminhos claros para iniciar uma conversa ou acessar os canais definidos pelo negócio.",
  },
];

const estrutura = [
  {
    title: "Organização de conteúdo",
    description:
      "Definição das páginas e da hierarquia das informações que precisam fazer parte do site.",
  },
  {
    title: "Interface responsiva",
    description:
      "Estrutura preparada para funcionar de forma adequada em computadores, tablets e celulares.",
  },
  {
    title: "Canais de contato",
    description:
      "Integração dos meios definidos pelo negócio, como formulário, e-mail, telefone ou WhatsApp.",
  },
  {
    title: "Recursos adicionais",
    description:
      "Funcionalidades específicas podem ser avaliadas conforme a necessidade e o escopo do projeto.",
  },
];

export default function InstitutionalSitesPage() {
  return (
    <main id="conteudo-principal">
      <ServicePageHero
        eyebrow="Sites institucionais"
        title="Uma presença digital clara, profissional e preparada para evoluir."
        paragraphs={[
          "Um site institucional organiza as principais informações do negócio e oferece um ponto de referência próprio para clientes, parceiros e pessoas que querem conhecer melhor a empresa.",
          "A estrutura é pensada de acordo com o conteúdo e os objetivos do projeto, sem adicionar complexidade desnecessária.",
        ]}
        action={{
          href: siteConfig.contact.whatsapp.url,
          label: "Conversar sobre um projeto",
        }}
      />

      <ServicePagePurpose
        id="service-page-purpose-title"
        eyebrow="O que o site organiza"
        title="Um ponto central para apresentar o negócio com clareza."
        items={organiza}
      />

      <ServicePageScope
        id="service-page-scope-title"
        eyebrow="Estrutura do projeto"
        title="O site é definido a partir do que o negócio precisa apresentar."
        description="O escopo pode variar conforme o conteúdo, os canais de atendimento e os recursos necessários em cada projeto."
        items={estrutura}
      />

      <ServicePageCta
        id="service-page-cta-title"
        title="Precisa organizar a presença digital do seu negócio?"
        description="Podemos entender o conteúdo, os objetivos e os canais que o site precisa reunir para definir uma estrutura adequada ao projeto."
        secondaryAction={{ href: "/servicos", label: "Ver todos os serviços" }}
      />
    </main>
  );
}
