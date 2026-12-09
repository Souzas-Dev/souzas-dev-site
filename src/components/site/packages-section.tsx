import { ActionLink } from "@/components/site/action-link";
import { packageTerms, packages } from "@/config/packages";

// Seção de pacotes e preços, usada na home e em /servicos.
export function PackagesSection({ id }: { id: string }) {
  return (
    <section className="packages" id="pacotes" aria-labelledby={id}>
      <div className="container">
        <div className="packages__header">
          <p className="section-eyebrow">Pacotes e preços</p>

          <h2 id={id}>Sites para pequenos negócios de Campo Grande, com preço claro.</h2>

          <p>
            Três formatos com escopo, prazo e valor definidos antes de começar.
          </p>
        </div>

        <div className="packages__grid">
          {packages.map((pkg) => (
            <article
              className={
                pkg.highlight ? "package-card package-card--highlight" : "package-card"
              }
              key={pkg.name}
            >
              <h3>{pkg.name}</h3>

              <p className="package-card__price">
                <strong>{pkg.price}</strong>
                {pkg.priceNote ? <span>{pkg.priceNote}</span> : null}
              </p>

              <p className="package-card__summary">{pkg.summary}</p>

              <ul>
                {pkg.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>

              <p className="package-card__deadline">{pkg.deadline}</p>

              <ActionLink
                className="button button--primary"
                href={pkg.whatsappUrl}
              >
                Pedir orçamento
              </ActionLink>
            </article>
          ))}
        </div>

        <ul className="packages__terms">
          {packageTerms.map((term) => (
            <li key={term}>{term}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
