# Painel do Custo da Folha – site do produto técnico-tecnológico

Site de entrega e documentação do produto técnico-tecnológico **Painel do Custo da Folha de Pagamento do Poder Executivo do Tocantins**, desenvolvido no Mestrado Profissional em Governança e Transformação Digital (PPGGTD) da Universidade Federal do Tocantins (UFT) para a Secretaria da Administração do Estado do Tocantins (SECAD/TO).

- **Site:** https://ptt.ogprata.com.br
- **Relatório técnico completo (PDF, 110 páginas):** [`public/painel-custo-folha_relatorio-tecnico.pdf`](public/painel-custo-folha_relatorio-tecnico.pdf)

**Autores:** Gabriel Prata, Marcelo Lisboa e Thiago Campos · **Orientador:** Prof. Dr. Gentil Veloso Barbosa · **Linha de pesquisa:** Modelagem Computacional para Transformação Digital.

O site resume o relatório técnico: o problema, os objetivos e o método, o fluxo do Ergon ao painel, o estudo e a conferência dos dados, as telas do painel, a previsão do custo, o assistente com inteligência artificial local, os relatórios, a qualidade e a segurança, os resultados e as referências. Todos os números vêm do relatório; nenhum dado pessoal de servidor aparece no site.

## Como rodar

Requer Node.js 22.23.4 ou mais novo (o projeto usa a versão de `.node-version`).

```sh
npm install
npm run dev       # servidor de desenvolvimento
npm run build     # gera o site estático em dist/
npm run preview   # serve o dist/ localmente
npx astro check   # confere os tipos
```

## Publicação

O site é estático (Astro 7) e é publicado no Cloudflare Pages a partir do ramo `main`: comando de build `npm run build`, pasta de saída `dist`. O arquivo `public/_headers` define os cabeçalhos de segurança e de cache.
