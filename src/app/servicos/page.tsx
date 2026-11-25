import Link from "next/link";

import { createPageMetadata } from "@/lib/seo/page-metadata";

export const metadata = createPageMetadata({
  title: "Serviços | Souzas Dev",
  description:
    "Sites institucionais, landing pages, catálogos, portfólios e soluções web estruturados de acordo com a necessidade de cada projeto.",
  path: "/servicos",
});

export default function ServicesPage() {
  return (
    <main id="conteudo-principal">
      <section className="services-hero">
        <div className="container services-hero__content">
          <p className="section-eyebrow">Serviços</p>

          <h1>
            Soluções web pensadas para a necessidade real de cada projeto.
          </h1>

          <p className="services-hero__description">
            Da presença institucional a soluções com integrações, cada projeto
            é estruturado com clareza, organização e espaço para evoluir.
          </p>
        </div>
      </section>
      <section
        className="services-list"
        aria-labelledby="services-list-title"
      >
        <div className="container">
          <div className="services-list__header">
            <p className="section-eyebrow">O que desenvolvo</p>

            <h2 id="services-list-title">
              Diferentes formatos para diferentes necessidades.
            </h2>
          </div>

          <div className="services-list__grid">
            <article className="service-detail">
              <span>01</span>
              <div>
                <h3>Sites institucionais</h3>
                <p>
                  Presença digital organizada para apresentar sua empresa,
                  serviços e informações com clareza.
                </p>
                <Link href="/servicos/sites-institucionais">
                  Conhecer o serviço
                </Link>
              </div>
            </article>

            <article className="service-detail">
              <span>02</span>
              <div>
                <h3>Landing pages</h3>
                <p>
                  Páginas focadas em apresentar uma oferta, campanha ou objetivo
                  específico de forma direta.
                </p>
                <Link href="/servicos/landing-pages">
                  Conhecer o serviço
                </Link>
              </div>
            </article>

            <article className="service-detail">
              <span>03</span>
              <div>
                <h3>Catálogos e cardápios</h3>
                <p>
                  Estruturas digitais para organizar produtos, serviços,
                  informações e formas de contato.
                </p>
                <Link href="/servicos/catalogos-cardapios">
                  Conhecer o serviço
                </Link>
              </div>
            </article>

            <article className="service-detail">
              <span>04</span>
              <div>
                <h3>Portfólios profissionais</h3>
                <p>
                  Sites para apresentar trabalho, especialidades, projetos e
                  identidade profissional.
                </p>
                <Link href="/servicos/portfolios">
                  Conhecer o serviço
                </Link>
              </div>
            </article>

            <article className="service-detail">
              <span>05</span>
              <div>
                <h3>Soluções e integrações</h3>
                <p>
                  Recursos web desenvolvidos para necessidades que vão além de
                  páginas institucionais tradicionais.
                </p>
                <Link href="/servicos/solucoes-integracoes">
                  Conhecer o serviço
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>
      <section
        className="services-fit"
        aria-labelledby="services-fit-title"
      >
        <div className="container services-fit__layout">
          <div className="services-fit__heading">
            <p className="section-eyebrow">Escolha da solução</p>

            <h2 id="services-fit-title">
              O formato vem depois da necessidade.
            </h2>
          </div>

          <div className="services-fit__content">
            <article>
              <span>01</span>
              <div>
                <h3>Objetivo</h3>
                <p>
                  Primeiro é preciso entender o que o projeto deve comunicar,
                  organizar ou facilitar.
                </p>
              </div>
            </article>

            <article>
              <span>02</span>
              <div>
                <h3>Conteúdo</h3>
                <p>
                  A quantidade e o tipo de informação ajudam a definir a
                  estrutura mais adequada para a solução.
                </p>
              </div>
            </article>

            <article>
              <span>03</span>
              <div>
                <h3>Evolução</h3>
                <p>
                  Também é considerado o que pode mudar ou crescer depois da
                  primeira entrega.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>
      <section
        className="services-cta"
        aria-labelledby="services-cta-title"
      >
        <div className="container services-cta__layout">
          <div>
            <p className="section-eyebrow">Próximo passo</p>

            <h2 id="services-cta-title">
              Tem uma necessidade específica em mente?
            </h2>

            <p>
              Podemos entender o contexto do projeto e definir uma solução
              compatível com o que você realmente precisa.
            </p>
          </div>

          <div className="services-cta__actions">
            <Link className="button button--primary" href="/#contato">
              Conversar sobre um projeto
            </Link>

            <Link className="button button--secondary" href="/sobre">
              Conhecer a Souzas Dev
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
