# Souzas Dev — Site

Aplicação oficial da Souzas Dev.

Este repositório concentra a nova versão unificada do site: páginas
públicas, cases, demonstrações e, em etapas futuras, o backend necessário
ao site e o painel administrativo, além da documentação técnica
relacionada.

## Status

Projeto em reconstrução incremental, publicado em
[souzasdev.com](https://souzasdev.com) pela Vercel. O site anterior continua como
referência até a migração ser concluída (ver
[Arquitetura § Migração](docs/ARCHITECTURE.md#16-migração)).

Implementado:

- páginas públicas: início, sobre, serviços (com três páginas de
  serviço) e projetos (com dois cases); a lista completa está no
  [mapa de rotas](docs/ROUTES.md);
- página 404 em português;
- navegação responsiva, com a página atual marcada no menu e menu mobile
  que fecha com Esc ou toque fora;
- background de código e terminal animados, desligados quando o sistema
  pede menos movimento, economia de dados ou em aparelhos limitados;
- acessibilidade: link para pular ao conteúdo, foco visível por teclado e
  estrutura semântica de títulos;
- SEO: título, descrição, canonical e Open Graph por página, imagem de
  compartilhamento gerada no build para cada rota, dados estruturados
  (schema.org), `sitemap.xml` e `robots.txt`;
- ícones: favicon `<D.>` e ícone `<Dev.>` para a tela inicial do celular;
- cabeçalhos de segurança (CSP parcial, HSTS, `X-Frame-Options` e outros);
- testes de fumaça sobre o build de produção;
- CI com auditoria de dependências, lint, build e testes, e Dependabot
  semanal.

O contato é feito pelo WhatsApp (botões "Conversar sobre um projeto",
"Vamos conversar" e seção de contato da home, com mensagem inicial
pronta) e por e-mail. Os canais ficam em `src/config/site.ts`. O
formulário de contato está planejado para uma etapa posterior.

## Stack

- Next.js 16 (App Router), React 19 e TypeScript (modo estrito);
- CSS puro, organizado por área em `src/styles`;
- ESLint (configuração `eslint-config-next`);
- testes com o executor nativo do Node (`node:test`);
- Node.js 24 e npm;
- GitHub Actions e Dependabot.

## Estrutura

```text
src/
├── app/          rotas, layout, metadata, sitemap, robots e imagens Open Graph
├── components/   componentes compartilhados (site, home, páginas de serviço, SEO)
├── config/       dados do site, rotas públicas, serviços e projetos
├── lib/          SEO (metadata e imagens) e política de animação
├── styles/       CSS por área, importado por src/app/globals.css
└── assets/       fontes usadas nas imagens Open Graph
public/           arquivos estáticos (ícones das tecnologias)
tests/            testes de fumaça
docs/             arquitetura e mapa de rotas
```

Detalhes de cada pasta em [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## Desenvolvimento

Requisitos: Node.js 24 e npm.

```powershell
npm ci
```

```powershell
npm run dev
```

| Comando | O que faz |
| --- | --- |
| `npm run dev` | servidor de desenvolvimento em `http://localhost:3000` |
| `npm run lint` | ESLint |
| `npm run build` | build de produção (inclui checagem de tipos) |
| `npm start` | serve o build de produção |
| `npm test` | testes de fumaça; exige `npm run build` antes |

`npm test` sobe o servidor de produção em uma porta livre e verifica cada
página pública (status, título, metadata, imagem de compartilhamento,
dados estruturados, acessibilidade básica), sitemap, robots, 404 e
cabeçalhos de segurança.

### Variáveis de ambiente

Nenhuma é obrigatória. O modelo está em [`.env.example`](.env.example):

| Variável | Uso |
| --- | --- |
| `SITE_URL` | URL pública usada em canonical, Open Graph, sitemap e robots. Padrão: `https://souzasdev.com`. |
| `NEXT_ALLOWED_DEV_ORIGINS` | Origens extras liberadas no `next dev`, separadas por vírgula. |

### Fluxo de mudanças

Mudanças passam por branch própria e Pull Request. O CI
(`.github/workflows/ci.yml`) roda em cada PR e na `main`:

1. `npm audit --omit=dev --audit-level=high`;
2. `npm run lint`;
3. `npm run build`;
4. `npm test`.

Ao publicar uma nova página, siga o checklist em
[docs/ROUTES.md](docs/ROUTES.md#checklist-para-publicar-uma-nova-página).

## Deploy

O site é publicado na Vercel, conectada a este repositório: cada PR
mesclado na `main` gera um deploy de produção em
[souzasdev.com](https://souzasdev.com), e cada PR recebe um deploy de
preview. `www.souzasdev.com` redireciona para o domínio principal.

Configuração, DNS e comandos de operação (deploy manual e rollback) em
[Arquitetura § Deploy e domínio](docs/ARCHITECTURE.md#19-deploy-e-domínio).

## Documentação

- [Arquitetura do projeto](docs/ARCHITECTURE.md)
- [Mapa de rotas](docs/ROUTES.md)
