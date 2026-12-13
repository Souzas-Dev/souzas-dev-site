// Serviços exibidos na home e em /servicos.
// Só entram aqui serviços com página publicada (adicione a rota em
// src/config/routes.ts). Evite cards "Em breve".
type Service = {
  title: string;
  // Nome mais curto usado no card da home, quando diferente de `title`.
  shortTitle?: string;
  // Texto do card da home.
  homeDescription: string;
  // Texto da lista em /servicos.
  description: string;
  href: string;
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
    title: "Suporte técnico",
    homeDescription:
      "Atendimento para computadores, notebooks, Wi-Fi e impressoras em Campo Grande, presencial ou remoto.",
    description:
      "Formatação, lentidão, vírus, redes e impressoras, com orçamento combinado antes de começar.",
    href: "/servicos/suporte-tecnico",
  },
];
