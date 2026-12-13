// Gera o ícone do site e a imagem de compartilhamento (Open Graph) em public/.
// Uso: node ferramentas/gerar-imagens.mjs
import sharp from 'sharp';
import { writeFile } from 'node:fs/promises';

const publico = new URL('../public/', import.meta.url);
const captura = new URL('../src/assets/figuras/painel-custo-do-mes.png', import.meta.url);

const icone = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="14" fill="#12385e"/>
  <rect x="3.5" y="3.5" width="57" height="57" rx="11" fill="none" stroke="#c8961e" stroke-width="3"/>
  <path d="M19 46V36M29 46V26M39 46V31M49 46V19" stroke="#ffffff" stroke-width="6" stroke-linecap="round"/>
</svg>
`;

await writeFile(new URL('favicon.svg', publico), icone);
await sharp(Buffer.from(icone)).resize(32, 32).png().toFile(new URL('favicon-32.png', publico).pathname);
await sharp(Buffer.from(icone)).resize(180, 180).png().toFile(new URL('apple-touch-icon.png', publico).pathname);

// Imagem de compartilhamento: 1200 x 630
const largura = 1200;
const altura = 630;
const fundo = `<svg xmlns="http://www.w3.org/2000/svg" width="${largura}" height="${altura}">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#12385e"/>
      <stop offset="1" stop-color="#0c2843"/>
    </linearGradient>
  </defs>
  <rect width="100%" height="100%" fill="url(#g)"/>
  <rect x="0" y="0" width="${largura}" height="10" fill="#c8961e"/>
  <g font-family="Helvetica Neue, Helvetica, Arial, sans-serif">
    <text x="64" y="112" fill="#e2b54a" font-size="22" font-weight="700" letter-spacing="3">PRODUTO TÉCNICO-TECNOLÓGICO · PPGGTD · UFT</text>
    <text x="64" y="196" fill="#ffffff" font-size="58" font-weight="700">Painel do Custo</text>
    <text x="64" y="262" fill="#ffffff" font-size="58" font-weight="700">da Folha</text>
    <text x="64" y="320" fill="#c9d6e4" font-size="28">Poder Executivo do Tocantins · SECAD/TO</text>
    <text x="64" y="420" fill="#ffffff" font-size="25">Do Ergon ao painel, conferido ao centavo,</text>
    <text x="64" y="456" fill="#ffffff" font-size="25">com previsão do custo e assistente com IA local.</text>
    <text x="64" y="566" fill="#c9d6e4" font-size="21">Gabriel Prata · Marcelo Lisboa · Thiago Campos</text>
  </g>
</svg>`;

const larguraCaptura = 620;
const tela = await sharp(captura.pathname).resize({ width: larguraCaptura }).png().toBuffer();
const metaTela = await sharp(tela).metadata();
const raio = 14;
const mascara = Buffer.from(
  `<svg width="${larguraCaptura}" height="${metaTela.height}"><rect width="${larguraCaptura}" height="${metaTela.height}" rx="${raio}" ry="${raio}"/></svg>`,
);
const telaArredondada = await sharp(tela).composite([{ input: mascara, blend: 'dest-in' }]).png().toBuffer();

await sharp(Buffer.from(fundo))
  .composite([{ input: telaArredondada, left: 690, top: Math.round((altura - metaTela.height) / 2) + 20 }])
  .png()
  .toFile(new URL('og.png', publico).pathname);

console.log('ícones e og.png gerados');
