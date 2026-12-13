// Gráfico de linha do custo total por mês, com a previsão e a faixa de 80%.
// Desenhado no navegador na largura real do contêiner, para o texto sair sempre nítido.
// A mesma informação está na tabela abaixo do gráfico (sem depender do mouse).

import { brl, milhoes, mesPorExtenso } from '../lib/formato';

interface PontoReal {
  mes: string;
  valor: number;
  conferencia: 'ok' | 'analise';
}

interface PontoPrevisto {
  mes: string;
  valor: number;
  faixa80: [number, number];
  nota?: string;
}

interface Dados {
  real: PontoReal[];
  previsao: PontoPrevisto[];
}

type Ponto = (PontoReal & { previsto?: false }) | (PontoPrevisto & { previsto: true });

const SVG = 'http://www.w3.org/2000/svg';
const Y_MIN = 400e6;
const Y_MAX = 1050e6;

function el<K extends keyof SVGElementTagNameMap>(
  nome: K,
  atributos: Record<string, string | number> = {},
  pai?: Element,
): SVGElementTagNameMap[K] {
  const no = document.createElementNS(SVG, nome);
  for (const [chave, valor] of Object.entries(atributos)) no.setAttribute(chave, String(valor));
  pai?.appendChild(no);
  return no;
}

function texto(pai: Element, conteudo: string, atributos: Record<string, string | number>): SVGTextElement {
  const t = el('text', atributos, pai);
  t.textContent = conteudo;
  return t;
}

export function montarGraficoSerie(raiz: HTMLElement): void {
  const bruto = raiz.dataset.dados;
  const plot = raiz.querySelector<HTMLElement>('[data-plot]');
  const dica = raiz.querySelector<HTMLElement>('[data-dica]');
  const anuncio = raiz.querySelector<HTMLElement>('[data-anuncio]');
  if (!bruto || !plot || !dica || !anuncio) return;

  const dados = JSON.parse(bruto) as Dados;
  const pontos: Ponto[] = [
    ...dados.real.map((p) => ({ ...p, previsto: false as const })),
    ...dados.previsao.map((p) => ({ ...p, previsto: true as const })),
  ];
  const ultimoReal = dados.real.length - 1;

  let indice = -1;
  let posX: (i: number) => number = () => 0;
  let posY: (v: number) => number = () => 0;
  let svg: SVGSVGElement | null = null;
  let cursor: SVGLineElement | null = null;
  let marcaAtiva: SVGCircleElement | null = null;
  let larguraAtual = 0;
  let alturaAtual = 0;

  function desenhar(): void {
    const largura = Math.max(300, Math.round(plot!.clientWidth));
    const estreito = largura < 600;
    const altura = estreito ? 300 : 380;
    larguraAtual = largura;
    alturaAtual = altura;
    const m = { topo: 34, direita: estreito ? 12 : 20, base: 30, esquerda: estreito ? 74 : 86 };
    const n = pontos.length;
    const larguraUtil = largura - m.esquerda - m.direita;
    const alturaUtil = altura - m.topo - m.base;
    posX = (i) => m.esquerda + (i / (n - 1)) * larguraUtil;
    posY = (v) => m.topo + (1 - (v - Y_MIN) / (Y_MAX - Y_MIN)) * alturaUtil;

    const novo = el('svg', {
      width: largura,
      height: altura,
      viewBox: `0 0 ${largura} ${altura}`,
      class: 'gs-svg',
      'aria-hidden': 'true',
      focusable: 'false',
    });

    // Grade e rótulos do eixo vertical
    const passo = estreito ? 200e6 : 100e6;
    const grade = el('g', { class: 'gs-grade' }, novo);
    for (let v = Y_MIN; v <= 1000e6 + 1; v += passo) {
      const y = Math.round(posY(v)) + 0.5;
      el('line', { x1: m.esquerda, x2: largura - m.direita, y1: y, y2: y }, grade);
      texto(grade, `R$ ${new Intl.NumberFormat('pt-BR').format(Math.round(v / 1e6))} mi`, {
        x: m.esquerda - 8,
        y: y + 4,
        'text-anchor': 'end',
        class: 'gs-eixo-texto',
      });
    }

    // Eixo horizontal: anos (e julho, nas telas largas)
    const eixoX = el('g', { class: 'gs-eixo' }, novo);
    const yBase = Math.round(altura - m.base) + 0.5;
    el('line', { x1: m.esquerda, x2: largura - m.direita, y1: yBase, y2: yBase, class: 'gs-base' }, eixoX);
    pontos.forEach((p, i) => {
      const [mes, ano] = p.mes.split('/');
      const marca = mes === 'jan' || (!estreito && mes === 'jul');
      if (!marca) return;
      const x = posX(i);
      el('line', { x1: x, x2: x, y1: yBase, y2: yBase + 5, class: 'gs-tique' }, eixoX);
      const rotulo = estreito ? ano : mes === 'jan' ? `jan ${ano}` : 'jul';
      texto(eixoX, rotulo, { x, y: yBase + 19, 'text-anchor': 'middle', class: 'gs-eixo-texto' });
    });

    // Faixa de 80% da previsão, presa ao último mês real
    const ancora = pontos[ultimoReal];
    const prev = pontos.slice(ultimoReal + 1) as (PontoPrevisto & { previsto: true })[];
    const cima = [`${posX(ultimoReal)},${posY(ancora.valor)}`]
      .concat(prev.map((p, k) => `${posX(ultimoReal + 1 + k)},${posY(p.faixa80[1])}`))
      .join(' ');
    const baixo = prev
      .map((p, k) => `${posX(ultimoReal + 1 + k)},${posY(p.faixa80[0])}`)
      .reverse()
      .join(' ');
    el('polygon', { points: `${cima} ${baixo}`, class: 'gs-faixa' }, novo);

    // Linha real e linha prevista
    const dReal = pontos
      .slice(0, ultimoReal + 1)
      .map((p, i) => `${i === 0 ? 'M' : 'L'}${posX(i).toFixed(1)},${posY(p.valor).toFixed(1)}`)
      .join('');
    el('path', { d: dReal, class: 'gs-linha' }, novo);
    const dPrev = pontos
      .slice(ultimoReal)
      .map((p, k) => `${k === 0 ? 'M' : 'L'}${posX(ultimoReal + k).toFixed(1)},${posY(p.valor).toFixed(1)}`)
      .join('');
    el('path', { d: dPrev, class: 'gs-linha gs-linha-prevista' }, novo);

    // Marcas e rótulos seletivos: os dois dezembros com o 13º e a previsão de dezembro de 2026
    const destaques = [
      { mes: 'dez/2024', linha1: 'dez/2024 · 13º' },
      { mes: 'dez/2025', linha1: 'dez/2025 · 13º' },
      { mes: 'dez/2026', linha1: estreito ? 'dez/2026 · previsão' : 'dez/2026 · previsão com o 13º' },
    ];
    const rotulos = el('g', { class: 'gs-rotulos' }, novo);
    for (const d of destaques) {
      const i = pontos.findIndex((p) => p.mes === d.mes);
      if (i < 0) continue;
      const p = pontos[i];
      const x = posX(i);
      const y = posY(p.valor);
      el('circle', { cx: x, cy: y, r: 4.5, class: p.previsto ? 'gs-marca gs-marca-prevista' : 'gs-marca' }, novo);
      const ultimo = i === pontos.length - 1;
      const ancoraTexto = ultimo ? 'end' : 'middle';
      const xt = ultimo ? x - 10 : x;
      texto(rotulos, d.linha1, { x: xt, y: y - 24, 'text-anchor': ancoraTexto, class: 'gs-rotulo-sec' });
      texto(rotulos, milhoes(p.valor), { x: xt, y: y - 10, 'text-anchor': ancoraTexto, class: 'gs-rotulo' });
    }

    // Cursor (linha vertical) e marca do mês ativo
    cursor = el('line', { y1: m.topo - 6, y2: yBase, class: 'gs-cursor', visibility: 'hidden' }, novo);
    marcaAtiva = el('circle', { r: 5.5, class: 'gs-marca-ativa', visibility: 'hidden' }, novo);

    if (svg) plot!.replaceChild(novo, svg);
    else plot!.prepend(novo);
    svg = novo;
    if (indice >= 0) mostrar(indice, false);
  }

  function linhasDaDica(p: Ponto): { mes: string; valor: string; detalhe: string } {
    if (p.previsto) {
      const nota = p.nota ? `, ${p.nota}` : '';
      return {
        mes: `${mesPorExtenso(p.mes)} · previsão${nota}`,
        valor: milhoes(p.valor),
        detalhe: `Faixa de 80%: ${milhoes(p.faixa80[0])} a ${milhoes(p.faixa80[1])}`,
      };
    }
    return {
      mes: mesPorExtenso(p.mes),
      valor: brl(p.valor),
      detalhe: p.conferencia === 'ok' ? 'Conferido com o Ergon' : 'Em análise na conferência com o Ergon',
    };
  }

  function mostrar(i: number, anunciar = true): void {
    if (!svg || !cursor || !marcaAtiva) return;
    indice = i;
    const p = pontos[i];
    const x = posX(i);
    const y = posY(p.valor);
    cursor.setAttribute('x1', String(x));
    cursor.setAttribute('x2', String(x));
    cursor.setAttribute('visibility', 'visible');
    marcaAtiva.setAttribute('cx', String(x));
    marcaAtiva.setAttribute('cy', String(y));
    marcaAtiva.setAttribute('visibility', 'visible');
    marcaAtiva.classList.toggle('gs-marca-ativa-prevista', p.previsto === true);

    const linhas = linhasDaDica(p);
    const [eMes, eValor, eDetalhe] = Array.from(dica!.children) as HTMLElement[];
    eMes.textContent = linhas.mes;
    eValor.textContent = linhas.valor;
    eDetalhe.textContent = linhas.detalhe;
    eDetalhe.dataset.situacao = p.previsto ? 'previsto' : p.conferencia;
    dica!.hidden = false;

    // Posiciona a dica ao lado do cursor, sem sair do gráfico.
    const larguraDica = dica!.offsetWidth;
    let esquerda = x + 14;
    if (esquerda + larguraDica > larguraAtual - 4) esquerda = x - 14 - larguraDica;
    esquerda = Math.max(4, esquerda);
    const topo = Math.min(Math.max(8, y - 70), alturaAtual - dica!.offsetHeight - 36);
    dica!.style.transform = `translate(${Math.round(esquerda)}px, ${Math.round(topo)}px)`;

    if (anunciar) anuncio!.textContent = `${linhas.mes}: ${linhas.valor}. ${linhas.detalhe}.`;
  }

  function esconder(): void {
    indice = -1;
    cursor?.setAttribute('visibility', 'hidden');
    marcaAtiva?.setAttribute('visibility', 'hidden');
    dica!.hidden = true;
  }

  function indicePeloPonteiro(evento: PointerEvent): number {
    const caixa = plot!.getBoundingClientRect();
    const x = evento.clientX - caixa.left;
    let melhor = 0;
    let menor = Infinity;
    for (let i = 0; i < pontos.length; i++) {
      const dist = Math.abs(posX(i) - x);
      if (dist < menor) {
        menor = dist;
        melhor = i;
      }
    }
    return melhor;
  }

  plot.addEventListener('pointermove', (e) => mostrar(indicePeloPonteiro(e), false));
  plot.addEventListener('pointerdown', (e) => mostrar(indicePeloPonteiro(e), false));
  plot.addEventListener('pointerleave', (e) => {
    if (e.pointerType === 'mouse' && document.activeElement !== plot) esconder();
  });
  plot.addEventListener('focus', () => mostrar(indice >= 0 ? indice : ultimoReal));
  plot.addEventListener('blur', esconder);
  plot.addEventListener('keydown', (e) => {
    const atual = indice >= 0 ? indice : ultimoReal;
    let proximo = atual;
    if (e.key === 'ArrowLeft') proximo = Math.max(0, atual - 1);
    else if (e.key === 'ArrowRight') proximo = Math.min(pontos.length - 1, atual + 1);
    else if (e.key === 'Home') proximo = 0;
    else if (e.key === 'End') proximo = pontos.length - 1;
    else if (e.key === 'Escape') {
      esconder();
      return;
    } else return;
    e.preventDefault();
    mostrar(proximo);
  });

  desenhar();
  let quadro = 0;
  new ResizeObserver(() => {
    if (Math.round(plot.clientWidth) === larguraAtual) return;
    cancelAnimationFrame(quadro);
    quadro = requestAnimationFrame(desenhar);
  }).observe(plot);
}
