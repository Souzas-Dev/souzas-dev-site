"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const navigation = [
  { href: "/#sobre", label: "Sobre" },
  { href: "/#servicos", label: "Serviços" },
  { href: "/#projetos", label: "Projetos" },
  { href: "/#tecnologias", label: "Tecnologias" },
  { href: "/#processo", label: "Processo" },
] as const;

export function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isMenuOpen) return;

    function onEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setIsMenuOpen(false);
    }

    document.addEventListener("keydown", onEscape);
    return () => document.removeEventListener("keydown", onEscape);
  }, [isMenuOpen]);

  return (
    <header className="site-header">
      <div className="container site-header__content">
        <Link
          className="site-header__logo"
          href="/"
          aria-label="Souzas Dev — página inicial"
          onClick={() => setIsMenuOpen(false)}
        >
          souzas<span>.dev</span>
        </Link>

        <button
          className="site-header__menu-button"
          type="button"
          aria-label={isMenuOpen ? "Fechar menu" : "Abrir menu"}
          aria-controls="site-navigation"
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen((current) => !current)}
        >
          <span /><span /><span />
        </button>

        <nav
          id="site-navigation"
          className={"site-header__navigation" + (isMenuOpen ? " site-header__navigation--open" : "")}
          aria-label="Navegação principal"
        >
          {navigation.map((item) => (
            <Link
              className="site-header__link"
              key={item.href}
              href={item.href}
              onClick={() => setIsMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <Link
            className="site-header__cta"
            href="/#contato"
            onClick={() => setIsMenuOpen(false)}
          >
            Iniciar conversa <span aria-hidden="true">↗</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
