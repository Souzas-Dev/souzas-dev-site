import Link from "next/link";

const footerNavigation = [
  { href: "/sobre", label: "Sobre" },
  { href: "/servicos", label: "Serviços" },
  { href: "/cases", label: "Projetos" },
  { href: "/conteudos", label: "Conteúdos" },
  { href: "/labs", label: "Labs" },
];

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__content">
        <div className="site-footer__brand">
          <Link
            className="site-footer__brand-link"
            href="/"
          >
            Souzas Dev
          </Link>

          <p>
            Desenvolvimento web e soluções digitais.
          </p>

          <div className="site-footer__owner">
            <strong>Eduardo Souza</strong>
            <span>Fundador e Desenvolvedor Web</span>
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

          <p>Campo Grande — MS</p>

          <a href="mailto:contato@souzasdev.com">
            contato@souzasdev.com
          </a>

          <a
            href="https://github.com/Souzas-Dev"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>

          <a
            href="https://www.instagram.com/souzasdev/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Instagram
          </a>
        </div>
      </div>

      <div className="container site-footer__bottom">
        <p>© Souzas Dev.</p>

        <p>Tecnologia para transformar ideias.</p>

        <Link href="/">
          Voltar ao início
        </Link>
      </div>
    </footer>
  );
}
