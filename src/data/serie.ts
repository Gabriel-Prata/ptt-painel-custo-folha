// Série mensal do custo da folha, de jan/2024 a set/2026, todas as folhas fechadas.
// Fonte: relatório técnico, Apêndice C (Tabela 18), a partir de painel.custo_mes_painel
// e painel.status_competencia. Em cada linha, empenhar + patronal + plansaude = custoTotal, ao centavo.

export type Conferencia = 'ok' | 'analise';

export interface MesSerie {
  /** Competência no formato mmm/aaaa, como no relatório. */
  mes: string;
  /** Vínculos pela folha principal de cada órgão. */
  servidores: number;
  empenhar: number;
  patronal: number;
  plansaude: number;
  custoTotal: number;
  /** Situação do mês na conferência com o Ergon. */
  conferencia: Conferencia;
}

export const serie: MesSerie[] = [
  { mes: 'jan/2024', servidores: 56687, empenhar: 360483561.87, patronal: 77016612.46, plansaude: 6100584.35, custoTotal: 443600758.68, conferencia: 'ok' },
  { mes: 'fev/2024', servidores: 57124, empenhar: 377180061.30, patronal: 79401531.84, plansaude: 6126627.66, custoTotal: 462708220.80, conferencia: 'ok' },
  { mes: 'mar/2024', servidores: 63757, empenhar: 397565649.05, patronal: 81136866.13, plansaude: 6107518.39, custoTotal: 484810033.57, conferencia: 'ok' },
  { mes: 'abr/2024', servidores: 67993, empenhar: 419131186.82, patronal: 85372796.86, plansaude: 6044794.65, custoTotal: 510548778.33, conferencia: 'ok' },
  { mes: 'mai/2024', servidores: 69399, empenhar: 437997001.36, patronal: 88767532.03, plansaude: 6103754.36, custoTotal: 532868287.75, conferencia: 'ok' },
  { mes: 'jun/2024', servidores: 69906, empenhar: 464312336.25, patronal: 90382689.07, plansaude: 6066173.52, custoTotal: 560761198.84, conferencia: 'ok' },
  { mes: 'jul/2024', servidores: 69831, empenhar: 432223869.01, patronal: 89170756.68, plansaude: 6025127.62, custoTotal: 527419753.31, conferencia: 'ok' },
  { mes: 'ago/2024', servidores: 69990, empenhar: 435787903.37, patronal: 89089106.49, plansaude: 6040235.92, custoTotal: 530917245.78, conferencia: 'ok' },
  { mes: 'set/2024', servidores: 70460, empenhar: 442516905.88, patronal: 89903816.27, plansaude: 6040817.84, custoTotal: 538461539.99, conferencia: 'ok' },
  { mes: 'out/2024', servidores: 70233, empenhar: 439283411.01, patronal: 101712076.15, plansaude: 6054740.20, custoTotal: 547050227.36, conferencia: 'ok' },
  { mes: 'nov/2024', servidores: 70153, empenhar: 439555814.21, patronal: 101386035.66, plansaude: 6064655.01, custoTotal: 547006504.88, conferencia: 'ok' },
  { mes: 'dez/2024', servidores: 70053, empenhar: 542482342.84, patronal: 185593423.19, plansaude: 5836639.08, custoTotal: 733912405.11, conferencia: 'ok' },
  { mes: 'jan/2025', servidores: 65247, empenhar: 412334690.94, patronal: 95905115.64, plansaude: 6086530.35, custoTotal: 514326336.93, conferencia: 'analise' },
  { mes: 'fev/2025', servidores: 61144, empenhar: 431630550.39, patronal: 97467857.67, plansaude: 6150115.67, custoTotal: 535248523.73, conferencia: 'ok' },
  { mes: 'mar/2025', servidores: 66360, empenhar: 438381727.00, patronal: 99530171.76, plansaude: 7252042.86, custoTotal: 545163941.62, conferencia: 'ok' },
  { mes: 'abr/2025', servidores: 69365, empenhar: 445786072.26, patronal: 100319135.59, plansaude: 7375792.93, custoTotal: 553481000.78, conferencia: 'ok' },
  { mes: 'mai/2025', servidores: 68678, empenhar: 470999196.29, patronal: 105788550.24, plansaude: 7416943.16, custoTotal: 584204689.69, conferencia: 'ok' },
  { mes: 'jun/2025', servidores: 68603, empenhar: 486210955.05, patronal: 104628410.73, plansaude: 7452013.15, custoTotal: 598291378.93, conferencia: 'ok' },
  { mes: 'jul/2025', servidores: 68237, empenhar: 466075165.34, patronal: 105631415.10, plansaude: 7354709.31, custoTotal: 579061289.75, conferencia: 'analise' },
  { mes: 'ago/2025', servidores: 67743, empenhar: 456957679.31, patronal: 103959104.42, plansaude: 7354709.31, custoTotal: 568271493.04, conferencia: 'analise' },
  { mes: 'set/2025', servidores: 69009, empenhar: 475991806.53, patronal: 106830221.53, plansaude: 7400748.32, custoTotal: 590222776.38, conferencia: 'analise' },
  { mes: 'out/2025', servidores: 62000, empenhar: 464532163.67, patronal: 104765842.27, plansaude: 7426509.09, custoTotal: 576724515.03, conferencia: 'analise' },
  { mes: 'nov/2025', servidores: 63325, empenhar: 475755138.89, patronal: 105179654.19, plansaude: 7429298.51, custoTotal: 588364091.59, conferencia: 'analise' },
  { mes: 'dez/2025', servidores: 67425, empenhar: 598285870.61, patronal: 199593267.84, plansaude: 7442310.18, custoTotal: 805321448.63, conferencia: 'analise' },
  { mes: 'jan/2026', servidores: 64201, empenhar: 464220029.60, patronal: 106583284.62, plansaude: 7441520.45, custoTotal: 578244834.67, conferencia: 'analise' },
  { mes: 'fev/2026', servidores: 62757, empenhar: 469796330.70, patronal: 109292411.56, plansaude: 7339055.04, custoTotal: 586427797.30, conferencia: 'ok' },
  { mes: 'mar/2026', servidores: 67397, empenhar: 488419923.19, patronal: 111211118.41, plansaude: 8076294.30, custoTotal: 607707335.90, conferencia: 'ok' },
  { mes: 'abr/2026', servidores: 73597, empenhar: 519956901.19, patronal: 115538157.37, plansaude: 8000689.60, custoTotal: 643495748.16, conferencia: 'ok' },
  { mes: 'mai/2026', servidores: 65269, empenhar: 537991971.66, patronal: 120048029.26, plansaude: 8062987.10, custoTotal: 666102988.02, conferencia: 'ok' },
  { mes: 'jun/2026', servidores: 74653, empenhar: 585082240.00, patronal: 121773741.19, plansaude: 8009617.17, custoTotal: 714865598.36, conferencia: 'ok' },
  { mes: 'jul/2026', servidores: 72974, empenhar: 547668816.29, patronal: 122390327.72, plansaude: 7965276.22, custoTotal: 678024420.23, conferencia: 'ok' },
  { mes: 'ago/2026', servidores: 72844, empenhar: 544860253.64, patronal: 122409236.35, plansaude: 7991274.30, custoTotal: 675260764.29, conferencia: 'ok' },
  { mes: 'set/2026', servidores: 72888, empenhar: 544508423.69, patronal: 122323997.40, plansaude: 8049013.75, custoTotal: 674881434.84, conferencia: 'ok' },
];

export interface MesPrevisto {
  mes: string;
  /** Valores em reais; o relatório publica a previsão arredondada em R$ 0,1 mi. */
  valor: number;
  faixa80: [number, number];
  faixa95: [number, number];
  nota?: string;
}

// Previsão do campeão (ARIMA) com os dados até set/2026. Fonte: relatório técnico, Tabela 13.
export const previsao: MesPrevisto[] = [
  { mes: 'out/2026', valor: 682.6e6, faixa80: [663.6e6, 701.7e6], faixa95: [653.5e6, 711.8e6] },
  { mes: 'nov/2026', valor: 692.3e6, faixa80: [662.5e6, 722.2e6], faixa95: [646.6e6, 738.0e6] },
  { mes: 'dez/2026', valor: 960.6e6, faixa80: [909.5e6, 1011.6e6], faixa95: [889.3e6, 1031.8e6], nota: 'com o 13º' },
];
