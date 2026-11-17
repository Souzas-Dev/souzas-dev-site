import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Souzas Dev | Desenvolvimento web e experiências digitais",
  description:
    "Conheça os projetos, os serviços e a trajetória da Souzas Dev. Sites, landing pages e interfaces digitais com clareza, identidade e cuidado.",
};

const services = [
  {
    number: "01",
    category: "PRESENÇA DIGITAL",
    title: "Sites institucionais",
    description:
      "Uma presença digital clara e responsiva para apresentar sua marca, seus serviços e seus canais de contato.",
    href: "/servicos/sites-institucionais",
    action: "Conhecer o serviço",
  },
  {
    number: "02",
    category: "CAMPANHAS & LANÇAMENTOS",
    title: "Landing pages",
    description:
      "Páginas com conteúdo direto e uma experiência pensada para comunicar uma oferta ou objetivo específico.",
    href: "/servicos/landing-pages",
    action: "Conhecer o serviço",
  },
  {
    number: "03",
    category: "EVOLUÇÃO DIGITAL",
    title: "Ajustes e melhorias",
    description:
      "Refinamentos de interface, responsividade e organização visual em projetos web, conforme o escopo.",
    href: "/#contato",
    action: "Conversar sobre melhorias",
  },
] as const;

const steps = [
  {
    number: "01",
    title: "Entendimento",
    description: "Conversamos sobre o contexto, a necessidade e os objetivos do projeto.",
  },
  {
    number: "02",
    title: "Planejamento",
    description: "Organizo o conteúdo, a estrutura e as prioridades antes de desenvolver.",
  },
  {
    number: "03",
    title: "Desenvolvimento",
    description: "Construo a interface com atenção à experiência, ao código e aos detalhes.",
  },
  {
    number: "04",
    title: "Revisão e entrega",
    description: "Valido o resultado, ajusto o necessário e preparo a publicação.",
  },
] as const;

export default function HomePage() {
  return (
    <main id="conteudo-principal" className="studio-home">
      <section id="inicio" className="studio-hero" aria-labelledby="studio-hero-title">
        <div className="container">
          <div className="studio-hero__layout">
            <div className="studio-hero__copy">
              <p className="studio-kicker">
                <span className="studio-kicker__dot" aria-hidden="true" />
                DESENVOLVIMENTO WEB / ESTÚDIO DIGITAL INDEPENDENTE
              </p>
              <h1 id="studio-hero-title">
                Ideias que se transformam em
                <span> experiências digitais.</span>
              </h1>
              <p className="studio-hero__description">
                Desenvolvo sites e interfaces com identidade, organização e
                atenção aos detalhes. Uma experiência bem construída começa com
                uma boa ideia — e evolui com cada escolha.
              </p>
              <div className="studio-actions">
                <Link className="studio-button studio-button--primary" href="/#projetos">
                  Explorar projetos <span aria-hidden="true">↗</span>
                </Link>
                <Link className="studio-button studio-button--outline" href="/#servicos">
                  Conhecer serviços <span aria-hidden="true">↗</span>
                </Link>
              </div>
              <p className="studio-hero__location">
                Base em Campo Grande, MS · Projetos remotos
              </p>
            </div>

            <div className="studio-hero__showcase" aria-hidden="true">
              <div className="studio-showcase__glow" />
              <div className="studio-screen">
                <div className="studio-screen__topbar">
                  <div className="studio-screen__dots"><i /><i /><i /></div>
                  <span>souzas.dev / creative-space</span>
                  <span>↗</span>
                </div>
                <div className="studio-screen__body">
                  <div className="studio-screen__micro">
                    <span className="studio-screen__spark">✳</span>
                    <span>DESIGN & CODE</span>
                    <span>2026 / BR</span>
                  </div>
                  <p className="studio-screen__headline">
                    Beyond the<br /><em>ordinary.</em>
                  </p>
                  <p className="studio-screen__description">
                    Building thoughtful digital spaces.
                  </p>
                  <div className="studio-screen__line" />
                  <div className="studio-screen__tiles">
                    <div><span>01</span><strong>Discover</strong><small>Strategy & purpose</small></div>
                    <div><span>02</span><strong>Design</strong><small>Visual identity</small></div>
                    <div><span>03</span><strong>Build</strong><small>Digital experience</small></div>
                  </div>
                </div>
              </div>
              <div className="studio-showcase__floating">
                <span className="studio-showcase__pulse" />
                INTERFACE EM EVOLUÇÃO
              </div>
              <div className="studio-showcase__label">ESTÉTICA + FUNCIONALIDADE</div>
            </div>
          </div>
          <div className="studio-hero__bottom">
            <span>01 / 07 — INÍCIO</span>
            <a href="#sobre">ROLAR PARA EXPLORAR <span aria-hidden="true">↓</span></a>
          </div>
        </div>
      </section>

      <section id="sobre" className="studio-section studio-about" aria-labelledby="studio-about-title">
        <div className="container studio-about__grid">
          <div>
            <p className="studio-eyebrow"><span>02 /</span> SOBRE</p>
            <h2 id="studio-about-title" className="studio-heading">
              Tecnologia com <span>propósito.</span>
            </h2>
          </div>
          <div className="studio-about__copy">
            <p className="studio-about__lead">
              Sou o profissional por trás da Souzas Dev: um projeto que une
              desenvolvimento web, curiosidade e evolução constante na tecnologia.
            </p>
            <p>
              Meu foco está em construir experiências digitais bem organizadas,
              enquanto aprofundo meus conhecimentos em desenvolvimento,
              infraestrutura e computação em nuvem.
            </p>
            <div className="studio-about__chips" aria-label="Áreas de interesse">
              <span>Desenvolvimento Web</span>
              <span>Interfaces</span>
              <span>Cloud & Infraestrutura</span>
            </div>
            <Link href="/sobre" className="studio-text-link">
              Conhecer minha trajetória <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </section>

      <section id="servicos" className="studio-section studio-services" aria-labelledby="studio-services-title">
        <div className="container">
          <div className="studio-section-top">
            <div>
              <p className="studio-eyebrow"><span>03 /</span> SERVIÇOS</p>
              <h2 id="studio-services-title" className="studio-heading">
                Soluções para ideias <span>que merecem sair do papel.</span>
              </h2>
            </div>
            <p>Do primeiro site à melhoria de uma interface, cada projeto começa com uma necessidade real.</p>
          </div>
          <div className="studio-services__grid">
            {services.map((service) => (
              <article className="studio-service-card" key={service.number}>
                <div className="studio-service-card__top">
                  <span>{service.number} / 03</span>
                  <span className="studio-service-card__arrow" aria-hidden="true">↗</span>
                </div>
                <div className="studio-service-card__symbol" aria-hidden="true">
                  <span /><span /><span />
                </div>
                <p className="studio-service-card__category">{service.category}</p>
                <h3>{service.title}</h3>
                <p className="studio-service-card__description">{service.description}</p>
                <Link href={service.href} className="studio-text-link">
                  {service.action} <span aria-hidden="true">↗</span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="projetos" className="studio-section studio-projects" aria-labelledby="studio-projects-title">
        <div className="container">
          <div className="studio-section-top studio-section-top--aligned">
            <div>
              <p className="studio-eyebrow"><span>04 /</span> PORTFÓLIO</p>
              <h2 id="studio-projects-title" className="studio-heading">
                Projetos <span>selecionados.</span>
              </h2>
            </div>
            <Link href="/cases" className="studio-text-link">
              Ver todos os projetos <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <div className="studio-projects__grid">
            <article className="studio-project">
              <Link className="studio-project__art studio-project__art--dev" href="/cases/souzas-dev" aria-label="Conhecer o case do site Souzas Dev">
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
                <Link href="/cases/souzas-dev" aria-label="Ver case Souzas Dev" className="studio-project__link">↗</Link>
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
                <Link href="/cases/estacao-cafe-prosa" aria-label="Ver case Estação Café e Prosa" className="studio-project__link">↗</Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section id="tecnologias" className="studio-section studio-skills" aria-labelledby="studio-skills-title">
        <div className="container">
          <div className="studio-section-top">
            <div>
              <p className="studio-eyebrow"><span>05 /</span> TECNOLOGIAS</p>
              <h2 id="studio-skills-title" className="studio-heading">
                Ferramentas, prática <span>e evolução.</span>
              </h2>
            </div>
            <p>A escolha técnica acompanha a necessidade do projeto. Aprendizado e aplicação caminham juntos.</p>
          </div>
          <div className="studio-skills__grid">
            <article className="studio-skill studio-skill--primary">
              <div className="studio-skill__top"><span>01 / EM USO NO SITE</span><span aria-hidden="true">⌘</span></div>
              <h3>Desenvolvimento web</h3>
              <p>Componentes, interfaces responsivas, rotas e organização do código.</p>
              <div className="studio-skill__tags"><span>Next.js</span><span>React</span><span>TypeScript</span><span>CSS</span></div>
            </article>
            <article className="studio-skill studio-skill--version">
              <div className="studio-skill__top"><span>02 / FLUXO DE TRABALHO</span><span aria-hidden="true">◇</span></div>
              <h3>Versionamento</h3>
              <p>Histórico, revisão e organização das entregas.</p>
              <div className="studio-skill__tags"><span>Git</span><span>GitHub</span></div>
            </article>
            <article className="studio-skill studio-skill--cloud">
              <div className="studio-skill__top"><span>03 / EM ESTUDO</span><span aria-hidden="true">☁</span></div>
              <h3>Cloud &amp; infraestrutura</h3>
              <p>Uma área de desenvolvimento contínuo na minha trajetória em tecnologia.</p>
              <div className="studio-skill__tags"><span>Infraestrutura</span><span>Cloud</span></div>
            </article>
          </div>
        </div>
      </section>

      <section id="processo" className="studio-section studio-process" aria-labelledby="studio-process-title">
        <div className="container">
          <p className="studio-eyebrow"><span>06 /</span> PROCESSO</p>
          <h2 id="studio-process-title" className="studio-heading">
            Da primeira conversa <span>à entrega.</span>
          </h2>
          <div className="studio-process__steps">
            {steps.map((step) => (
              <article className="studio-process__step" key={step.number}>
                <span className="studio-process__number">{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="contato" className="studio-contact" aria-labelledby="studio-contact-title">
        <div className="container">
          <div className="studio-contact__panel">
            <div className="studio-contact__orb" aria-hidden="true" />
            <p className="studio-eyebrow"><span>07 /</span> CONTATO</p>
            <h2 id="studio-contact-title">
              Tem uma ideia? <span>Vamos conversar.</span>
            </h2>
            <p>
              Conte o que você precisa. Podemos avaliar objetivos, possibilidades e
              o melhor caminho para transformar sua ideia em uma experiência digital.
            </p>
            <div className="studio-actions">
              <a className="studio-button studio-button--primary" href="mailto:contato@souzasdev.com?subject=Vamos%20conversar%20sobre%20um%20projeto">
                Iniciar conversa <span aria-hidden="true">↗</span>
              </a>
              <a className="studio-button studio-button--outline" href="https://github.com/Souzas-Dev" target="_blank" rel="noopener noreferrer">
                Explorar GitHub <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
