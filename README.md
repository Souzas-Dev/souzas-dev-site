# Souzas Dev — Site

Aplicação oficial da Souzas Dev.

Este repositório será responsável pela nova versão unificada do site,
incluindo frontend, backend necessário ao site, painel administrativo,
cases, demonstrações e documentação técnica relacionada.

## Status

Projeto em reconstrução incremental. A Home híbrida com portfólio e serviços está implementada em uma branch de revisão.

Implementado no projeto:

- fundação da aplicação Next.js;
- navegação global responsiva;
- página inicial (`/`);
- página Sobre (`/sobre`);
- página Serviços (`/servicos`);
- página Sites institucionais (`/servicos/sites-institucionais`);
- página Landing Pages (`/servicos/landing-pages`);
- background global com animação progressiva;
- CI com lint e build.
- identidade visual Dark Tech Editorial e página inicial em sete seções;
- portfólio com listagem e páginas de case para projeto próprio e estudo conceitual;
- tokens visuais, layout responsivo e tratamento de movimento reduzido;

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

Mudanças passam por branch própria, Pull Request e CI antes da integração à `main`.

## Documentação

- [Arquitetura do projeto](docs/ARCHITECTURE.md)
- [Mapa de rotas](docs/ROUTES.md)
- [Design system V1](docs/DESIGN_SYSTEM.md)
