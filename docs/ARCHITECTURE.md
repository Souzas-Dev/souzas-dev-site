# Arquitetura — Souzas Dev Site

## 1. Objetivo

O `souzas-dev-site` será a aplicação principal da Souzas Dev.

O projeto será responsável por concentrar, de forma organizada:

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

Projetos independentes permanecem em repositórios separados.

---

## 2. Princípios

A arquitetura deve priorizar:

- simplicidade;
- organização modular;
- separação clara de responsabilidades;
- TypeScript com tipagem estrita;
- segurança por padrão;
- evolução incremental;
- baixo acoplamento;
- documentação versionada;
- migração controlada do sistema anterior.

Não serão adicionadas abstrações ou dependências sem necessidade concreta.

---
## 3. Stack atual

A fundação atualmente utiliza:

- Next.js 16;
- React 19;
- TypeScript;
- App Router;
- ESLint;
- npm;
- GitHub Actions.

Outras tecnologias serão incorporadas somente quando suas respectivas funcionalidades forem implementadas.

---

## 4. Arquitetura da aplicação

O projeto utilizará uma única aplicação Next.js organizada internamente por domínio.

Estrutura conceitual:

```text
src/
├── app/
├── components/
├── modules/
├── lib/
├── config/
└── types/
```

As pastas serão criadas somente quando houver código real para armazenar.

Assets estáticos públicos ficam em `public/`. Atualmente, `public/technologies` armazena os SVGs locais das tecnologias exibidas na interface.

---

## 5. `src/app`

Responsável por:

- rotas;
- layouts;
- páginas;
- metadata;
- Route Handlers;
- composição da interface.

A camada `app` deve permanecer fina.

Regras de negócio, acesso a dados e lógica reutilizável não devem ficar concentrados nas páginas.

---

## 6. `src/modules`

Responsável pelas funcionalidades organizadas por domínio.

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

Cada módulo deve possuir apenas as estruturas necessárias para seu domínio.

---

## 7. `src/components`

Responsável por componentes reutilizados entre diferentes partes da aplicação.

Estrutura atual:

- `components/home`: componentes específicos da página inicial;
- `components/site`: componentes compartilhados pela interface pública e pela estrutura global do site;
- `components/service-page`: seções das páginas de serviço, de projeto e da 404 (hero, lista numerada, escopo e chamada final), com o conteúdo passado por cada página;
- `components/seo`: dados estruturados (JSON-LD) renderizados no layout.

Componentes pertencentes exclusivamente a um módulo devem permanecer dentro do próprio módulo.

---

## 8. `src/lib`

Responsável por infraestrutura e integrações compartilhadas.

Estrutura atual:

- `lib/motion`: política compartilhada para decidir quando animações podem ser executadas;
- `lib/seo`: geração da metadata padrão das páginas públicas (título, descrição, canonical e Open Graph).
- `lib/seo/og-image.tsx`: modelo das imagens de compartilhamento. Cada rota pública tem um `opengraph-image.tsx` que informa etiqueta, título, frase e caminho; as imagens são geradas no build. As fontes usadas nelas ficam em `src/assets/fonts/og` (recortes de Inter e JetBrains Mono, licença OFL).

Animações seguem progressive enhancement: a interface permanece funcional e visualmente coerente sem movimento, e a animação é ativada somente quando o ambiente permite.

Exemplos futuros:

- banco de dados;
- segurança;
- validação;
- observabilidade;
- serviços externos.

`lib` não deve se tornar uma pasta genérica para qualquer função auxiliar.

---

## 9. `src/config`

Responsável pela configuração centralizada da aplicação.

Inclui, quando necessário:

- leitura e validação de variáveis de ambiente;
- constantes globais;
- configuração de serviços.

Estrutura atual:

- `config/site.ts`: nome, descrição, idioma, URL pública, contato, redes e fundador. A URL pode ser sobrescrita pela variável de ambiente `SITE_URL` no build (ver `.env.example`);
- `config/routes.ts`: rotas públicas e data da última mudança de conteúdo, usadas pelo sitemap e pelos testes;
- `config/services.ts`: serviços exibidos na home e em `/servicos`;
- `config/projects.ts`: projetos exibidos na home e em `/cases`.

### Estilos

Os estilos ficam em `src/styles`, um arquivo por área (base, cabeçalho, rodapé, componentes, home, about, serviços e páginas de serviço). `src/app/globals.css` apenas importa esses arquivos, e a ordem dos imports é a ordem da cascata.

### Testes

`tests/smoke.test.mjs` usa o executor de testes do próprio Node (`node:test`), sem dependências extras. Depois de `npm run build`, `npm test` sobe `next start` em uma porta livre e verifica cada rota pública (status, título, descrição, canonical, imagens de compartilhamento, h1 único, link para pular ao conteúdo e JSON-LD), além de sitemap, robots, 404 e cabeçalhos de segurança.

---

## 10. `src/types`

Reservada para tipos realmente compartilhados entre diferentes domínios.

Tipos específicos devem permanecer próximos ao código que os utiliza.

---
## 11. Conteúdo editorial

Conteúdo institucional não será colocado em banco de dados sem necessidade.

Serviços, cases e conteúdos poderão permanecer versionados junto ao código quando isso proporcionar manutenção mais simples e previsível.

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

Projetos conceituais devem ser identificados claramente como demonstrações e não devem sugerir contratação, cliente ou produção real quando isso não existir.

---
## 13. Backend

O backend necessário ao site fará parte da mesma aplicação Next.js.

Poderá utilizar:

- Server Components;
- Server Actions;
- Route Handlers;
- módulos server-side.

A existência de uma única aplicação não elimina a separação entre interface, regras de negócio e infraestrutura.

---

## 14. Banco de dados

A camada de persistência será adicionada quando o primeiro recurso realmente dependente de banco for implementado.

Planejamento atual:

- PostgreSQL;
- Supabase como infraestrutura;
- Drizzle ORM.

Essa stack ainda não faz parte da fundação instalada e deverá ser incorporada em etapa própria.

---

## 15. Autenticação

A forma de implementar a autenticação do painel administrativo ainda está em aberto e será decidida antes da etapa de autenticação.

Diretriz: não implementar sessão, armazenamento de senha e proteção contra força bruta do zero. Esses mecanismos concentram falhas graves quando feitos manualmente. A decisão deve avaliar primeiro soluções consolidadas, como o Supabase Auth (já previsto na stack de persistência) ou uma biblioteca de autenticação mantida pela comunidade, e ser registrada neste documento.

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

A aplicação anterior continuará sendo utilizada apenas como referência durante a reconstrução.

Ordem planejada:

1. fundação técnica;
2. arquitetura;
3. site institucional;
4. componentização;
5. cases;
6. demonstrações;
7. formulário de contato;
8. persistência;
9. autenticação;
10. painel administrativo;
11. validação;
12. substituição da aplicação anterior.

Nenhum repositório legado deverá ser arquivado antes que seu conteúdo necessário tenha sido migrado e validado.

---

## 17. Git e integração

O desenvolvimento seguirá este fluxo:

```text
branch
  ↓
alteração
  ↓
validação local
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

---

## 18. Decisões futuras

As seguintes decisões serão tomadas somente quando chegarmos às respectivas etapas:

- estrutura definitiva do design system;
- modelo de conteúdo;
- schema do banco;
- implementação da autenticação;
- estratégia de cache;
- observabilidade;
- política de testes;
- deploy e ambientes;
- migração das demonstrações existentes.

Evitar decisões antecipadas ajuda a manter a arquitetura proporcional às necessidades reais do projeto.

---

## 19. Evolução do documento

Este documento deve evoluir junto com a aplicação.

Mudanças relevantes de arquitetura devem ser refletidas aqui para manter alinhamento entre implementação, documentação e decisões técnicas.