// Formatação no padrão brasileiro. Usada no build (componentes) e no navegador (gráfico).

const reais = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const inteiro = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 0 });

/** R$ 674.881.434,84 */
export function brl(valor: number): string {
  // Intl já põe um espaço não separável entre "R$" e o número.
  return reais.format(valor);
}

/** R$ 674,9 mi */
export function milhoes(valor: number, casas = 1): string {
  const n = new Intl.NumberFormat('pt-BR', {
    minimumFractionDigits: casas,
    maximumFractionDigits: casas,
  }).format(valor / 1e6);
  return `R$ ${n} mi`;
}

/** 72.888 */
export function numero(valor: number): string {
  return inteiro.format(valor);
}

/** 2,4% */
export function pct(valor: number, casas = 1): string {
  return (
    new Intl.NumberFormat('pt-BR', { minimumFractionDigits: casas, maximumFractionDigits: casas }).format(valor) + '%'
  );
}

const meses: Record<string, string> = {
  jan: 'janeiro',
  fev: 'fevereiro',
  mar: 'março',
  abr: 'abril',
  mai: 'maio',
  jun: 'junho',
  jul: 'julho',
  ago: 'agosto',
  set: 'setembro',
  out: 'outubro',
  nov: 'novembro',
  dez: 'dezembro',
};

/** "set/2026" -> "setembro de 2026" */
export function mesPorExtenso(mes: string): string {
  const [m, a] = mes.split('/');
  return `${meses[m] ?? m} de ${a}`;
}
