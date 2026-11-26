# Souzas Dev — Site

Aplicação oficial da Souzas Dev.

Este repositório será responsável pela nova versão unificada do site,
incluindo frontend, backend necessário ao site, painel administrativo,
cases, demonstrações e documentação técnica relacionada.

## Status

Projeto em reconstrução incremental.

Implementado no projeto:

- fundação da aplicação Next.js;
- navegação global responsiva;
- página inicial (`/`);
- página Sobre (`/sobre`);
- página Serviços (`/servicos`);
- página Sites institucionais (`/servicos/sites-institucionais`);
- página Landing Pages (`/servicos/landing-pages`);
- página Catálogos e cardápios (`/servicos/catalogos-cardapios`);
- páginas de projetos (`/cases`, `/cases/souzas-dev`, `/cases/estacao-cafe-prosa`);
- background global com animação progressiva;
- página 404 em português (`not-found.tsx`);
- metadata por página (título, descrição, canonical e Open Graph), `sitemap.xml` e `robots.txt`;
- imagem de compartilhamento (Open Graph) gerada no build para cada página pública;
- favicon `<D.>` para abas e favoritos e ícone `<Dev.>` para a tela inicial do celular (`src/app/icon.svg`, `favicon.ico` e `apple-icon.png`);
- dados estruturados (schema.org) com o perfil do negócio em todas as páginas;
- acessibilidade: link para pular ao conteúdo, foco visível, página atual marcada no menu e menu mobile com Esc;
- testes de fumaça sobre o build (`tests/smoke.test.mjs`);
- CI com auditoria de dependências, lint, build e testes.

## Stack atual

- Next.js 16;
- React 19;
- TypeScript;
- App Router;
- ESLint;
- npm;
- GitHub Actions.

## Princípios

- organização modular;
- TypeScript;
- segurança por padrão;
- documentação versionada;
- migração controlada do sistema anterior;
- projetos conceituais claramente identificados como demonstrações.

## Estrutura

A arquitetura evolui conforme funcionalidades reais são implementadas, evitando abstrações e dependências antecipadas.

## Desenvolvimento

Validações principais:

- `npm run lint`
- `npm run build`
- `npm test` (depois do build: sobe o servidor de produção e verifica rotas, metadata e cabeçalhos)

Variáveis de ambiente opcionais estão documentadas em `.env.example`.

Mudanças passam por branch própria, Pull Request e CI antes da integração à `main`.

## Documentação

- [Arquitetura do projeto](docs/ARCHITECTURE.md)
- [Mapa de rotas](docs/ROUTES.md)
