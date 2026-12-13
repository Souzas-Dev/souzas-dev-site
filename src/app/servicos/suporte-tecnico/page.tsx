import {
  ServicePageCta,
  ServicePageHero,
  ServicePagePurpose,
  ServicePageScope,
} from "@/components/service-page/service-page-sections";
import { siteConfig } from "@/config/site";
import { createPageMetadata } from "@/lib/seo/page-metadata";

export const metadata = createPageMetadata({
  title: "Suporte técnico em Campo Grande",
  description:
    "Suporte técnico para computadores, notebooks, Wi-Fi e impressoras em Campo Grande/MS, presencial ou remoto, com orçamento combinado antes de começar.",
  path: "/servicos/suporte-tecnico",
});

// Mensagem própria para quem chega por esta página.
const whatsappSuporte = `https://wa.me/${siteConfig.contact.whatsapp.phone.replace(
  "+",
  "",
)}?text=${encodeURIComponent(
  "Olá! Vim pelo site da Souzas Dev e preciso de suporte técnico no meu computador.",
)}`;

// Formulário de abertura de ordem de serviço (Google Forms).
const formularioOS =
  "https://docs.google.com/forms/d/e/1FAIpQLScTrEPMM4PqqYUrVx1isgI5jPOKehkdMizPbW1t8KDpcdqXnw/viewform";

const servicos = [
  {
    title: "Formatação e instalação do Windows",
    description:
      "Instalação limpa do sistema, drivers e programas essenciais, com atenção aos seus arquivos antes de qualquer mudança.",
  },
  {
    title: "Lentidão, vírus e otimização",
    description:
      "Diagnóstico de computadores lentos, remoção de ameaças e ajustes para o equipamento voltar a funcionar bem.",
  },
  {
    title: "Wi-Fi e roteadores",
    description:
      "Configuração e organização da rede para a internet chegar melhor onde você trabalha ou estuda.",
  },
  {
    title: "Impressoras",
    description:
      "Instalação e configuração de impressoras no computador ou na rede da casa ou do escritório.",
  },
  {
    title: "Suporte remoto",
    description:
      "Para problemas que não exigem visita, o atendimento é feito à distância, com o seu acompanhamento.",
  },
  {
    title: "Programas e drivers",
    description:
      "Instalação e atualização do que você precisa para trabalhar, estudar ou usar o equipamento no dia a dia.",
  },
];

const cuidados = [
  {
    title: "Diagnóstico antes do orçamento",
    description:
      "Entendo o problema primeiro e combino o valor com você antes de executar o serviço.",
  },
  {
    title: "Seus arquivos em primeiro lugar",
    description:
      "Nada é apagado sem autorização. Antes de formatar, conversamos sobre o que precisa ser preservado e sobre backup.",
  },
  {
    title: "Atendimento presencial ou remoto",
    description:
      "Em Campo Grande/MS você pode escolher a visita ou o atendimento remoto, conforme o tipo de problema.",
  },
  {
    title: "Ordem de serviço registrada",
    description:
      "Cada solicitação é registrada, com o que foi pedido e o que foi combinado, para você acompanhar o andamento.",
  },
];

export default function SuporteTecnicoPage() {
  return (
    <main id="conteudo-principal">
      <ServicePageHero
        eyebrow="Suporte técnico"
        title="Computador com problema? Atendimento direto, em Campo Grande."
        paragraphs={[
          "Suporte técnico para computadores, notebooks, redes e impressoras, para pessoas e pequenos negócios que precisam voltar a trabalhar sem complicação.",
          "Você conversa direto com quem vai resolver, combina o valor antes de começar e acompanha cada etapa.",
        ]}
        action={{
          href: whatsappSuporte,
          label: "Chamar no WhatsApp",
        }}
      />

      <ServicePagePurpose
        id="suporte-servicos-title"
        eyebrow="O que atendo"
        title="Problemas do dia a dia, resolvidos com clareza."
        items={servicos}
      />

      <ServicePageScope
        id="suporte-cuidados-title"
        eyebrow="Como funciona"
        title="Cuidado com o seu equipamento e com os seus dados."
        description="Um atendimento simples e transparente, do primeiro contato até a entrega."
        items={cuidados}
      />

      <ServicePageCta
        id="suporte-cta-title"
        title="Quer abrir uma solicitação?"
        description="Chame no WhatsApp para conversar sobre o problema. Se preferir, preencha o formulário de ordem de serviço e eu retorno com o próximo passo."
        primaryAction={{
          href: whatsappSuporte,
          label: "Chamar no WhatsApp",
        }}
        secondaryAction={{
          href: formularioOS,
          label: "Abrir ordem de serviço",
        }}
      />
    </main>
  );
}
