import Link from "next/link";

const footerNavigation = [
  { href: "/#sobre", label: "Sobre" },
  { href: "/#servicos", label: "Serviços" },
  { href: "/cases", label: "Projetos" },
  { href: "/#tecnologias", label: "Tecnologias" },
  { href: "/#processo", label: "Processo" },
] as const;

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__content">
        <div className="site-footer__brand">
          <Link className="site-footer__brand-link" href="/">souzas<span>.dev</span></Link>
          <p>Desenvolvimento web, design de interfaces e soluções digitais com identidade.</p>
          <div className="site-footer__owner">
            <strong>Eduardo Souza</strong>
            <span>Fundador · Souzas Dev</span>
          </div>
        </div>

        <nav className="site-footer__navigation" aria-label="Navegação do rodapé">
          <p className="site-footer__heading">Explorar</p>
          {footerNavigation.map((item) => (
            <Link href={item.href} key={item.href}>{item.label}</Link>
          ))}
        </nav>

        <div className="site-footer__contact">
          <p className="site-footer__heading">Vamos conversar?</p>
          <p>Campo Grande · MS · Brasil</p>
          <a href="mailto:contato@souzasdev.com">contato@souzasdev.com</a>
          <a href="https://github.com/Souzas-Dev" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
          <a href="https://www.instagram.com/souzasdev/" target="_blank" rel="noopener noreferrer">Instagram ↗</a>
        </div>
      </div>
      <div className="container site-footer__bottom">
        <p>© {new Date().getFullYear()} Souzas Dev.</p>
        <p>Feito com atenção aos detalhes.</p>
        <Link href="/#inicio">Voltar ao topo ↑</Link>
      </div>
    </footer>
  );
}
