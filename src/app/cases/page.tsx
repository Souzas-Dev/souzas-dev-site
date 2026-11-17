import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Projetos | Souzas Dev",
  description:
    "Projetos próprios e demonstrações conceituais de desenvolvimento e interfaces digitais da Souzas Dev.",
};

export default function CasesPage() {
  return (
    <main id="conteudo-principal" className="studio-case-page">
      <section className="studio-case-hero">
        <div className="container">
          <p className="studio-eyebrow"><span>PORTFÓLIO /</span> PROJETOS</p>
          <h1>Projetos que unem <span>design e tecnologia.</span></h1>
          <p>
            Um espaço para documentar decisões, ideias e aprendizados. Os
            projetos conceituais são identificados como estudos, sem sugerir
            trabalho contratado ou resultados comerciais.
          </p>
        </div>
      </section>
      <section className="container studio-projects__grid" aria-label="Lista de projetos">
        <article className="studio-project">
          <Link className="studio-project__art studio-project__art--dev" href="/cases/souzas-dev" aria-label="Conhecer o case Souzas Dev">
            <div className="studio-project__mini-browser" aria-hidden="true">
              <div className="studio-project__mini-top"><span>✳ SOUZAS.DEV</span><span>MENU ☰</span></div>
              <div className="studio-project__mini-content">
                <small>PORTFÓLIO / WEB</small>
                <strong>Experiências<br /><em>digitais.</em></strong>
                <span>DESIGN + DESENVOLVIMENTO ↗</span>
              </div>
            </div>
          </Link>
          <div className="studio-project__meta">
            <div>
              <p>PROJETO PRÓPRIO · EM EVOLUÇÃO</p>
              <h3>Souzas Dev — Nova presença digital</h3>
              <span>Next.js · React · TypeScript</span>
            </div>
            <Link href="/cases/souzas-dev" className="studio-project__link" aria-label="Ver detalhes do projeto Souzas Dev">↗</Link>
          </div>
        </article>
        <article className="studio-project">
          <Link className="studio-project__art studio-project__art--cafe" href="/cases/estacao-cafe-prosa" aria-label="Conhecer o case conceitual Estação Café e Prosa">
            <div className="studio-project__cafe-card" aria-hidden="true">
              <span>ESTAÇÃO / CAFÉ & PROSA</span>
              <strong>Seu tempo.<br /><em>Seu café.</em></strong>
              <span>UMA EXPERIÊNCIA CONCEITUAL</span>
            </div>
          </Link>
          <div className="studio-project__meta">
            <div>
              <p>ESTUDO CONCEITUAL · NÃO COMERCIAL</p>
              <h3>Estação Café &amp; Prosa</h3>
              <span>Conceito de marca · Interface web</span>
            </div>
            <Link href="/cases/estacao-cafe-prosa" className="studio-project__link" aria-label="Ver detalhes do projeto Estação Café e Prosa">↗</Link>
          </div>
        </article>
      </section>
    </main>
  );
}
