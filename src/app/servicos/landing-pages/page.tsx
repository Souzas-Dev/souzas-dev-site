import Link from "next/link";

import { createPageMetadata } from "@/lib/seo/page-metadata";

export const metadata = createPageMetadata({
  title: "Landing Pages | Souzas Dev",
  description:
    "Landing pages para apresentar campanhas, ofertas e lançamentos com clareza, foco no objetivo e estrutura responsiva.",
  path: "/servicos/landing-pages",
});

export default function LandingPagesPage() {
  return (
    <main id="conteudo-principal">
      <section className="service-page-hero">
        <div className="container service-page-hero__layout">
          <div>
            <p className="section-eyebrow">Landing pages</p>
            <h1>Uma página direcionada ao que seu negócio precisa comunicar.</h1>
          </div>

          <div className="service-page-hero__content">
            <p>
              Uma landing page reúne as informações essenciais de uma campanha,
              oferta, lançamento ou iniciativa em uma experiência direcionada a
              um objetivo específico.
            </p>
            <p>
              O conteúdo e os caminhos de contato são organizados conforme a
              necessidade do projeto, sem promessas de resultados automáticos.
            </p>
            <Link className="button button--primary" href="/#contato">
              Conversar sobre um projeto
            </Link>
          </div>
        </div>
      </section>

      <section
        className="service-page-purpose"
        aria-labelledby="landing-purpose-title"
      >
        <div className="container">
          <div className="service-page-purpose__header">
            <p className="section-eyebrow">Aplicações</p>
            <h2 id="landing-purpose-title">
              Uma comunicação concentrada em uma necessidade específica.
            </h2>
          </div>

          <div className="service-page-purpose__list">
            <article>
              <span>01</span>
              <div>
                <h3>Apresentação de ofertas</h3>
                <p>
                  Reúne detalhes de um produto ou serviço em uma página que
                  facilita a compreensão da proposta.
                </p>
              </div>
            </article>
            <article>
              <span>02</span>
              <div>
                <h3>Campanhas e lançamentos</h3>
                <p>
                  Organiza informações de uma ação pontual, com mensagem e
                  contexto adequados ao público que se deseja alcançar.
                </p>
              </div>
            </article>
            <article>
              <span>03</span>
              <div>
                <h3>Direcionamento para contato</h3>
                <p>
                  Destaca formas de iniciar uma conversa ou realizar a ação
                  definida para a página.
                </p>
              </div>
            </article>
            <article>
              <span>04</span>
              <div>
                <h3>Organização das informações</h3>
                <p>
                  Apresenta benefícios, condições e respostas a dúvidas
                  relevantes em uma sequência clara.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section
        className="service-page-scope"
        aria-labelledby="landing-scope-title"
      >
        <div className="container service-page-scope__layout">
          <div className="service-page-scope__heading">
            <p className="section-eyebrow">Estrutura do projeto</p>
            <h2 id="landing-scope-title">
              Cada página parte do objetivo que precisa atender.
            </h2>
            <p>
              A estrutura é definida considerando a mensagem, o conteúdo
              disponível e a ação esperada do visitante.
            </p>
          </div>

          <div className="service-page-scope__content">
            <article>
              <span>01</span>
              <div>
                <h3>Definição do objetivo</h3>
                <p>
                  Alinhamento sobre o propósito da página, o público e a ação
                  que deve ser facilitada.
                </p>
              </div>
            </article>
            <article>
              <span>02</span>
              <div>
                <h3>Organização do conteúdo</h3>
                <p>
                  Estruturação das mensagens, seções e informações necessárias
                  para apresentar a proposta.
                </p>
              </div>
            </article>
            <article>
              <span>03</span>
              <div>
                <h3>Interface responsiva</h3>
                <p>
                  Apresentação adaptada para navegação em computadores, tablets
                  e celulares.
                </p>
              </div>
            </article>
            <article>
              <span>04</span>
              <div>
                <h3>Ações e integrações</h3>
                <p>
                  Botões, canais de contato e eventuais recursos adicionais são
                  definidos conforme a necessidade e o escopo contratado.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section
        className="service-page-cta"
        aria-labelledby="landing-cta-title"
      >
        <div className="container service-page-cta__layout">
          <div>
            <p className="section-eyebrow">Próximo passo</p>
            <h2 id="landing-cta-title">
              Tem uma campanha, oferta ou projeto em mente?
            </h2>
            <p>
              Podemos conversar sobre o objetivo, os conteúdos e os recursos
              necessários para definir uma página adequada ao seu projeto.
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
