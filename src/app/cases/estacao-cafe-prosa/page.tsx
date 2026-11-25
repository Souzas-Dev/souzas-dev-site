import Link from "next/link";

import { createPageMetadata } from "@/lib/seo/page-metadata";

export const metadata = createPageMetadata({
  title: "Estação Café & Prosa | Estudo conceitual",
  description:
    "Estudo conceitual de interface e apresentação digital para uma cafeteria fictícia. Projeto de demonstração da Souzas Dev.",
  path: "/cases/estacao-cafe-prosa",
});

const pontos = [
  {
    titulo: "Atmosfera",
    descricao:
      "Tipografia, cores e hierarquia usadas para comunicar acolhimento e personalidade.",
  },
  {
    titulo: "Apresentação de produtos",
    descricao:
      "Organização do cardápio e dos destaques para facilitar a consulta pelo celular.",
  },
  {
    titulo: "Ambiente e marca",
    descricao:
      "Espaço para mostrar o local, a proposta e os canais de contato do estabelecimento.",
  },
];

export default function CafeCasePage() {
  return (
    <main id="conteudo-principal">
      <section className="service-page-hero">
        <div className="container service-page-hero__layout">
          <div>
            <p className="section-eyebrow">Estudo conceitual · Não comercial</p>
            <h1>Estação Café &amp; Prosa.</h1>
          </div>

          <div className="service-page-hero__content">
            <p>
              Um exercício de identidade visual e interface para imaginar a
              presença digital de uma cafeteria.
            </p>
            <p>
              Trata-se de uma demonstração conceitual, não de uma empresa ou
              cliente contratado. Uma versão funcional poderá ser publicada em
              uma etapa posterior.
            </p>
            <Link className="button button--primary" href="/cases">
              Voltar aos projetos
            </Link>
          </div>
        </div>
      </section>

      <section
        className="service-page-purpose"
        aria-labelledby="case-cafe-conceito-title"
      >
        <div className="container">
          <div className="service-page-purpose__header">
            <p className="section-eyebrow">Conceito</p>
            <h2 id="case-cafe-conceito-title">
              Uma atmosfera traduzida em interface.
            </h2>
          </div>

          <div className="service-page-purpose__list">
            {pontos.map((item, index) => (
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
        aria-labelledby="case-cafe-cta-title"
      >
        <div className="container service-page-cta__layout">
          <div>
            <p className="section-eyebrow">Próximo passo</p>
            <h2 id="case-cafe-cta-title">
              Tem um estabelecimento para apresentar online?
            </h2>
            <p>
              Cardápios e catálogos digitais ajudam a organizar o que seu
              negócio oferece.
            </p>
          </div>

          <div className="service-page-cta__actions">
            <Link className="button button--primary" href="/#contato">
              Conversar sobre um projeto
            </Link>
            <Link
              className="button button--secondary"
              href="/servicos/catalogos-cardapios"
            >
              Conhecer catálogos e cardápios
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
