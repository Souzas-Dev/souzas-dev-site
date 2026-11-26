import Link from "next/link";

import { ActionLink } from "@/components/site/action-link";
import { siteConfig } from "@/config/site";
import { createPageMetadata } from "@/lib/seo/page-metadata";

export const metadata = createPageMetadata({
  title: "Sobre",
  description:
    "Conheça a Souzas Dev, iniciativa de desenvolvimento web de Eduardo Souza, e os princípios que orientam cada projeto.",
  path: "/sobre",
});

export default function AboutPage() {
  return (
    <main id="conteudo-principal">
      <section className="about-hero">
        <div className="container about-hero__layout">
          <div>
            <p className="section-eyebrow">
              Sobre a Souzas Dev
            </p>

            <h1>
              Desenvolvimento web com clareza,
              organização e responsabilidade.
            </h1>
          </div>

          <div className="about-hero__content">
            <p>
              A Souzas Dev é uma iniciativa de desenvolvimento web focada na
              criação de soluções digitais organizadas, responsivas e
              preparadas para evoluir.
            </p>

            <p>
              Cada projeto parte da necessidade real, com comunicação direta,
              escopo claro e decisões técnicas compatíveis com seus objetivos.
            </p>

            <ActionLink
              className="button button--primary"
              href={siteConfig.contact.whatsapp.url}
            >
              Conversar sobre um projeto
            </ActionLink>
          </div>
        </div>
      </section>

      <section
        className="about-founder"
        aria-labelledby="about-founder-title"
      >
        <div className="container about-founder__layout">
          <div className="about-founder__aside">
            <p className="section-eyebrow">
              Quem está por trás
            </p>

            <p className="about-founder__signature">
              Eduardo Souza
            </p>

            <p className="about-founder__role">
              Fundador e Desenvolvedor Web
            </p>
          </div>

          <div className="about-founder__content">
            <h2 id="about-founder-title">
              Construindo a Souzas Dev com atenção aos detalhes e evolução constante.
            </h2>

            <p>
              A Souzas Dev nasceu como uma iniciativa focada em transformar
              conhecimento técnico em soluções web organizadas e úteis para
              negócios e profissionais.
            </p>

            <p>
              O trabalho é conduzido de forma direta, desde o entendimento da
              necessidade até as decisões de desenvolvimento, buscando manter
              clareza durante todo o processo.
            </p>

            <p>
              Cada projeto também faz parte de um processo contínuo de
              aprendizado, melhoria técnica e amadurecimento da própria marca.
            </p>
          </div>
        </div>
      </section>

      <section
        className="about-principles"
        aria-labelledby="about-principles-title"
      >
        <div className="container">
          <div className="about-principles__header">
            <p className="section-eyebrow">
              Princípios de trabalho
            </p>

            <h2 id="about-principles-title">
              Critérios que orientam cada decisão durante um projeto.
            </h2>
          </div>

          <div className="about-principles__list">
            <article className="principle-item">
              <span>01</span>

              <div>
                <h3>Profissionalismo</h3>

                <p>
                  Cada projeto é tratado com atenção, organização e respeito
                  pelo que foi combinado.
                </p>
              </div>
            </article>

            <article className="principle-item">
              <span>02</span>

              <div>
                <h3>Transparência</h3>

                <p>
                  Escopo, limitações, decisões e próximos passos são
                  apresentados de forma clara ao longo do processo.
                </p>
              </div>
            </article>

            <article className="principle-item">
              <span>03</span>

              <div>
                <h3>Responsabilidade</h3>

                <p>
                  As escolhas técnicas consideram o objetivo do projeto, sua
                  manutenção e o impacto das decisões tomadas.
                </p>
              </div>
            </article>

            <article className="principle-item">
              <span>04</span>

              <div>
                <h3>Organização</h3>

                <p>
                  Estrutura, versionamento, documentação e validações fazem
                  parte do desenvolvimento desde o início.
                </p>
              </div>
            </article>

            <article className="principle-item">
              <span>05</span>

              <div>
                <h3>Evolução contínua</h3>

                <p>
                  Projetos e processos são construídos com espaço para
                  aprendizado, melhoria e novas necessidades.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section
        className="about-approach"
        aria-labelledby="about-approach-title"
      >
        <div className="container about-approach__layout">
          <div className="about-approach__heading">
            <p className="section-eyebrow">
              Forma de atuação
            </p>

            <h2 id="about-approach-title">
              Proximidade no atendimento, clareza nas decisões e estrutura para evoluir.
            </h2>
          </div>

          <div className="about-approach__content">
            <div className="approach-item">
              <span>01</span>

              <div>
                <h3>Atendimento direto</h3>

                <p>
                  A comunicação acontece de forma próxima e objetiva, sem
                  camadas desnecessárias entre a necessidade e o desenvolvimento.
                </p>
              </div>
            </div>

            <div className="approach-item">
              <span>02</span>

              <div>
                <h3>Escopo claro</h3>

                <p>
                  Antes de desenvolver, o objetivo e os limites do projeto são
                  organizados para reduzir dúvidas e alinhar expectativas.
                </p>
              </div>
            </div>

            <div className="approach-item">
              <span>03</span>

              <div>
                <h3>Tecnologia proporcional</h3>

                <p>
                  As ferramentas são escolhidas de acordo com a necessidade da
                  solução, evitando complexidade sem benefício real.
                </p>
              </div>
            </div>

            <div className="approach-item">
              <span>04</span>

              <div>
                <h3>Preparação para evolução</h3>

                <p>
                  A estrutura busca permitir manutenção, melhorias e novos
                  recursos conforme o projeto amadurece.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        className="about-cta"
        aria-labelledby="about-cta-title"
      >
        <div className="container about-cta__layout">
          <div>
            <p className="section-eyebrow">
              Próximo passo
            </p>

            <h2 id="about-cta-title">
              Vamos conversar sobre o que você precisa construir?
            </h2>
          </div>

          <div className="about-cta__actions">
            <ActionLink
              className="button button--primary"
              href={siteConfig.contact.whatsapp.url}
            >
              Conversar sobre um projeto
            </ActionLink>

            <Link
              className="button button--secondary"
              href="/servicos"
            >
              Conhecer os serviços
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
