import Link from "next/link";

import { ServicePageHero } from "@/components/service-page/service-page-sections";
import { projects } from "@/config/projects";
import { createPageMetadata } from "@/lib/seo/page-metadata";

export const metadata = createPageMetadata({
  title: "Projetos",
  description:
    "Projetos próprios da Souzas Dev e espaço para os primeiros cases de clientes de Campo Grande/MS, publicados com autorização.",
  path: "/cases",
});

export default function CasesPage() {
  return (
    <main id="conteudo-principal">
      <ServicePageHero
        eyebrow="Projetos"
        title="Projetos que mostram como uma ideia ganha estrutura."
        paragraphs={[
          "Dois projetos próprios publicados: o sistema Moventra, em produção, e o site da Souzas Dev.",
          "Os cases de clientes entram aqui conforme forem entregues e autorizados. Nenhum cliente ou depoimento é inventado.",
        ]}
      />

      <section className="home-projects" aria-label="Lista de projetos">
        <div className="container">
          <div className="home-projects__grid">
            {projects.map((project) => (
              <article className="project-card" key={project.slug}>
                <div className="project-card__meta">
                  <span>{project.kind}</span>
                  <span>{project.name}</span>
                </div>

                <div className="project-card__content">
                  <h2>{project.title}</h2>

                  <p>{project.summary}</p>

                  <Link href={`/cases/${project.slug}`}>
                    Conhecer o projeto
                  </Link>
                </div>
              </article>
            ))}

            <article className="cases-soon">
              <h2>Primeiros cases em breve</h2>

              <p>
                Os primeiros projetos para clientes de Campo Grande serão
                publicados aqui, com resultado real e autorização de cada um.
              </p>
            </article>
          </div>
        </div>
      </section>
    </main>
  );
}
