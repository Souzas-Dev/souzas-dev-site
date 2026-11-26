import { ActionLink } from "@/components/site/action-link";
import { siteConfig } from "@/config/site";

// Seções compartilhadas pelas páginas de serviço, de projeto e pela 404.
// Mantêm a mesma marcação e as mesmas classes (ver
// src/styles/service-page.css); o conteúdo vem de cada página.

type LinkAction = {
  href: string;
  label: string;
};

type NumberedItem = {
  title: string;
  description: string;
};

function formatIndex(index: number) {
  return String(index + 1).padStart(2, "0");
}

function NumberedArticles({ items }: { items: readonly NumberedItem[] }) {
  return items.map((item, index) => (
    <article key={item.title}>
      <span>{formatIndex(index)}</span>

      <div>
        <h3>{item.title}</h3>
        <p>{item.description}</p>
      </div>
    </article>
  ));
}

export function ServicePageHero({
  eyebrow,
  title,
  paragraphs,
  action,
}: {
  eyebrow: string;
  title: string;
  paragraphs: readonly string[];
  action?: LinkAction;
}) {
  return (
    <section className="service-page-hero">
      <div className="container service-page-hero__layout">
        <div>
          <p className="section-eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
        </div>

        <div className="service-page-hero__content">
          {paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}

          {action ? (
            <ActionLink className="button button--primary" href={action.href}>
              {action.label}
            </ActionLink>
          ) : null}
        </div>
      </div>
    </section>
  );
}

export function ServicePagePurpose({
  id,
  eyebrow,
  title,
  items,
}: {
  id: string;
  eyebrow: string;
  title: string;
  items: readonly NumberedItem[];
}) {
  return (
    <section className="service-page-purpose" aria-labelledby={id}>
      <div className="container">
        <div className="service-page-purpose__header">
          <p className="section-eyebrow">{eyebrow}</p>
          <h2 id={id}>{title}</h2>
        </div>

        <div className="service-page-purpose__list">
          <NumberedArticles items={items} />
        </div>
      </div>
    </section>
  );
}

export function ServicePageScope({
  id,
  eyebrow,
  title,
  description,
  items,
}: {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  items: readonly NumberedItem[];
}) {
  return (
    <section className="service-page-scope" aria-labelledby={id}>
      <div className="container service-page-scope__layout">
        <div className="service-page-scope__heading">
          <p className="section-eyebrow">{eyebrow}</p>
          <h2 id={id}>{title}</h2>
          <p>{description}</p>
        </div>

        <div className="service-page-scope__content">
          <NumberedArticles items={items} />
        </div>
      </div>
    </section>
  );
}

export function ServicePageCta({
  id,
  title,
  description,
  primaryAction = {
    href: siteConfig.contact.whatsapp.url,
    label: "Conversar sobre um projeto",
  },
  secondaryAction,
}: {
  id: string;
  title: string;
  description: string;
  primaryAction?: LinkAction;
  secondaryAction: LinkAction;
}) {
  return (
    <section className="service-page-cta" aria-labelledby={id}>
      <div className="container service-page-cta__layout">
        <div>
          <p className="section-eyebrow">Próximo passo</p>
          <h2 id={id}>{title}</h2>
          <p>{description}</p>
        </div>

        <div className="service-page-cta__actions">
          <ActionLink className="button button--primary" href={primaryAction.href}>
            {primaryAction.label}
          </ActionLink>

          <ActionLink
            className="button button--secondary"
            href={secondaryAction.href}
          >
            {secondaryAction.label}
          </ActionLink>
        </div>
      </div>
    </section>
  );
}
