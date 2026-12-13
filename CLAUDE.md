# CLAUDE.md

Site de entrega do produto técnico-tecnológico (PTT) "Painel do Custo da Folha de Pagamento do Poder Executivo do Tocantins" (PPGGTD/UFT). É a documentação oficial do projeto e é usado na apresentação. Página única, em português, com link para o PDF completo.

## Stack e comandos

- Astro 7, site estático, sem framework de UI e sem CSS utilitário. Fonte Public Sans (`@fontsource-variable/public-sans`).
- Gerenciador de pacotes: **npm** (há `package-lock.json`; não usar pnpm nem yarn).
- Node: `.node-version` (24.14.0). O Astro 7 exige Node ≥ 22.23.4.
- `npm run dev`, `npm run build`, `npm run preview` (no Astro 7 o preview roda em segundo plano: `npx astro preview stop` para parar), `npx astro check`.
- `node ferramentas/gerar-imagens.mjs` refaz `public/favicon*.{svg,png}`, `public/apple-touch-icon.png` e `public/og.png`.

## Estrutura

- `src/pages/index.astro` monta as seções; `src/pages/404.astro` existe para o Cloudflare Pages não servir a home em caminho inexistente.
- `src/components/secoes/Secao*.astro`: uma seção por arquivo, na ordem do menu.
- `src/components/`: `Secao` (moldura de seção), `Figura` (captura com ampliação), `Menu`, `Lightbox`, `Icone`, `Selo`, `Numero`, `Fluxo` (diagrama do Ergon ao painel) e os gráficos `GraficoSerie`, `BarrasMape`, `BarraComposicao`, `GradeConferencia`.
- `src/data/site.ts`: títulos, ficha do produto, link do painel (`linkPainel`, com a chave de acesso), dados do PDF e o menu. Uma seção só aparece no menu se o `id` dela estiver em `menu`.
- `src/data/serie.ts`: série mensal do Apêndice C do relatório e a previsão da Tabela 13.
- `src/data/referencias.ts`: referências ABNT; o trecho entre `**` é o destaque.
- `src/scripts/grafico-serie.ts`: o gráfico de linha, desenhado no navegador.
- `src/assets/figuras/`: capturas extraídas do PDF; `public/`: PDF, `_headers`, `robots.txt`, ícones e `og.png`.

## Regras de conteúdo

- A fonte de todo número e afirmação é o relatório técnico em `public/`. Não inventar nem arredondar números diferente do relatório.
- Na série mensal, empenhar + patronal + Plansaúde de inativos = custo total, ao centavo, em todos os meses.
- Nenhum dado pessoal de servidor (nome, CPF, matrícula) no site.

## Armadilhas conhecidas

- O Astro apaga o espaço com quebra de linha entre texto e tag inline (`<strong>`, `<code>`, `<a>`) ou expressão. No fim de uma linha que continua com uma dessas, use `{" "}`.
- Estilo com escopo não alcança o `<svg>` renderizado pelo componente `Icone`: use `:global(svg)`.
- Valores em reais usam espaço não separável entre "R$" e o número e entre o número e "mi".
- Cores dos gráficos validadas com o validador do skill dataviz (azul `#2563a8`, dourado `#c8961e`, verde-água `#0e9f8a`, fundo branco). Texto nunca na cor da série; situação sempre com ícone e texto, nunca só cor; todo gráfico tem tabela equivalente.
- Elementos com `max-width` próprio ficam dentro de `.secao-interna`, que centraliza a coluna; não centralizar os filhos da seção.

## Publicação

Cloudflare Pages ligado ao repositório do GitHub, ramo `main`, build `npm run build`, saída `dist`. Domínio `ptt.ogprata.com.br` (zona DNS na Cloudflare). `public/_headers` define segurança (CSP, nosniff, frame) e cache imutável de `/_astro/*`; o PDF fica sem CSP para abrir no visualizador do navegador.
