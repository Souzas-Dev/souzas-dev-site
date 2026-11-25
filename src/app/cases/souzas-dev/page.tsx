import Link from "next/link";

import { createPageMetadata } from "@/lib/seo/page-metadata";

export const metadata = createPageMetadata({
  title: "Case Souzas Dev | Projetos",
  description:
    "O processo de reconstrução da presença digital da Souzas Dev, com Next.js, React e TypeScript.",
  path: "/cases/souzas-dev",
});

const decisoes = [
  {
    titulo: "Base técnica",
    descricao:
      "App Router do Next.js, React e TypeScript, com componentes reutilizáveis e páginas geradas de forma estática.",
  },
  {
    titulo: "Identidade visual",
    descricao:
      "Linguagem visual própria, com tema escuro, tipografia Inter e contraste revisado para leitura.",
  },
  {
    titulo: "Acessibilidade e SEO",
    descricao:
      "Estrutura semântica, foco visível, redução de movimento quando o sistema pede, metadata por página e sitemap.",
  },
  {
    titulo: "Evolução contínua",
    descricao:
      "Cada mudança passa por branch própria, Pull Request e validação automática antes de chegar ao site.",
  },
];

export default function SouzasDevCasePage() {
  return (
    <main id="conteudo-principal">
      <section className="service-page-hero">
        <div className="container service-page-hero__layout">
          <div>
            <p className="section-eyebrow">Projeto próprio · Em evolução</p>
            <h1>Um novo espaço para apresentar ideias digitais.</h1>
          </div>

          <div className="service-page-hero__content">
            <p>
              A reconstrução do site da Souzas Dev reúne identidade visual,
              apresentação de serviços, projetos e uma estrutura técnica
              preparada para evoluir.
            </p>
            <p>
              Este case documenta um projeto próprio em andamento. Não
              representa um trabalho realizado para cliente externo.
            </p>
            <Link className="button button--primary" href="/">
              Explorar o site
            </Link>
          </div>
        </div>
      </section>

      <section
        className="service-page-purpose"
        aria-labelledby="case-souzas-decisoes-title"
      >
        <div className="container">
          <div className="service-page-purpose__header">
            <p className="section-eyebrow">Decisões do projeto</p>
            <h2 id="case-souzas-decisoes-title">
              Clareza para apresentar o trabalho.
            </h2>
          </div>

          <div className="service-page-purpose__list">
            {decisoes.map((item, index) => (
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
        aria-labelledby="case-souzas-cta-title"
      >
        <div className="container service-page-cta__layout">
          <div>
            <p className="section-eyebrow">Próximo passo</p>
            <h2 id="case-souzas-cta-title">
              Quer construir uma presença digital assim?
            </h2>
            <p>
              Podemos entender sua necessidade e definir uma estrutura
              adequada ao seu negócio.
            </p>
          </div>

          <div className="service-page-cta__actions">
            <Link className="button button--primary" href="/#contato">
              Conversar sobre um projeto
            </Link>
            <Link className="button button--secondary" href="/cases">
              Ver outros projetos
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
