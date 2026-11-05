"use client";

import Link from "next/link";
import { useState } from "react";

const navigation = [
  { href: "/", label: "Início" },
  { href: "/sobre", label: "Sobre" },
  { href: "/servicos", label: "Serviços" },
  { href: "/cases", label: "Projetos" },
  { href: "/conteudos", label: "Conteúdos" },
  { href: "/labs", label: "Labs" },
];

export function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="container site-header__content">
        <Link
          className="site-header__logo"
          href="/"
          aria-label="Souzas Dev — início"
          onClick={() => setIsMenuOpen(false)}
        >
          {"<Dev.>"}
        </Link>

        <button
          className="site-header__menu-button"
          type="button"
          aria-label={isMenuOpen ? "Fechar menu" : "Abrir menu"}
          aria-controls="site-navigation"
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen((current) => !current)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav
          id="site-navigation"
          className={`site-header__navigation ${
            isMenuOpen ? "site-header__navigation--open" : ""
          }`}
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
            Vamos conversar
          </Link>
        </nav>
      </div>
    </header>
  );
}
