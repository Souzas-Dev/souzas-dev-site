# Arquitetura — Souzas Dev Site

## 1. Objetivo

O `souzas-dev-site` é a aplicação principal da Souzas Dev.

O projeto concentra, de forma organizada:

- site institucional;
- serviços;
- conteúdos;
- cases;
- demonstrações conceituais;
- ferramentas e labs;
- formulário de contato;
- painel administrativo;
- backend necessário ao próprio site;
- documentação técnica relacionada à aplicação.

Hoje estão implementados o site institucional, as páginas de serviço e os
cases (ver [ROUTES.md](ROUTES.md)). Os demais itens entram em etapas
próprias (ver § 16).

Projetos independentes permanecem em repositórios separados.

---

## 2. Princípios

A arquitetura deve priorizar:

- simplicidade;
- organização modular;
- separação clara de responsabilidades;
- TypeScript com tipagem estrita;
- segurança por padrão;
- acessibilidade e progressive enhancement;
- evolução incremental;
- baixo acoplamento;
- documentação versionada;
- migração controlada do sistema anterior.

Não serão adicionadas abstrações ou dependências sem necessidade concreta.
Hoje o projeto depende apenas de `next`, `react` e `react-dom` em
produção.

---

## 3. Stack atual

- Next.js 16 com App Router;
- React 19;
- TypeScript em modo estrito;
- CSS puro (sem framework), organizado por área;
- ESLint com `eslint-config-next` (Core Web Vitals e TypeScript);
- executor de testes nativo do Node (`node:test`);
- Node.js 24 (`engines` no `package.json`) e npm;
- GitHub Actions e Dependabot.

Fontes: Inter, baixada no build por `next/font` e servida pelo próprio
site (sem requisição ao Google em tempo de execução). As imagens Open
Graph usam recortes locais de Inter e JetBrains Mono.

Outras tecnologias serão incorporadas somente quando suas respectivas
funcionalidades forem implementadas.

---

## 4. Arquitetura da aplicação

O projeto é uma única aplicação Next.js organizada internamente por
responsabilidade. Todas as páginas atuais são geradas de forma estática
no build.

Estrutura atual:

```text
src/
├── app/
├── assets/
│   └── fonts/og/
├── components/
│   ├── home/
│   ├── seo/
│   ├── service-page/
│   └── site/
├── config/
├── lib/
│   ├── motion/
│   └── seo/
└── styles/
public/
└── technologies/
tests/
```

Pastas previstas para etapas futuras, criadas somente quando houver
código real para armazenar:

```text
src/
├── modules/
└── types/
```

Assets estáticos públicos ficam em `public/`. Atualmente,
`public/technologies` armazena os SVGs das tecnologias exibidas na home.

---

## 5. `src/app`

Responsável por:

- rotas;
- layouts;
- páginas;
- metadata;
- Route Handlers;
- composição da interface.

A camada `app` deve permanecer fina: as páginas compõem componentes e
dados vindos de `components` e `config`.

Arquivos de sistema atuais:

- `layout.tsx`: HTML base, fonte, metadata e viewport padrão, link para
  pular ao conteúdo, dados estruturados, background, cabeçalho e rodapé;
- `not-found.tsx`: página 404 (`noindex`);
- `sitemap.ts` e `robots.ts`: gerados a partir de `config/routes.ts` e
  `config/site.ts`;
- `opengraph-image.tsx` (um por rota pública): imagem de
  compartilhamento;
- `icon.svg`, `favicon.ico` e `apple-icon.png`: ícones do site;
- `globals.css`: ponto de entrada dos estilos (ver § 9).

Regras de negócio, acesso a dados e lógica reutilizável não devem ficar
concentrados nas páginas.

---

## 6. `src/modules`

Ainda não existe. Será responsável pelas funcionalidades organizadas por
domínio.

Exemplos futuros:

```text
modules/
├── auth/
├── contacts/
├── cases/
├── content/
├── demos/
└── diagnostics/
```

Cada módulo deve possuir apenas as estruturas necessárias para seu
domínio.

---

## 7. `src/components`

Responsável por componentes reutilizados entre diferentes partes da
aplicação.

Estrutura atual:

- `components/site`: estrutura global do site — cabeçalho (menu
  responsivo com página atual marcada), rodapé, background de código e
  `ActionLink` (escolhe `<Link>` para rotas internas e `<a>` em nova
  aba, com aviso para leitores de tela, para links externos como o
  WhatsApp);
- `components/home`: componentes específicos da página inicial (terminal
  animado);
- `components/service-page`: seções compartilhadas pelas páginas de
  serviço, pelos cases e pela 404 (hero, lista numerada, escopo e chamada
  final). Cada página informa apenas o conteúdo;
- `components/seo`: dados estruturados (JSON-LD) renderizados no layout.

Componentes pertencentes exclusivamente a um módulo devem permanecer
dentro do próprio módulo.

Componentes que usam estado ou APIs do navegador (`"use client"`) são
apenas o cabeçalho, o background de código e o terminal; os demais são
Server Components.

---

## 8. `src/lib`

Responsável por infraestrutura compartilhada.

Estrutura atual:

- `lib/motion/can-use-motion.ts`: decide quando animações podem ser
  executadas (respeita `prefers-reduced-motion`, economia de dados e
  aparelhos com pouca memória ou poucos núcleos);
- `lib/seo/page-metadata.ts`: metadata padrão das páginas públicas —
  título no formato `Página | Souzas Dev`, descrição, canonical, Open
  Graph e cartão do X/Twitter;
- `lib/seo/og-image.tsx`: modelo das imagens de compartilhamento. Cada
  rota pública tem um `opengraph-image.tsx` que informa etiqueta, título,
  frase e caminho; as imagens são geradas no build. As fontes ficam em
  `src/assets/fonts/og` (recortes de Inter e JetBrains Mono, licença OFL).

Animações seguem progressive enhancement: a interface permanece funcional
e visualmente coerente sem movimento, e a animação é ativada somente
quando o ambiente permite.

Exemplos futuros:

- banco de dados;
- segurança;
- validação;
- observabilidade;
- serviços externos.

`lib` não deve se tornar uma pasta genérica para qualquer função auxiliar.

---

## 9. `src/config` e `src/styles`

### `src/config`

Responsável pela configuração e pelos dados centralizados da aplicação.
Os arquivos não fazem leitura de banco nem de serviços externos.

Estrutura atual:

- `config/site.ts`: nome, descrição, idioma, URL pública, cor do tema,
  contato (e-mail e WhatsApp, com o link `wa.me` e a mensagem inicial),
  redes sociais e fundador. É a única fonte desses dados: cabeçalho,
  rodapé, botões de contato e dados estruturados leem daqui. A URL pode ser sobrescrita pela
  variável de ambiente `SITE_URL` no build (ver `.env.example`);
- `config/routes.ts`: rotas públicas publicadas e a data da última
  mudança de conteúdo de cada uma. Alimenta o sitemap e os testes. Não
  importa outros módulos, porque os testes o carregam direto pelo Node;
- `config/services.ts`: serviços exibidos na home e em `/servicos`.
  Serviços sem `href` aparecem como "Em breve";
- `config/projects.ts`: projetos exibidos na home e em `/cases`.

### `src/styles`

CSS puro, um arquivo por área:

| Arquivo | Conteúdo |
| --- | --- |
| `base.css` | variáveis de cor e medidas, reset, foco visível e link para pular ao conteúdo |
| `site-header.css` | cabeçalho e menu |
| `site-footer.css` | rodapé |
| `components.css` | botões e selo "Em breve" |
| `home.css` | seções da página inicial |
| `code-background.css` | background de código animado |
| `about.css` | página Sobre |
| `services.css` | página Serviços |
| `service-page.css` | páginas de serviço, cases e 404 |

`src/app/globals.css` apenas importa esses arquivos. A ordem dos imports
é a ordem da cascata. As classes seguem o padrão BEM
(`bloco__elemento--modificador`).

---

## 10. `src/types`

Ainda não existe. Reservada para tipos realmente compartilhados entre
diferentes domínios.

Tipos específicos devem permanecer próximos ao código que os utiliza.

---

## 11. Conteúdo editorial

Conteúdo institucional não será colocado em banco de dados sem
necessidade.

Hoje o conteúdo fica versionado junto ao código: textos das páginas em
cada `page.tsx` e listas reutilizadas (serviços, projetos) em
`src/config`.

---

## 12. Cases e demonstrações

Cases e demonstrações possuem responsabilidades diferentes.

### Case

Apresenta o projeto dentro do portfólio da Souzas Dev:

- contexto;
- objetivo;
- decisões;
- tecnologias;
- processo;
- resultado demonstrável.

### Demo

Representa a experiência funcional de um projeto conceitual.

Projetos conceituais devem ser identificados claramente como
demonstrações e não devem sugerir contratação, cliente ou produção real
quando isso não existir. O case `/cases/estacao-cafe-prosa`, por exemplo,
é identificado como "Estudo conceitual · Não comercial".

---

## 13. Backend

Ainda não implementado. O backend necessário ao site fará parte da mesma
aplicação Next.js.

Poderá utilizar:

- Server Components;
- Server Actions;
- Route Handlers;
- módulos server-side.

A existência de uma única aplicação não elimina a separação entre
interface, regras de negócio e infraestrutura.

---

## 14. Banco de dados

A camada de persistência será adicionada quando o primeiro recurso
realmente dependente de banco for implementado.

Planejamento atual:

- PostgreSQL;
- Supabase como infraestrutura;
- Drizzle ORM.

Essa stack ainda não faz parte do projeto e deverá ser incorporada em
etapa própria.

---

## 15. Autenticação

A forma de implementar a autenticação do painel administrativo ainda
está em aberto e será decidida antes da etapa de autenticação.

Diretriz: não implementar sessão, armazenamento de senha e proteção
contra força bruta do zero. Esses mecanismos concentram falhas graves
quando feitos manualmente. A decisão deve avaliar primeiro soluções
consolidadas, como o Supabase Auth (já previsto na stack de
persistência) ou uma biblioteca de autenticação mantida pela comunidade,
e ser registrada neste documento.

Requisitos que a solução escolhida deve atender:

- autenticação server-side;
- sessões persistentes;
- cookies HttpOnly;
- proteção de rotas no servidor;
- hash seguro de senha;
- rate limiting;
- revogação de sessões.

A implementação será realizada em etapa específica.

---

## 16. Migração

A aplicação anterior continuará sendo utilizada apenas como referência
durante a reconstrução.

| Etapa | Situação |
| --- | --- |
| 1. Fundação técnica | Concluída |
| 2. Arquitetura | Concluída |
| 3. Site institucional | Em andamento (faltam Portfólios e Soluções e integrações) |
| 4. Componentização | Em andamento (seções de página de serviço e listas em `config`) |
| 5. Cases | Em andamento (dois cases publicados) |
| 6. Demonstrações | Planejada |
| 7. Formulário de contato | Planejada (hoje o contato é por WhatsApp e e-mail) |
| 8. Persistência | Planejada |
| 9. Autenticação | Planejada |
| 10. Painel administrativo | Planejada |
| 11. Validação | Planejada |
| 12. Substituição da aplicação anterior | Planejada |

Nenhum repositório legado deverá ser arquivado antes que seu conteúdo
necessário tenha sido migrado e validado.

---

## 17. Segurança

Cabeçalhos aplicados a todas as respostas (`next.config.ts`):

- `Content-Security-Policy` parcial: `base-uri`, `form-action`,
  `frame-ancestors 'none'` e `object-src 'none'`. Uma CSP completa
  (`script-src` com nonce) deve ser adicionada junto com o backend e
  testada no navegador;
- `Strict-Transport-Security`: dois anos, incluindo subdomínios, sem
  `preload`;
- `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`,
  `Referrer-Policy: strict-origin-when-cross-origin` e
  `Permissions-Policy` restritiva;
- cabeçalho `X-Powered-By` desativado.

Dependências:

- o CI falha com vulnerabilidades altas ou críticas em dependências de
  produção (`npm audit --omit=dev --audit-level=high`);
- o Dependabot abre PRs semanais para npm e GitHub Actions. Atualizações
  major de `@types/node`, `typescript` e `eslint` são ignoradas até
  haver compatibilidade (motivos em `.github/dependabot.yml`);
- as actions do CI são fixadas por SHA.

Segredos: arquivos `.env*` são ignorados pelo Git, exceto
`.env.example`, que contém apenas nomes de variáveis.

---

## 18. Qualidade, Git e integração

O desenvolvimento segue este fluxo:

```text
branch
  ↓
alteração
  ↓
validação local (lint, build, testes)
  ↓
commit
  ↓
push
  ↓
Pull Request
  ↓
GitHub Actions
  ├── npm audit
  ├── lint
  ├── build
  └── testes de fumaça
  ↓
merge
```

A branch `main` deve permanecer em estado funcional.

### Testes

`tests/smoke.test.mjs` usa o executor de testes do próprio Node
(`node:test`), sem dependências extras. Depois de `npm run build`,
`npm test` sobe `next start` em uma porta livre e verifica:

- cada rota de `config/routes.ts`: status 200, título com a marca,
  descrição, canonical, imagens de compartilhamento, um único `h1`, link
  para pular ao conteúdo e JSON-LD;
- a marcação da página atual no menu;
- sitemap (todas as rotas, com data), robots e 404 (`noindex`);
- cabeçalhos de segurança.

Novas rotas adicionadas a `config/routes.ts` passam a ser verificadas
automaticamente.

---

## 19. Deploy e domínio

Hospedagem na Vercel (time `Souzas-Dev`, plano Hobby), projeto
`souzas-dev-site`, conectado a este repositório do GitHub.

- **Produção:** cada push na `main` (ou seja, cada PR mesclado) gera um
  deploy de produção automaticamente. O CI e o deploy são independentes;
  por isso, mudanças entram na `main` somente via PR com CI aprovado.
- **Preview:** cada PR recebe um deploy de preview, protegido pela
  autenticação da Vercel (acessível apenas para membros do time).
- **Node.js:** 24.x nas configurações do projeto, igual ao `engines` do
  `package.json`.
- **Variáveis de ambiente:** nenhuma é necessária em produção; o site usa
  o `SITE_URL` padrão (`https://souzasdev.com`).

### Domínios

| Domínio | Comportamento |
| --- | --- |
| `souzasdev.com` | Domínio principal (canonical, sitemap, Open Graph) |
| `www.souzasdev.com` | Redirect permanente (308) para `souzasdev.com` |
| `souzas-dev-site.vercel.app` | Endereço padrão da Vercel |

HTTP é redirecionado para HTTPS pela Vercel, que também emite os
certificados.

DNS gerenciado fora da Vercel (nameservers `dns-parking.com`, da
Hostinger):

| Tipo | Nome | Valor |
| --- | --- | --- |
| A | `@` | `216.198.79.1` |
| CNAME | `www` | `c9d282ae81c52fd1.vercel-dns-017.com` |

Se algum desses registros mudar, o domínio sai do ar. Os valores
esperados aparecem em Vercel → projeto → Settings → Domains.

### Operação

Com a Vercel CLI (`npm i -g vercel`, `vercel login` e `vercel link`
na pasta do projeto; a pasta `.vercel` criada fica fora do Git):

- `vercel deploy --prod`: deploy manual de produção a partir dos
  arquivos locais;
- `vercel ls`: lista os deploys;
- `vercel rollback`: volta a produção para o deploy anterior;
- `vercel domains inspect souzasdev.com`: situação do domínio.

---

## 20. Decisões futuras

As seguintes decisões serão tomadas somente quando chegarmos às
respectivas etapas:

- estrutura definitiva do design system;
- modelo de conteúdo;
- schema do banco;
- implementação da autenticação;
- estratégia de cache;
- observabilidade;
- testes além dos de fumaça (componentes, ponta a ponta);
- ambientes além de produção e preview (ex.: homologação com `SITE_URL`
  próprio);
- migração das demonstrações existentes.

Evitar decisões antecipadas ajuda a manter a arquitetura proporcional às
necessidades reais do projeto.

---

## 21. Evolução do documento

Este documento deve evoluir junto com a aplicação.

Mudanças relevantes de arquitetura devem ser refletidas aqui para manter
alinhamento entre implementação, documentação e decisões técnicas.
