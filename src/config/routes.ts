// Rotas públicas publicadas (ver docs/ROUTES.md). Alimenta o sitemap e
// os testes de fumaça (tests/smoke.test.mjs).
//
// `lastModified` é a data da última mudança relevante de conteúdo da
// página (AAAA-MM-DD). Atualize ao alterar o texto de uma página, não a
// cada ajuste de estilo ou refatoração.
//
// Este arquivo não deve importar outros módulos: os testes o carregam
// diretamente pelo Node.
export const publicRoutes = [
  { path: "/", lastModified: "2026-12-09" },
  { path: "/sobre", lastModified: "2026-12-09" },
  { path: "/servicos", lastModified: "2026-12-09" },
  { path: "/servicos/sites-institucionais", lastModified: "2026-12-09" },
  { path: "/servicos/landing-pages", lastModified: "2026-12-09" },
  { path: "/servicos/catalogos-cardapios", lastModified: "2026-12-09" },
  { path: "/servicos/suporte-tecnico", lastModified: "2026-12-13" },
  { path: "/cases", lastModified: "2026-12-09" },
  { path: "/cases/moventra", lastModified: "2026-12-12" },
  { path: "/cases/souzas-dev", lastModified: "2026-12-09" },
] as const;
