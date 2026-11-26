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
  { path: "/", lastModified: "2026-11-25" },
  { path: "/sobre", lastModified: "2026-11-25" },
  { path: "/servicos", lastModified: "2026-11-25" },
  { path: "/servicos/sites-institucionais", lastModified: "2026-11-25" },
  { path: "/servicos/landing-pages", lastModified: "2026-11-25" },
  { path: "/servicos/catalogos-cardapios", lastModified: "2026-11-25" },
  { path: "/cases", lastModified: "2026-11-25" },
  { path: "/cases/souzas-dev", lastModified: "2026-11-25" },
  { path: "/cases/estacao-cafe-prosa", lastModified: "2026-11-25" },
] as const;
