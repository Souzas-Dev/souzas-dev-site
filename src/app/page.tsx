import Image from "next/image";
import Link from "next/link";

import { TerminalDemo } from "@/components/home/terminal-demo";
import { createPageMetadata } from "@/lib/seo/page-metadata";

export const metadata = createPageMetadata({
  title: "Souzas Dev | Desenvolvimento web em Campo Grande/MS",
  description:
    "Sites institucionais, landing pages, catálogos digitais e soluções web personalizadas, com atendimento direto e escopo claro.",
  path: "/",
});

export default function Home() {
  return (
    <main id="conteudo-principal">
      <section className="home-hero">
        <div className="container home-hero__content">
          <div className="home-hero__text">
            <p className="home-hero__eyebrow">
              Desenvolvimento web em Campo Grande/MS
            </p>

            <h1>
              Sites e soluções web para fortalecer
              <span> a presença digital do seu negócio.</span>
            </h1>

            <p className="home-hero__description">
              A Souzas Dev desenvolve sites institucionais, landing pages,
              catálogos digitais e soluções web personalizadas, com atendimento
              direto, escopo claro e estrutura preparada para evoluir.
            </p>

            <div className="home-hero__actions">
              <Link
                className="button button--primary"
                href="/#contato"
              >
                Solicitar análise do projeto
              </Link>

              <Link
                className="button button--secondary"
                href="/cases"
              >
                Conhecer projetos
              </Link>
            </div>

            <p className="home-hero__note">
              Atendimento em Campo Grande/MS e remoto para outras regiões.
            </p>
          </div>

          <div className="home-hero__visual">
            <TerminalDemo />
          </div>
        </div>
      </section>

      <section
        className="home-about"
        aria-labelledby="home-about-title"
      >
        <div className="container home-about__layout">
          <div className="home-about__heading">
            <p className="section-eyebrow">
              Sobre a Souzas Dev
            </p>

            <h2 id="home-about-title">
              Tecnologia com clareza, organização e espaço para evoluir.
            </h2>
          </div>

          <div className="home-about__content">
            <p>
              A Souzas Dev é focada no desenvolvimento de soluções web
              organizadas, responsivas e construídas de acordo com a
              necessidade de cada projeto.
            </p>

            <p>
              O trabalho parte de escopo claro, comunicação direta e decisões
              técnicas que façam sentido tanto no início quanto na evolução da
              solução.
            </p>

            <Link
              className="home-about__link"
              href="/sobre"
            >
              Conhecer a Souzas Dev
            </Link>
          </div>
        </div>
      </section>

      <section
        className="home-services"
        aria-labelledby="home-services-title"
      >
        <div className="container">
          <div className="home-services__header">
            <div>
              <p className="section-eyebrow">
                Serviços
              </p>

              <h2 id="home-services-title">
                Soluções web pensadas para diferentes momentos do seu negócio.
              </h2>
            </div>

            <p>
              Da presença institucional a projetos com integrações e recursos
              específicos, cada solução parte da necessidade real do projeto.
            </p>
          </div>

          <div className="home-services__grid">
            <article className="service-card">
              <span className="service-card__number">
                01
              </span>

              <h3>Sites institucionais</h3>

              <p>
                Estruturas profissionais para apresentar a empresa, seus
                serviços e canais de contato com clareza.
              </p>

              <Link href="/servicos/sites-institucionais">
                Saiba mais
              </Link>
            </article>

            <article className="service-card">
              <span className="service-card__number">
                02
              </span>

              <h3>Landing pages</h3>

              <p>
                Páginas direcionadas para campanhas, ofertas, lançamentos e
                objetivos específicos de comunicação.
              </p>

              <Link href="/servicos/landing-pages">
                Saiba mais
              </Link>
            </article>

            <article className="service-card">
              <span className="service-card__number">
                03
              </span>

              <h3>Catálogos e cardápios</h3>

              <p>
                Experiências digitais organizadas para apresentar produtos,
                serviços ou itens de forma acessível.
              </p>

              <Link href="/servicos/catalogos-cardapios">
                Saiba mais
              </Link>
            </article>

            <article className="service-card">
              <span className="service-card__number">
                04
              </span>

              <h3>Portfólios</h3>

              <p>
                Espaços digitais para apresentar trabalhos, projetos e
                especialidades com identidade própria.
              </p>

              <Link href="/servicos/portfolios">
                Saiba mais
              </Link>
            </article>

            <article className="service-card">
              <span className="service-card__number">
                05
              </span>

              <h3>Soluções e integrações</h3>

              <p>
                Desenvolvimento de recursos web e integrações pensadas para
                necessidades que vão além de uma página convencional.
              </p>

              <Link href="/servicos/solucoes-integracoes">
                Saiba mais
              </Link>
            </article>
          </div>
        </div>
      </section>

      <section
        className="home-process"
        aria-labelledby="home-process-title"
      >
        <div className="container">
          <div className="home-process__header">
            <p className="section-eyebrow">
              Como trabalho
            </p>

            <h2 id="home-process-title">
              Um processo simples, claro e organizado do início à entrega.
            </h2>
          </div>

          <div className="home-process__steps">
            <article className="process-step">
              <span>01</span>

              <h3>Entendimento</h3>

              <p>
                Primeiro vem a necessidade: objetivo, público, contexto e o que
                realmente precisa ser resolvido.
              </p>
            </article>

            <article className="process-step">
              <span>02</span>

              <h3>Planejamento</h3>

              <p>
                O projeto ganha estrutura, escopo, prioridades e uma direção
                técnica compatível com o momento da solução.
              </p>
            </article>

            <article className="process-step">
              <span>03</span>

              <h3>Desenvolvimento</h3>

              <p>
                A solução é construída por etapas, com organização, validações
                e atenção à experiência em diferentes dispositivos.
              </p>
            </article>

            <article className="process-step">
              <span>04</span>

              <h3>Entrega e evolução</h3>

              <p>
                Após a validação, o projeto é preparado para publicação e para
                continuar evoluindo quando fizer sentido.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section
        className="home-projects"
        aria-labelledby="home-projects-title"
      >
        <div className="container">
          <div className="home-projects__header">
            <div>
              <p className="section-eyebrow">
                Projetos
              </p>

              <h2 id="home-projects-title">
                Projetos que mostram como uma ideia pode ganhar estrutura.
              </h2>
            </div>

            <Link
              className="home-projects__all"
              href="/cases"
            >
              Ver todos os projetos
            </Link>
          </div>

          <div className="home-projects__grid">
            <article className="project-card">
              <div className="project-card__meta">
                <span>Projeto próprio</span>
                <span>Souzas Dev</span>
              </div>

              <div className="project-card__content">
                <h3>
                  Nova presença digital da Souzas Dev
                </h3>

                <p>
                  Reconstrução do site oficial com uma base moderna,
                  responsiva e preparada para evolução contínua.
                </p>

                <Link href="/cases/souzas-dev">
                  Conhecer o projeto
                </Link>
              </div>
            </article>

            <article className="project-card">
              <div className="project-card__meta">
                <span>Projeto conceitual</span>
                <span>Estação Café &amp; Prosa</span>
              </div>

              <div className="project-card__content">
                <h3>
                  Uma experiência digital para apresentar uma cafeteria.
                </h3>

                <p>
                  Projeto desenvolvido como demonstração de uma presença web
                  voltada à apresentação de marca, ambiente e produtos.
                </p>

                <Link href="/cases/estacao-cafe-prosa">
                  Conhecer o projeto
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section
        className="home-technologies"
        aria-labelledby="home-technologies-title"
      >
        <div className="container">
          <div className="home-technologies__header">
            <div>
              <p className="section-eyebrow">
                Tecnologias
              </p>

              <h2 id="home-technologies-title">
                Uma base moderna, escolhida de acordo com a necessidade do projeto.
              </h2>
            </div>

            <p>
              Tecnologia é ferramenta. A prioridade é construir soluções
              organizadas, sustentáveis e preparadas para evoluir.
            </p>
          </div>

          <div className="home-technologies__groups">
          <div className="technology-group technology-group--cards">
            <p className="technology-group__label">
              Em uso
            </p>

            <div className="technology-cards">
              <article className="technology-card">
                <Image
                  src="/technologies/nextjs.svg"
                  alt=""
                  width={30}
                  height={30}
                />
                <div>
                  <h3>Next.js</h3>
                  <p>Estrutura principal para aplicações web modernas.</p>
                </div>
              </article>

              <article className="technology-card">
                <Image
                  src="/technologies/react.svg"
                  alt=""
                  width={30}
                  height={30}
                />
                <div>
                  <h3>React</h3>
                  <p>Interfaces componentizadas e experiências interativas.</p>
                </div>
              </article>

              <article className="technology-card">
                <Image
                  src="/technologies/typescript.svg"
                  alt=""
                  width={30}
                  height={30}
                />
                <div>
                  <h3>TypeScript</h3>
                  <p>Tipagem para código mais previsível e sustentável.</p>
                </div>
              </article>

              <article className="technology-card">
                <Image
                  src="/technologies/nodejs.svg"
                  alt=""
                  width={30}
                  height={30}
                />
                <div>
                  <h3>Node.js</h3>
                  <p>APIs e lógica de servidor quando o projeto exige.</p>
                </div>
              </article>

              <article className="technology-card">
                <Image
                  src="/technologies/git.svg"
                  alt=""
                  width={30}
                  height={30}
                />
                <div>
                  <h3>Git</h3>
                  <p>Versionamento e histórico controlado das mudanças.</p>
                </div>
              </article>

              <article className="technology-card">
                <Image
                  src="/technologies/github.svg"
                  alt=""
                  width={30}
                  height={30}
                />
                <div>
                  <h3>GitHub</h3>
                  <p>Revisão, integração e organização do fluxo de entrega.</p>
                </div>
              </article>
            </div>
          </div>
            <div className="technology-group">
              <p className="technology-group__label">
                Evolução prevista
              </p>

              <ul className="technology-list">
                <li>PostgreSQL</li>
                <li>Supabase</li>
                <li>Drizzle ORM</li>
                <li>Autenticação server-side</li>
              </ul>
            </div>
          </div>
        </div>
      </section>



      <section
        className="home-contact"
        id="contato"
        aria-labelledby="home-contact-title"
      >
        <div className="container home-contact__layout">
          <div className="home-contact__content">
            <p className="section-eyebrow">
              Contato
            </p>

            <h2 id="home-contact-title">
              Tem um projeto em mente?
            </h2>

            <p className="home-contact__description">
              Conte o que você precisa e vamos entender o cenário, o objetivo
              e o melhor caminho para transformar a ideia em uma solução web.
            </p>
          </div>

          <div className="home-contact__actions">
            <a
              className="button button--primary"
              href="mailto:contato@souzasdev.com"
            >
              Vamos conversar
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
