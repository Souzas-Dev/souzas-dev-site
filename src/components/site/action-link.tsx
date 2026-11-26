import Link from "next/link";
import type { ReactNode } from "react";

// Link que escolhe o elemento certo pelo destino:
// - rotas internas usam <Link> (navegação sem recarregar a página);
// - links externos (http/https, ex.: WhatsApp) abrem em nova aba, com
//   aviso para leitores de tela;
// - mailto: e tel: usam <a> simples.
export function ActionLink({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: ReactNode;
}) {
  if (/^https?:\/\//.test(href)) {
    return (
      <a
        className={className}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
      >
        {children}
        <span className="visually-hidden"> (abre em nova aba)</span>
      </a>
    );
  }

  if (/^(mailto|tel):/.test(href)) {
    return (
      <a className={className} href={href}>
        {children}
      </a>
    );
  }

  return (
    <Link className={className} href={href}>
      {children}
    </Link>
  );
}
