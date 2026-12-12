import {
  ServicePageCta,
  ServicePageHero,
  ServicePagePurpose,
  ServicePageScope,
} from "@/components/service-page/service-page-sections";
import { createPageMetadata } from "@/lib/seo/page-metadata";

export const metadata = createPageMetadata({
  title: "Case: Moventra, gestão de entregas",
  description:
    "Moventra, sistema web de gestão de entregas desenvolvido pela Souzas Dev: ciclo da entrega, auditoria, segurança e uso offline em celular.",
  path: "/cases/moventra",
});

const problema = [
  {
    title: "Entregas controladas à mão",
    description:
      "Pedidos, endereços, motoristas e prazos costumam ficar espalhados entre mensagens e anotações, o que dificulta saber o que está em que etapa.",
  },
  {
    title: "Sem histórico confiável",
    description:
      "Quando algo dá errado, falta o registro de quem alterou o quê e quando. O sistema guarda cada mudança em um histórico que não é apagado.",
  },
  {
    title: "Motorista em campo, sinal instável",
    description:
      "Quem entrega nem sempre tem internet. O uso offline permite continuar trabalhando e sincronizar quando a conexão volta.",
  },
];

const entregas = [
  {
    title: "Ciclo completo da entrega",
    description:
      "Criação, agendamento, separação, atribuição a motorista próprio ou a transporte externo, saída, conclusão com dados de quem recebeu e pedido de cancelamento com revisão.",
  },
  {
    title: "Acompanhamento operacional",
    description:
      "Painel com filtros, lista de entregas, prioridade normal ou urgente e histórico de cada entrega.",
  },
  {
    title: "Ocorrências",
    description:
      "Registro de não conformidade durante a entrega, para que o problema fique documentado e não se perca.",
  },
  {
    title: "Perfis e administração",
    description:
      "Gestores e motoristas com permissões diferentes, cadastro de vendedores e formas de pagamento, consulta de CEP e gestão de usuários.",
  },
  {
    title: "App instalável no celular, com modo offline",
    description:
      "Funciona como PWA: instala na tela inicial, guarda os dados do usuário para leitura, enfileira alterações feitas sem conexão e trata conflitos ao sincronizar.",
  },
];

const tecnica = [
  {
    title: "Banco e acesso aos dados",
    description:
      "PostgreSQL hospedado no Supabase, acessado só pelo servidor Next.js. O navegador nunca fala direto com o banco.",
  },
  {
    title: "Autenticação e sessões",
    description:
      "Login próprio com sessões revalidadas no banco, primeiro acesso, redefinição de senha, recuperação pelo gestor e limite de tentativas.",
  },
  {
    title: "Segurança",
    description:
      "Permissões por perfil, trilha de auditoria sem exclusão, política de origem HTTP e Content Security Policy. Um endurecimento de segurança com escopo definido foi concluído em 21/08/2026.",
  },
  {
    title: "Qualidade e operação",
    description:
      "Mais de 800 testes automatizados, lint e build validados antes de cada entrega, com publicação contínua na Vercel e monitoramento da capacidade do banco.",
  },
];

export default function MoventraCasePage() {
  return (
    <main id="conteudo-principal">
      <ServicePageHero
        eyebrow="Produto próprio · Ciclo concluído"
        title="Moventra: gestão de entregas do pedido ao recebimento."
        paragraphs={[
          "Sistema web desenvolvido pela Souzas Dev para organizar a rotina de entregas de empresas que despacham pedidos, com controle de cada etapa, auditoria e uso no celular, inclusive sem internet.",
          "O ciclo de desenvolvimento foi concluído e publicado em 02/09/2026; o ambiente publicado está desativado no momento. Este case descreve o que foi construído; não divulga números de uso, clientes ou ganhos de desempenho.",
        ]}
        action={{ href: "/cases", label: "Ver todos os projetos" }}
      />

      <ServicePagePurpose
        id="case-moventra-problema-title"
        eyebrow="O problema"
        title="Entrega é operação: precisa de etapas claras e registro."
        items={problema}
      />

      <ServicePageScope
        id="case-moventra-entregas-title"
        eyebrow="O que foi construído"
        title="Do cadastro da entrega ao comprovante de recebimento."
        description="Funcionalidades implementadas e validadas por testes automatizados."
        items={entregas}
      />

      <ServicePageScope
        id="case-moventra-tecnica-title"
        eyebrow="Por baixo do capô"
        title="Decisões técnicas pensadas para dados reais."
        description="Next.js, React, TypeScript e PostgreSQL, com segurança tratada desde o início."
        items={tecnica}
      />

      <ServicePageCta
        id="case-moventra-cta-title"
        title="Sua operação também vive de planilha e mensagem?"
        description="Podemos conversar sobre qual parte da rotina vale transformar em sistema: entregas, pedidos, clientes ou agendamentos."
        secondaryAction={{ href: "/cases", label: "Ver outros projetos" }}
      />
    </main>
  );
}
