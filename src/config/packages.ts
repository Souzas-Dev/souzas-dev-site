// Pacotes e preços exibidos na home e em /servicos.
// Valores em reais. Revisar após as primeiras vendas.
import { siteConfig } from "@/config/site";

export type Package = {
  name: string;
  price: string;
  // Complemento do preço, quando houver (ex.: mensalidade).
  priceNote?: string;
  summary: string;
  features: readonly string[];
  deadline: string;
  whatsappUrl: string;
  highlight?: boolean;
};

function whatsappFor(packageName: string) {
  const phone = siteConfig.contact.whatsapp.phone.replace("+", "");
  const text = `Olá! Vim pelo site da Souzas Dev e tenho interesse no pacote ${packageName}.`;
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
}

export const packages: readonly Package[] = [
  {
    name: "Landing Page",
    price: "R$ 990",
    summary: "Uma página focada em levar o cliente ao seu contato.",
    features: [
      "1 página responsiva",
      "Botão de WhatsApp, formulário e mapa",
      "SEO básico e Google Analytics",
      "Publicação no seu domínio",
      "2 rodadas de ajustes",
    ],
    deadline: "Prazo: 2 semanas após receber textos e fotos",
    whatsappUrl: whatsappFor("Landing Page"),
  },
  {
    name: "Site Institucional",
    price: "R$ 2.290",
    summary: "Presença completa para apresentar a empresa e seus serviços.",
    features: [
      "Até 5 páginas (Início, Sobre, Serviços, Galeria, Contato)",
      "Tudo do pacote Landing Page",
      "Google Meu Negócio orientado",
      "E-mail profissional configurado",
      "Treinamento de 30 minutos",
    ],
    deadline: "Prazo: 4 semanas após receber o conteúdo",
    whatsappUrl: whatsappFor("Site Institucional"),
    highlight: true,
  },
  {
    name: "Site + Manutenção",
    price: "R$ 2.290",
    priceNote: "+ R$ 149/mês",
    summary: "O site institucional com hospedagem e cuidado contínuo.",
    features: [
      "Tudo do Site Institucional",
      "Hospedagem, backup e monitoramento",
      "Atualizações e até 2 h de alterações por mês",
      "Mínimo de 6 meses de mensalidade",
      "Domínio (cerca de R$ 40/ano) por conta do cliente",
    ],
    deadline: "Prazo: 4 semanas após receber o conteúdo",
    whatsappUrl: whatsappFor("Site + Manutenção"),
  },
];

export const packageTerms = [
  "Pagamento: 50% na aprovação e 50% na entrega.",
  "O domínio fica no seu nome.",
  "O prazo conta a partir do recebimento de textos e fotos.",
  "Não incluso: loja virtual, sistemas sob medida, redação extensa e tráfego pago.",
] as const;
