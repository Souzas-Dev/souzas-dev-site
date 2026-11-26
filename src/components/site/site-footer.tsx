import Link from "next/link";

import { siteConfig } from "@/config/site";

const footerNavigation = [
  { href: "/sobre", label: "Sobre" },
  { href: "/servicos", label: "Serviços" },
  { href: "/cases", label: "Projetos" },
];

// As páginas são geradas no build; o ano é o do último deploy.
const currentYear = new Date().getFullYear();

export function SiteFooter() {
  const { contact, founder, social } = siteConfig;

  return (
    <footer className="site-footer">
      <div className="container site-footer__content">
        <div className="site-footer__brand">
          <Link
            className="site-footer__brand-link"
            href="/"
          >
            {siteConfig.name}
          </Link>

          <p>
            Desenvolvimento web e soluções digitais.
          </p>

          <div className="site-footer__owner">
            <strong>{founder.name}</strong>
            <span>{founder.role}</span>
          </div>
        </div>

        <nav
          className="site-footer__navigation"
          aria-label="Navegação do rodapé"
        >
          <p className="site-footer__heading">
            Navegação
          </p>

          {footerNavigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="site-footer__contact">
          <p className="site-footer__heading">
            Contato
          </p>

          <p>{contact.city} — {contact.region}</p>

          <a
            href={contact.whatsapp.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp {contact.whatsapp.display}
            <span className="visually-hidden"> (abre em nova aba)</span>
          </a>

          <a href={`mailto:${contact.email}`}>
            {contact.email}
          </a>

          {social.map((profile) => (
            <a
              key={profile.href}
              href={profile.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {profile.label}
              <span className="visually-hidden"> (abre em nova aba)</span>
            </a>
          ))}
        </div>
      </div>

      <div className="container site-footer__bottom">
        <p>© {currentYear} {siteConfig.name}.</p>

        <p>Tecnologia para transformar ideias.</p>

        <Link href="/">
          Voltar ao início
        </Link>
      </div>
    </footer>
  );
}
