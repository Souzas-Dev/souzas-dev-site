import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Página não encontrada | Souzas Dev",
  robots: {
    index: false,
  },
};

export default function NotFound() {
  return (
    <main id="conteudo-principal">
      <section className="service-page-hero">
        <div className="container service-page-hero__layout">
          <div>
            <p className="section-eyebrow">Erro 404</p>
            <h1>Página não encontrada.</h1>
          </div>

          <div className="service-page-hero__content">
            <p>
              O endereço acessado não existe ou ainda não foi publicado.
            </p>
            <p>
              Use o menu acima ou volte para a página inicial para continuar
              navegando.
            </p>
            <Link className="button button--primary" href="/">
              Voltar ao início
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
