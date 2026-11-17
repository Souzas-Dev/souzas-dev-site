# Design system V1 — Souzas Dev

## Direção

Identidade original inspirada em experiências digitais editoriais: fundo escuro,
tipografia de impacto, composição em grid, cards de projetos e microinterações discretas.
Não reproduzir marca, textos, imagens ou elementos proprietários de sites de referência.

## Tokens

| Token | Valor |
| --- | --- |
| Background | #0B0D14 |
| Background soft | #111522 |
| Surface | #161925 |
| Accent | #A78BFA |
| Accent light | #B9A5FF |
| Text | #F5F5F7 |
| Muted | #A3A7BA |
| Container | 1200px |
| Header | 76px (68px mobile) |
| Card radius | 12–16px |

As fontes utilizam fallback local: display geométrica e interface system-ui.
Uma fonte web específica só será incorporada após avaliação de desempenho e licenciamento.

## Estrutura da Home

1. Hero — posicionamento e CTAs
2. Sobre — trajetória e áreas de interesse
3. Serviços — sites, landing pages e melhorias
4. Projetos — projeto próprio e estudo conceitual identificados
5. Tecnologias — uso real no site e áreas em estudo
6. Processo — quatro etapas de trabalho
7. Contato — e-mail e perfil GitHub

## Responsividade

- Acima de 900px: hero em duas colunas; serviços em três; projetos em duas.
- Entre 621 e 900px: hero empilhado; serviços em duas, último card expandido.
- Até 620px: todas as grades empilhadas; CTAs com largura integral.
- Navegação mobile mantém controles com aria-expanded e fecha por Escape/clique.
- Alvos de âncora compensam a altura do header fixo.

## Movimento e acessibilidade

- Transições CSS apenas em hover/foco (sem biblioteca extra).
- Respeito a prefers-reduced-motion.
- Contraste de textos, rótulos de seções e foco visível.
- Links de projeto levam a páginas reais de case; sem links mortos.
- Conteúdo conceitual explicitamente rotulado, sem depoimentos ou métricas inventados.

## Stack

Mantida a base existente: Next.js, React, TypeScript e CSS nativo.
A introdução de Tailwind/Motion fica como decisão posterior, se houver ganho concreto.
