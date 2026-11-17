import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Estação Café & Prosa | Estudo Conceitual",
  description:
    "Estudo conceitual de interface e apresentação digital para uma cafeteria fictícia. Projeto de demonstração da Souzas Dev.",
};

export default function CafeCasePage() {
  return (
    <main id="conteudo-principal" className="studio-case-page">
      <section className="studio-case-hero">
        <div className="container">
          <p className="studio-eyebrow"><span>CASE 02 /</span> ESTUDO CONCEITUAL</p>
          <h1>Estação Café <span>&amp; Prosa.</span></h1>
          <p>
            Um exercício de identidade visual e interface para imaginar a
            presença digital de uma cafeteria. Trata-se de uma demonstração
            conceitual, não de uma empresa ou cliente contratado.
          </p>
          <div className="studio-case-tags">
            <span>Design de interface</span><span>Composição editorial</span><span>Conceito visual</span>
          </div>
        </div>
      </section>
      <section className="container studio-case-content" aria-labelledby="cafe-context-title">
        <div>
          <p className="studio-eyebrow"><span>01 /</span> CONCEITO</p>
          <h2 id="cafe-context-title">Uma atmosfera traduzida em interface.</h2>
        </div>
        <div>
          <p>
            O estudo explora como tipografia, cores e hierarquia podem
            comunicar acolhimento e personalidade em uma experiência web.
          </p>
          <p>
            A proposta apresentada é um conceito de portfólio. Uma
            demonstração funcional completa poderá ser adicionada em uma
            etapa posterior, sem apresentar este estudo como projeto entregue.
          </p>
          <div className="studio-actions">
            <Link href="/cases" className="studio-button studio-button--primary">
              Voltar aos projetos <span aria-hidden="true">↗</span>
            </Link>
            <Link href="/#contato" className="studio-button studio-button--outline">
              Conversar sobre um projeto <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
