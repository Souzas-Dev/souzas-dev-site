import Link from "next/link";

import { createPageMetadata } from "@/lib/seo/page-metadata";

export const metadata = createPageMetadata({
  title: "Catálogos e Cardápios | Souzas Dev",
  description:
    "Catálogos e cardápios digitais para organizar produtos, serviços e informações em uma experiência responsiva.",
  path: "/servicos/catalogos-cardapios",
});

const aplicacoes = [
  {
    titulo: "Catálogos de produtos",
    descricao:
      "Organização de itens em categorias, com imagens, descrições e informações relevantes para o público.",
  },
  {
    titulo: "Cardápios digitais",
    descricao:
      "Apresentação clara de pratos, bebidas, opções e informações de estabelecimentos.",
  },
  {
    titulo: "Catálogos de serviços",
    descricao:
      "Estrutura para apresentar serviços, especialidades e formas de atendimento.",
  },
  {
    titulo: "Canais de contato",
    descricao:
      "Caminhos para acessar WhatsApp, telefone ou outros meios de atendimento definidos pelo negócio.",
  },
];

const etapas = [
  {
    titulo: "Levantamento do conteúdo",
    descricao:
      "Identificação dos produtos, serviços, categorias e informações que serão apresentados.",
  },
  {
    titulo: "Organização da navegação",
    descricao:
      "Definição de uma estrutura que facilite a localização das informações.",
  },
  {
    titulo: "Interface responsiva",
    descricao:
      "Apresentação adaptada para celulares, tablets e computadores.",
  },
  {
    titulo: "Recursos adicionais",
    descricao:
      "Filtros, buscas e integrações podem ser avaliados conforme a necessidade de cada projeto.",
  },
];

export default function CatalogosCardapiosPage() {
  return (
    <main id="conteudo-principal">
      <section className="service-page-hero">
        <div className="container service-page-hero__layout">
          <div>
            <p className="section-eyebrow">Catálogos e cardápios</p>
            <h1>
              Seus produtos e serviços apresentados com clareza.
            </h1>
          </div>

          <div className="service-page-hero__content">
            <p>
              Catálogos e cardápios digitais organizam informações
              para facilitar a consulta e a apresentação do que
              seu negócio oferece.
            </p>
            <p>
              Cada projeto considera o conteúdo disponível,
              o público e os canais de atendimento necessários.
            </p>
            <Link className="button button--primary" href="/#contato">
              Conversar sobre um projeto
            </Link>
          </div>
        </div>
      </section>

      <section
        className="service-page-purpose"
        aria-labelledby="catalogos-purpose-title"
      >
        <div className="container">
          <div className="service-page-purpose__header">
            <p className="section-eyebrow">Aplicações</p>
            <h2 id="catalogos-purpose-title">
              Informações organizadas para diferentes negócios.
            </h2>
          </div>

          <div className="service-page-purpose__list">
            {aplicacoes.map((item, index) => (
              <article key={item.titulo}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{item.titulo}</h3>
                  <p>{item.descricao}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        className="service-page-scope"
        aria-labelledby="catalogos-scope-title"
      >
        <div className="container service-page-scope__layout">
          <div className="service-page-scope__heading">
            <p className="section-eyebrow">Estrutura do projeto</p>
            <h2 id="catalogos-scope-title">
              Uma experiência definida a partir do conteúdo.
            </h2>
            <p>
              A solução deve facilitar a consulta sem adicionar
              funcionalidades desnecessárias.
            </p>
          </div>

          <div className="service-page-scope__content">
            {etapas.map((item, index) => (
              <article key={item.titulo}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{item.titulo}</h3>
                  <p>{item.descricao}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        className="service-page-cta"
        aria-labelledby="catalogos-cta-title"
      >
        <div className="container service-page-cta__layout">
          <div>
            <p className="section-eyebrow">Próximo passo</p>
            <h2 id="catalogos-cta-title">
              Quer apresentar seus produtos ou serviços online?
            </h2>
            <p>
              Podemos entender sua necessidade e definir uma
              estrutura digital adequada ao seu negócio.
            </p>
          </div>

          <div className="service-page-cta__actions">
            <Link className="button button--primary" href="/#contato">
              Conversar sobre um projeto
            </Link>
            <Link className="button button--secondary" href="/servicos">
              Ver todos os serviços
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}