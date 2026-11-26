# Rotas — Souzas Dev Site

Este documento registra as rotas públicas que devem ser consideradas durante a reconstrução do site.

O objetivo é preservar URLs relevantes, evitar regressões e planejar redirects quando uma rota antiga for substituída.

---

## Estado atual da reconstrução

- `/`: implementada e integrada à `main`;
- `/sobre`: implementada e integrada à `main`;
- `/servicos`: implementada e integrada à `main`;
- `/servicos/sites-institucionais`: implementada e integrada à `main`;
- `/servicos/landing-pages`: implementada;
- `/servicos/catalogos-cardapios`: implementada;
- `/cases`, `/cases/souzas-dev` e `/cases/estacao-cafe-prosa`: implementadas;
- demais rotas: planejadas para etapas posteriores.

---

## 1. Institucional

| Rota | Finalidade | Status |
| --- | --- | --- |
| `/` | Página inicial | Manter |
| `/sobre` | Apresentação da Souzas Dev | Manter |
| `/servicos` | Visão geral dos serviços | Manter |

### Serviços

| Rota | Finalidade | Status |
| --- | --- | --- |
| `/servicos/sites-institucionais` | Sites institucionais | Manter |
| `/servicos/landing-pages` | Landing pages | Manter |
| `/servicos/catalogos-cardapios` | Catálogos e cardápios | Manter |
| `/servicos/portfolios` | Portfólios profissionais | Manter |
| `/servicos/solucoes-integracoes` | Soluções e integrações | Manter |

---
## 2. Cases

| Rota | Finalidade | Status |
| --- | --- | --- |
| `/cases` | Listagem de cases | Implementada |
| `/cases/estacao-cafe-prosa` | Case Estação Café & Prosa (estudo conceitual) | Implementada |
| `/cases/souzas-dev` | Case da própria Souzas Dev | Implementada |

A lista de projetos fica em `src/config/projects.ts` e alimenta a home e `/cases`.

---

## 3. Conteúdos

| Rota | Finalidade | Status |
| --- | --- | --- |
| `/conteudos` | Índice de conteúdos | Manter |
| `/conteudos/o-que-um-site-institucional-precisa-ter` | Conteúdo editorial | Manter |

---

## 4. Labs

| Rota | Finalidade | Status |
| --- | --- | --- |
| `/labs` | Área de experimentos | Manter |
| `/labs/diagnostico` | Diagnóstico interativo | Manter |

---
## 5. Autenticação e administração

| Rota | Finalidade | Status |
| --- | --- | --- |
| `/login` | Acesso administrativo | Manter |
| `/admin` | Painel administrativo | Manter |

As rotas administrativas serão reconstruídas em etapa própria, com autenticação server-side e proteção de acesso.

---

## 6. Rotas de sistema

| Rota | Finalidade | Status |
| --- | --- | --- |
| `/404` | Página de não encontrado | Implementada em `src/app/not-found.tsx` |
| `/robots.txt` | Diretivas para crawlers | Implementada em `src/app/robots.ts` |
| `/sitemap.xml` | Sitemap público | Implementada em `src/app/sitemap.ts` a partir de `src/config/routes.ts` |

O sitemap lista apenas rotas publicadas. Ao publicar uma nova página pública, adicione o caminho e a data em `src/config/routes.ts` e crie o `opengraph-image.tsx` da rota (ver `src/lib/seo/og-image.tsx`). Os testes de fumaça passam a verificar a nova rota automaticamente. Ao mudar o texto de uma página, atualize o `lastModified` dela.

---
## 7. Redirects

Mudanças de URL devem ser tratadas de forma explícita.

Quando uma rota antiga deixar de existir, deve ser avaliado se há uma nova rota equivalente.

Se houver equivalência, deve ser criado redirect permanente.

Não devem ser criados redirects genéricos apenas para ocultar páginas inexistentes.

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

Novas rotas serão adicionadas somente quando houver uma funcionalidade real correspondente.

Possíveis exemplos futuros:

- `/demos`;
- `/demos/estacao-cafe-prosa`;
- `/demos/clinica-ser`;
- `/demos/psicologo`.

Essas rotas ainda não fazem parte da aplicação atual e deverão ser definidas durante a etapa de migração das demonstrações.

---

## 10. Evolução do documento

Este mapa deve ser atualizado sempre que:

- uma rota for criada;
- uma rota for removida;
- uma URL mudar;
- um redirect for adicionado;
- uma funcionalidade pública mudar de endereço.

O objetivo é manter o histórico de navegação da aplicação previsível durante toda a migração.
