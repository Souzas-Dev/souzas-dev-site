import { siteConfig } from "@/config/site";

// Dados estruturados (schema.org) da Souzas Dev, renderizados em todas
// as páginas. Ajudam buscadores a identificar o negócio, a região de
// atendimento e os canais oficiais.
function buildStructuredData() {
  const siteUrl = siteConfig.url.toString();
  const organizationId = new URL("/#organizacao", siteConfig.url).toString();

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": organizationId,
        name: siteConfig.name,
        description: siteConfig.description,
        url: siteUrl,
        image: new URL("/opengraph-image", siteConfig.url).toString(),
        email: siteConfig.contact.email,
        telephone: siteConfig.contact.whatsapp.phone,
        address: {
          "@type": "PostalAddress",
          addressLocality: siteConfig.contact.city,
          addressRegion: siteConfig.contact.region,
          addressCountry: siteConfig.contact.country,
        },
        areaServed: [
          { "@type": "City", name: `${siteConfig.contact.city}, ${siteConfig.contact.region}` },
          { "@type": "Country", name: "Brasil" },
        ],
        founder: {
          "@type": "Person",
          name: siteConfig.founder.name,
          jobTitle: siteConfig.founder.role,
        },
        sameAs: siteConfig.social.map((profile) => profile.href),
      },
      {
        "@type": "WebSite",
        name: siteConfig.name,
        url: siteUrl,
        inLanguage: "pt-BR",
        publisher: { "@id": organizationId },
      },
    ],
  };
}

export function StructuredData() {
  // "<" é escapado para que nenhum texto feche a tag <script>.
  const json = JSON.stringify(buildStructuredData()).replace(/</g, "\u003c");

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: json }}
    />
  );
}
