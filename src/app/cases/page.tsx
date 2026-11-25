import Link from "next/link";

import { projects } from "@/config/projects";
import { createPageMetadata } from "@/lib/seo/page-metadata";

export const metadata = createPageMetadata({
  title: "Projetos | Souzas Dev",
  description:
    "Projetos próprios e estudos conceituais de desenvolvimento web e interfaces digitais da Souzas Dev.",
  path: "/cases",
});

export default function CasesPage() {
  return (
    <main id="conteudo-principal">
      <section className="service-page-hero">
        <div className="container service-page-hero__layout">
          <div>
            <p className="section-eyebrow">Projetos</p>
            <h1>Projetos que mostram como uma ideia ganha estrutura.</h1>
          </div>

          <div className="service-page-hero__content">
            <p>
              Um espaço para documentar decisões, ideias e aprendizados de
              cada projeto.
            </p>
            <p>
              Projetos conceituais são identificados como estudos, sem sugerir
              trabalho contratado ou resultados comerciais.
            </p>
          </div>
        </div>
      </section>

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
          </div>
        </div>
      </section>
    </main>
  );
}
