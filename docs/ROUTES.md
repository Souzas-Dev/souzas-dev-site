# Rotas — Souzas Dev Site

Este documento registra as rotas públicas da aplicação e as rotas que
devem ser consideradas durante a reconstrução do site.

O objetivo é preservar URLs relevantes do site anterior, evitar
regressões e planejar redirects quando uma rota antiga for substituída.

Situações usadas nas tabelas:

- **Implementada**: publicada nesta aplicação, presente em
  `src/config/routes.ts` (e, portanto, no sitemap e nos testes);
- **Planejada**: rota a preservar do site anterior ou prevista, ainda sem
  página nesta aplicação.

---

## Resumo

- Implementadas: `/`, `/sobre`, `/servicos`, quatro páginas de serviço,
  `/cases` e um case (9 rotas públicas), além de 404, `robots.txt` e
  `sitemap.xml`;
- planejadas: duas páginas de serviço, conteúdos, labs, autenticação e
  administração.

---

## 1. Institucional

| Rota | Finalidade | Situação |
| --- | --- | --- |
| `/` | Página inicial | Implementada |
| `/sobre` | Apresentação da Souzas Dev | Implementada |
| `/servicos` | Visão geral dos serviços | Implementada |

### Serviços

| Rota | Finalidade | Situação |
| --- | --- | --- |
| `/servicos/sites-institucionais` | Sites institucionais | Implementada |
| `/servicos/landing-pages` | Landing pages | Implementada |
| `/servicos/catalogos-cardapios` | Catálogos e cardápios | Implementada |
| `/servicos/suporte-tecnico` | Suporte técnico em Campo Grande | Implementada |
| `/servicos/portfolios` | Portfólios profissionais | Planejada (aparece como "Em breve") |
| `/servicos/solucoes-integracoes` | Soluções e integrações | Planejada (aparece como "Em breve") |

A lista de serviços fica em `src/config/services.ts` e alimenta a home e
`/servicos`. Um serviço sem `href` aparece como "Em breve"; ao publicar a
página, informe o `href`.

---

## 2. Cases

| Rota | Finalidade | Situação |
| --- | --- | --- |
| `/cases` | Listagem de projetos | Implementada |
| `/cases/moventra` | Case do sistema Moventra | Implementada |
| `/cases/souzas-dev` | Case da própria Souzas Dev | Implementada |
| `/cases/estacao-cafe-prosa` | Case Estação Café & Prosa () | Implementada |

A lista de projetos fica em `src/config/projects.ts` e alimenta a home e
`/cases`.

---

## 3. Conteúdos

| Rota | Finalidade | Situação |
| --- | --- | --- |
| `/conteudos` | Índice de conteúdos | Planejada |
| `/conteudos/o-que-um-site-institucional-precisa-ter` | Conteúdo editorial | Planejada |

---

## 4. Labs

| Rota | Finalidade | Situação |
| --- | --- | --- |
| `/labs` | Área de experimentos | Planejada |
| `/labs/diagnostico` | Diagnóstico interativo | Planejada |

---

## 5. Autenticação e administração

| Rota | Finalidade | Situação |
| --- | --- | --- |
| `/login` | Acesso administrativo | Planejada |
| `/admin` | Painel administrativo | Planejada |

As rotas administrativas serão reconstruídas em etapa própria, com
autenticação server-side e proteção de acesso. Não devem entrar no
sitemap.

---

## 6. Rotas de sistema

| Rota | Finalidade | Situação |
| --- | --- | --- |
| 404 | Página de não encontrado (`noindex`) | Implementada em `src/app/not-found.tsx` |
| `/robots.txt` | Diretivas para crawlers | Implementada em `src/app/robots.ts` |
| `/sitemap.xml` | Sitemap público | Implementada em `src/app/sitemap.ts`, a partir de `src/config/routes.ts` |
| `/opengraph-image` e `<rota>/opengraph-image` | Imagem de compartilhamento de cada página | Implementada em `opengraph-image.tsx` de cada rota |
| `/icon.svg`, `/favicon.ico`, `/apple-icon.png` | Ícones do site | Implementados em `src/app` |

O sitemap lista apenas rotas publicadas.

### Checklist para publicar uma nova página

1. Criar `src/app/<rota>/page.tsx` com `createPageMetadata`
   (`src/lib/seo/page-metadata.ts`), informando o título sem a marca, a
   descrição e o caminho, e `<main id="conteudo-principal">`.
2. Criar `src/app/<rota>/opengraph-image.tsx` com `createOgImage`
   (`src/lib/seo/og-image.tsx`).
3. Adicionar o caminho e a data em `src/config/routes.ts`. O sitemap e os
   testes de fumaça passam a incluir a rota automaticamente.
4. Se for um serviço ou projeto, informar o `href` em
   `src/config/services.ts` ou adicionar o item em
   `src/config/projects.ts`.
5. Atualizar a tabela correspondente neste documento.
6. Rodar `npm run lint`, `npm run build` e `npm test`.

Ao mudar o texto de uma página existente, atualize o `lastModified` dela
em `src/config/routes.ts`.

---

## 7. Redirects

Nenhum redirect está configurado no momento.

Mudanças de URL devem ser tratadas de forma explícita.

Quando uma rota antiga deixar de existir, deve ser avaliado se há uma
nova rota equivalente.

Se houver equivalência, deve ser criado redirect permanente, versionado
em `next.config.ts` (`redirects()`).

Não devem ser criados redirects genéricos apenas para ocultar páginas
inexistentes.

---

## 8. Regras de migração

Durante a reconstrução:

- rotas públicas relevantes devem ser preservadas sempre que possível;
- mudanças de slug devem ser documentadas;
- redirects devem ser versionados junto ao código;
- páginas antigas não devem ser removidas sem validação;
- links internos devem ser revisados após cada migração;
- sitemap e robots devem refletir apenas rotas válidas;
- rotas administrativas não devem ser expostas sem proteção adequada.

---

## 9. Rotas futuras

Novas rotas serão adicionadas somente quando houver uma funcionalidade
real correspondente.

Possíveis exemplos futuros:

- `/demos`;
- `/demos/estacao-cafe-prosa`;
- `/demos/clinica-ser`;
- `/demos/psicologo`.

Essas rotas ainda não fazem parte da aplicação atual e deverão ser
definidas durante a etapa de migração das demonstrações.

---

## 10. Evolução do documento

Este mapa deve ser atualizado sempre que:

- uma rota for criada;
- uma rota for removida;
- uma URL mudar;
- um redirect for adicionado;
- uma funcionalidade pública mudar de endereço.

O objetivo é manter o histórico de navegação da aplicação previsível
durante toda a migração.
