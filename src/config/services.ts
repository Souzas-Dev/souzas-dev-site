// Serviços exibidos na home e em /servicos.
// Serviços sem `href` ainda não têm página publicada e aparecem como
// "Em breve". Ao publicar a página, informe o `href` e adicione a rota
// em src/config/routes.ts.
type Service = {
  title: string;
  // Nome mais curto usado no card da home, quando diferente de `title`.
  shortTitle?: string;
  // Texto do card da home.
  homeDescription: string;
  // Texto da lista em /servicos.
  description: string;
  href?: string;
};

export const services: readonly Service[] = [
  {
    title: "Sites institucionais",
    homeDescription:
      "Estruturas profissionais para apresentar a empresa, seus serviços e canais de contato com clareza.",
    description:
      "Presença digital organizada para apresentar sua empresa, serviços e informações com clareza.",
    href: "/servicos/sites-institucionais",
  },
  {
    title: "Landing pages",
    homeDescription:
      "Páginas direcionadas para campanhas, ofertas, lançamentos e objetivos específicos de comunicação.",
    description:
      "Páginas focadas em apresentar uma oferta, campanha ou objetivo específico de forma direta.",
    href: "/servicos/landing-pages",
  },
  {
    title: "Catálogos e cardápios",
    homeDescription:
      "Experiências digitais organizadas para apresentar produtos, serviços ou itens de forma acessível.",
    description:
      "Estruturas digitais para organizar produtos, serviços, informações e formas de contato.",
    href: "/servicos/catalogos-cardapios",
  },
  {
    title: "Portfólios profissionais",
    shortTitle: "Portfólios",
    homeDescription:
      "Espaços digitais para apresentar trabalhos, projetos e especialidades com identidade própria.",
    description:
      "Sites para apresentar trabalho, especialidades, projetos e identidade profissional.",
  },
  {
    title: "Soluções e integrações",
    homeDescription:
      "Desenvolvimento de recursos web e integrações pensadas para necessidades que vão além de uma página convencional.",
    description:
      "Recursos web desenvolvidos para necessidades que vão além de páginas institucionais tradicionais.",
  },
];
