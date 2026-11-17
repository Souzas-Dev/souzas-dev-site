import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Catálogos e Cardápios | Souzas Dev",
  description:
    "Catálogos e cardápios digitais para organizar produtos, serviços, informações e caminhos de contato em uma experiência responsiva.",
};

export default function CatalogosCardapiosPage() {
  return (
    <main id="conteudo-principal">
      <section className="service-page-hero">
        <div className="container service-page-hero__layout">
          <div>
            <p className="section-eyebrow">Catálogos e cardápios</p>
            <h1>Seus produtos e serviços apresentados de forma clara e acessível.</h1>
          </div>

          <div className="service-page-hero__content">
            <p>
              Um catálogo ou cardápio digital facilita a consulta de itens,
              descrições e informações importantes em uma página organizada.
            </p>
            <p>
              A estrutura é definida de acordo com o tipo de negócio, a
              quantidade de informações e a forma de atendimento desejada.
            </p>
            <Link className="button button--primary" href="/#contato">
              Conversar sobre um projeto
            </Link>
          </div>
        </div>
      </section>

      <section
        className="service-page-purpose"
        aria-labelledby="catalog-purpose-title"
      >
        <div className="container">
          <div className="service-page-purpose__header">
            <p className="section-eyebrow">Aplicações</p>
            <h2 id="catalog-purpose-title">
              Uma forma prática de apresentar o que seu negócio oferece.
            </h2>
          </div>

          <div className="service-page-purpose__list">
            <article>
              <span>01</span>
              <div>
                <h3>Catálogos de produtos</h3>
                <p>
                  Reúne itens, descrições, categorias e informações que ajudam
                  o visitante a conhecer as opções disponíveis.
                </p>
              </div>
            </article>
            <article>
              <span>02</span>
              <div>
                <h3>Cardápios digitais</h3>
                <p>
                  Organiza pratos, bebidas e outras opções de atendimento em
                  uma interface fácil de consultar pelo celular.
                </p>
              </div>
            </article>
            <article>
              <span>03</span>
              <div>
                <h3>Apresentação de serviços</h3>
                <p>
                  Facilita a visualização de modalidades, características e
                  orientações relevantes para cada serviço.
                </p>
              </div>
            </article>
            <article>
              <span>04</span>
              <div>
                <h3>Caminhos de contato</h3>
                <p>
                  Permite destacar os canais de atendimento definidos pelo
                  negócio para esclarecer dúvidas ou solicitar informações.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section
        className="service-page-scope"
        aria-labelledby="catalog-scope-title"
      >
        <div className="container service-page-scope__layout">
          <div className="service-page-scope__heading">
            <p className="section-eyebrow">Estrutura do projeto</p>
            <h2 id="catalog-scope-title">
              A organização acompanha o conteúdo e a rotina do negócio.
            </h2>
            <p>
              Quantidade de itens, frequência de atualização e recursos de
              atendimento são considerados para definir o escopo adequado.
            </p>
          </div>

          <div className="service-page-scope__content">
            <article>
              <span>01</span>
              <div>
                <h3>Estrutura das categorias</h3>
                <p>
                  Planejamento de grupos e informações para facilitar a
                  navegação pelo catálogo ou cardápio.
                </p>
              </div>
            </article>
            <article>
              <span>02</span>
              <div>
                <h3>Interface responsiva</h3>
                <p>
                  Apresentação adaptada para consulta em celulares, tablets
                  e computadores.
                </p>
              </div>
            </article>
            <article>
              <span>03</span>
              <div>
                <h3>Informações dos itens</h3>
                <p>
                  Organização de nomes, descrições, imagens e outros dados
                  conforme o material fornecido para o projeto.
                </p>
              </div>
            </article>
            <article>
              <span>04</span>
              <div>
                <h3>Atualizações e integrações</h3>
                <p>
                  A forma de manter o conteúdo e eventuais integrações são
                  avaliadas conforme a necessidade e o escopo contratado.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section
        className="service-page-cta"
        aria-labelledby="catalog-cta-title"
      >
        <div className="container service-page-cta__layout">
          <div>
            <p className="section-eyebrow">Próximo passo</p>
            <h2 id="catalog-cta-title">
              Quer organizar seu catálogo ou cardápio em uma página própria?
            </h2>
            <p>
              Podemos conversar sobre os itens, as informações e os canais de
              atendimento para planejar uma solução adequada ao seu negócio.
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
