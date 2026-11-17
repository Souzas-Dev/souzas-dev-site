import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Case Souzas Dev | Portfólio",
  description:
    "Conheça o processo de reconstrução da presença digital da Souzas Dev, usando Next.js, React e TypeScript.",
};

export default function SouzasDevCasePage() {
  return (
    <main id="conteudo-principal" className="studio-case-page">
      <section className="studio-case-hero">
        <div className="container">
          <p className="studio-eyebrow"><span>CASE 01 /</span> PROJETO PRÓPRIO EM EVOLUÇÃO</p>
          <h1>Um novo espaço para <span>ideias digitais.</span></h1>
          <p>
            A reconstrução do site da própria Souzas Dev reúne identidade
            visual, apresentação de serviços, portfólio e uma estrutura
            técnica preparada para evoluir.
          </p>
          <div className="studio-case-tags">
            <span>Next.js</span><span>React</span><span>TypeScript</span><span>CSS responsivo</span>
          </div>
        </div>
      </section>
      <section className="container studio-case-content" aria-labelledby="case-context-title">
        <div>
          <p className="studio-eyebrow"><span>01 /</span> CONTEXTO</p>
          <h2 id="case-context-title">Clareza para apresentar o trabalho.</h2>
        </div>
        <div>
          <p>
            O objetivo é construir uma base consistente que permita apresentar
            serviços e projetos de forma objetiva, sem separar a trajetória
            profissional da atuação em desenvolvimento web.
          </p>
          <p>
            A arquitetura utiliza o App Router do Next.js, componentes
            reutilizáveis e uma linguagem visual própria, com atenção à
            responsividade, à acessibilidade e à manutenção.
          </p>
          <p>
            Este case documenta um projeto próprio em andamento. Não representa
            um trabalho realizado para cliente externo.
          </p>
          <div className="studio-actions">
            <Link href="/" className="studio-button studio-button--primary">
              Explorar o site <span aria-hidden="true">↗</span>
            </Link>
            <Link href="/cases" className="studio-button studio-button--outline">
              Outros projetos <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
