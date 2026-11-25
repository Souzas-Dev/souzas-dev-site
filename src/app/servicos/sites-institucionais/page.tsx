import Link from "next/link";

import { createPageMetadata } from "@/lib/seo/page-metadata";

export const metadata = createPageMetadata({
  title: "Sites institucionais | Souzas Dev",
  description:
    "Sites institucionais para apresentar o negócio, seus serviços e canais de contato com clareza, em uma estrutura responsiva e preparada para evoluir.",
  path: "/servicos/sites-institucionais",
});

export default function InstitutionalSitesPage() {
  return (
    <main id="conteudo-principal">
      <section className="service-page-hero">
        <div className="container service-page-hero__layout">
          <div>
            <p className="section-eyebrow">
              Sites institucionais
            </p>

            <h1>
              Uma presença digital clara, profissional e preparada para evoluir.
            </h1>
          </div>

          <div className="service-page-hero__content">
            <p>
              Um site institucional organiza as principais informações do
              negócio e oferece um ponto de referência próprio para clientes,
              parceiros e pessoas que querem conhecer melhor a empresa.
            </p>

            <p>
              A estrutura é pensada de acordo com o conteúdo e os objetivos do
              projeto, sem adicionar complexidade desnecessária.
            </p>

            <Link className="button button--primary" href="/#contato">
              Conversar sobre um projeto
            </Link>
          </div>
        </div>
      </section>
      <section
        className="service-page-purpose"
        aria-labelledby="service-page-purpose-title"
      >
        <div className="container">
          <div className="service-page-purpose__header">
            <p className="section-eyebrow">
              O que o site organiza
            </p>

            <h2 id="service-page-purpose-title">
              Um ponto central para apresentar o negócio com clareza.
            </h2>
          </div>

          <div className="service-page-purpose__list">
            <article>
              <span>01</span>

              <div>
                <h3>Apresentação</h3>
                <p>
                  Informações sobre a empresa, sua atuação e o que ela oferece
                  ficam organizadas em uma estrutura própria.
                </p>
              </div>
            </article>

            <article>
              <span>02</span>

              <div>
                <h3>Serviços</h3>
                <p>
                  Produtos ou serviços podem ser apresentados de forma
                  compreensível, com espaço para detalhes relevantes.
                </p>
              </div>
            </article>

            <article>
              <span>03</span>

              <div>
                <h3>Informações essenciais</h3>
                <p>
                  Endereço, formas de atendimento, horários e outras
                  informações importantes permanecem acessíveis em um só lugar.
                </p>
              </div>
            </article>

            <article>
              <span>04</span>

              <div>
                <h3>Contato</h3>
                <p>
                  O visitante encontra caminhos claros para iniciar uma
                  conversa ou acessar os canais definidos pelo negócio.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>
      <section
        className="service-page-scope"
        aria-labelledby="service-page-scope-title"
      >
        <div className="container service-page-scope__layout">
          <div className="service-page-scope__heading">
            <p className="section-eyebrow">
              Estrutura do projeto
            </p>

            <h2 id="service-page-scope-title">
              O site é definido a partir do que o negócio precisa apresentar.
            </h2>

            <p>
              O escopo pode variar conforme o conteúdo, os canais de atendimento
              e os recursos necessários em cada projeto.
            </p>
          </div>

          <div className="service-page-scope__content">
            <article>
              <span>01</span>
              <div>
                <h3>Organização de conteúdo</h3>
                <p>
                  Definição das páginas e da hierarquia das informações que
                  precisam fazer parte do site.
                </p>
              </div>
            </article>

            <article>
              <span>02</span>
              <div>
                <h3>Interface responsiva</h3>
                <p>
                  Estrutura preparada para funcionar de forma adequada em
                  computadores, tablets e celulares.
                </p>
              </div>
            </article>

            <article>
              <span>03</span>
              <div>
                <h3>Canais de contato</h3>
                <p>
                  Integração dos meios definidos pelo negócio, como formulário,
                  e-mail, telefone ou WhatsApp.
                </p>
              </div>
            </article>

            <article>
              <span>04</span>
              <div>
                <h3>Recursos adicionais</h3>
                <p>
                  Funcionalidades específicas podem ser avaliadas conforme a
                  necessidade e o escopo do projeto.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>
      <section
        className="service-page-cta"
        aria-labelledby="service-page-cta-title"
      >
        <div className="container service-page-cta__layout">
          <div>
            <p className="section-eyebrow">
              Próximo passo
            </p>

            <h2 id="service-page-cta-title">
              Precisa organizar a presença digital do seu negócio?
            </h2>

            <p>
              Podemos entender o conteúdo, os objetivos e os canais que o site
              precisa reunir para definir uma estrutura adequada ao projeto.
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
