import Image from "next/image";
import Link from "next/link";

import { TerminalDemo } from "@/components/home/terminal-demo";
import { ActionLink } from "@/components/site/action-link";
import { PackagesSection } from "@/components/site/packages-section";
import { projects } from "@/config/projects";
import { services } from "@/config/services";
import { siteConfig } from "@/config/site";
import { createPageMetadata } from "@/lib/seo/page-metadata";

export const metadata = createPageMetadata({
  title: "Souzas Dev | Sites e landing pages para pequenos negócios em Campo Grande/MS",
  absoluteTitle: true,
  description:
    "Sites e landing pages para pequenos negócios de Campo Grande/MS. Pacotes a partir de R$ 990, prazo definido e atendimento direto pelo WhatsApp.",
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
              Sites e landing pages para
              <span> pequenos negócios de Campo Grande.</span>
            </h1>

            <p className="home-hero__description">
              A Souzas Dev cria sites institucionais e landing pages para
              quem quer ser encontrado e contatado online, com pacotes a
              partir de R$ 990, prazo definido e atendimento direto.
            </p>

            <div className="home-hero__actions">
              <ActionLink
                className="button button--primary"
                href={siteConfig.contact.whatsapp.url}
              >
                Solicitar análise do projeto
              </ActionLink>

              <Link
                className="button button--secondary"
                href="#pacotes"
              >
                Ver pacotes e preços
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
            {services.map((service, index) => (
              <article className="service-card" key={service.title}>
                <span className="service-card__number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <h3>{service.shortTitle ?? service.title}</h3>

                <p>{service.homeDescription}</p>

                <Link href={service.href}>Saiba mais</Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <PackagesSection id="home-packages-title" />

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
                Projetos e primeiros cases.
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
            {projects.map((project) => (
              <article className="project-card" key={project.slug}>
                <div className="project-card__meta">
                  <span>{project.kind}</span>
                  <span>{project.name}</span>
                </div>

                <div className="project-card__content">
                  <h3>{project.title}</h3>

                  <p>{project.summary}</p>

                  <Link href={`/cases/${project.slug}`}>
                    Conhecer o projeto
                  </Link>
                </div>
              </article>
            ))}

            <article className="cases-soon">
              <h3>Primeiros cases em breve</h3>

              <p>
                Os primeiros projetos para clientes serão publicados aqui,
                com autorização de cada um.
              </p>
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

            <p className="home-contact__details">
              <span>WhatsApp {siteConfig.contact.whatsapp.display}</span>
              <span>{siteConfig.contact.email}</span>
            </p>
          </div>

          <div className="home-contact__actions">
            <ActionLink
              className="button button--primary"
              href={siteConfig.contact.whatsapp.url}
            >
              Conversar no WhatsApp
            </ActionLink>

            <ActionLink
              className="button button--secondary"
              href={`mailto:${siteConfig.contact.email}`}
            >
              Enviar e-mail
            </ActionLink>
          </div>
        </div>
      </section>
    </main>
  );
}
