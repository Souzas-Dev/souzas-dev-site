import {
  ServicePageCta,
  ServicePageHero,
  ServicePagePurpose,
  ServicePageScope,
} from "@/components/service-page/service-page-sections";
import { siteConfig } from "@/config/site";
import { createPageMetadata } from "@/lib/seo/page-metadata";

export const metadata = createPageMetadata({
  title: "Landing pages",
  description:
    "Landing pages para apresentar campanhas, ofertas e lançamentos com clareza, foco no objetivo e estrutura responsiva.",
  path: "/servicos/landing-pages",
});

const aplicacoes = [
  {
    title: "Apresentação de ofertas",
    description:
      "Reúne detalhes de um produto ou serviço em uma página que facilita a compreensão da proposta.",
  },
  {
    title: "Campanhas e lançamentos",
    description:
      "Organiza informações de uma ação pontual, com mensagem e contexto adequados ao público que se deseja alcançar.",
  },
  {
    title: "Direcionamento para contato",
    description:
      "Destaca formas de iniciar uma conversa ou realizar a ação definida para a página.",
  },
  {
    title: "Organização das informações",
    description:
      "Apresenta benefícios, condições e respostas a dúvidas relevantes em uma sequência clara.",
  },
];

const estrutura = [
  {
    title: "Definição do objetivo",
    description:
      "Alinhamento sobre o propósito da página, o público e a ação que deve ser facilitada.",
  },
  {
    title: "Organização do conteúdo",
    description:
      "Estruturação das mensagens, seções e informações necessárias para apresentar a proposta.",
  },
  {
    title: "Interface responsiva",
    description:
      "Apresentação adaptada para navegação em computadores, tablets e celulares.",
  },
  {
    title: "Ações e integrações",
    description:
      "Botões, canais de contato e eventuais recursos adicionais são definidos conforme a necessidade e o escopo contratado.",
  },
];

export default function LandingPagesPage() {
  return (
    <main id="conteudo-principal">
      <ServicePageHero
        eyebrow="Landing pages"
        title="Uma página direcionada ao que seu negócio precisa comunicar."
        paragraphs={[
          "Uma landing page reúne as informações essenciais de uma campanha, oferta, lançamento ou iniciativa em uma experiência direcionada a um objetivo específico.",
          "O conteúdo e os caminhos de contato são organizados conforme a necessidade do projeto, sem promessas de resultados automáticos.",
        ]}
        action={{
          href: siteConfig.contact.whatsapp.url,
          label: "Conversar sobre um projeto",
        }}
      />

      <ServicePagePurpose
        id="landing-purpose-title"
        eyebrow="Aplicações"
        title="Uma comunicação concentrada em uma necessidade específica."
        items={aplicacoes}
      />

      <ServicePageScope
        id="landing-scope-title"
        eyebrow="Estrutura do projeto"
        title="Cada página parte do objetivo que precisa atender."
        description="A estrutura é definida considerando a mensagem, o conteúdo disponível e a ação esperada do visitante."
        items={estrutura}
      />

      <ServicePageCta
        id="landing-cta-title"
        title="Tem uma campanha, oferta ou projeto em mente?"
        description="Podemos conversar sobre o objetivo, os conteúdos e os recursos necessários para definir uma página adequada ao seu projeto."
        secondaryAction={{ href: "/servicos", label: "Ver todos os serviços" }}
      />
    </main>
  );
}
