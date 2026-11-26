"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { siteConfig } from "@/config/site";

const navigation = [
  { href: "/", label: "Início" },
  { href: "/sobre", label: "Sobre" },
  { href: "/servicos", label: "Serviços" },
  { href: "/cases", label: "Projetos" },
];

// "page" na página do próprio link; "true" nas páginas internas da
// seção (ex.: /servicos/landing-pages marca "Serviços").
function getCurrentState(pathname: string, href: string) {
  if (pathname === href) {
    return "page";
  }

  if (href !== "/" && pathname.startsWith(`${href}/`)) {
    return "true";
  }

  return undefined;
}

export function SiteHeader() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  // Com o menu aberto: Esc fecha e devolve o foco ao botão; um toque ou
  // clique fora do cabeçalho também fecha.
  useEffect(() => {
    if (!isMenuOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !headerRef.current?.contains(event.target)
      ) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [isMenuOpen]);

  return (
    <header className="site-header" ref={headerRef}>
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
          ref={menuButtonRef}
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
              aria-current={getCurrentState(pathname, item.href)}
              onClick={() => setIsMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}

          <a
            className="site-header__cta"
            href={siteConfig.contact.whatsapp.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setIsMenuOpen(false)}
          >
            Vamos conversar
            <span className="visually-hidden"> no WhatsApp (abre em nova aba)</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
