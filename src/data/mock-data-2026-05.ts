// ─── Interfaces ────────────────────────────────────────────────────────────

export interface KpiData {
  headcount: number;
  headcountDelta: number;       // vs mês anterior
  turnover: number;             // %
  turnoverDelta: number;        // pp vs mês anterior (negativo = melhora)
  openPositions: number;
  openPositionsDelta: number;
  payrollCost: number;          // R$
  payrollCostDelta: number;     // %
  internalNps: number;
  internalNpsDelta: number;
}

export interface DepartmentHiring {
  department: string;
  contratacoes: number;
  desligamentos: number;
}

export interface SenioritySlice {
  name: string;
  value: number;
  color: string;
}

export interface HeadcountPoint {
  month: string;
  headcount: number;
}

export interface Insight {
  id: string;
  type: 'success' | 'warning' | 'info';
  text: string;
}

export interface MayMockData {
  kpis: KpiData;
  hiringByDepartment: DepartmentHiring[];
  seniorityDistribution: SenioritySlice[];
  headcountEvolution: HeadcountPoint[];
  insights: Insight[];
}

// ─── Mock Data ──────────────────────────────────────────────────────────────

export const mayMockData: MayMockData = {
  kpis: {
    headcount: 342,
    headcountDelta: 7,
    turnover: 3.2,
    turnoverDelta: -1.5,
    openPositions: 18,
    openPositionsDelta: -3,
    payrollCost: 2_430_000,
    payrollCostDelta: 2.1,
    internalNps: 72,
    internalNpsDelta: 4,
  },

  hiringByDepartment: [
    { department: 'TI',         contratacoes: 8, desligamentos: 2 },
    { department: 'Comercial',  contratacoes: 5, desligamentos: 4 },
    { department: 'Operações',  contratacoes: 6, desligamentos: 3 },
    { department: 'Financeiro', contratacoes: 2, desligamentos: 1 },
    { department: 'Marketing',  contratacoes: 3, desligamentos: 2 },
    { department: 'RH',         contratacoes: 1, desligamentos: 0 },
    { department: 'Jurídico',   contratacoes: 1, desligamentos: 1 },
  ],

  seniorityDistribution: [
    { name: 'Pleno',       value: 142, color: '#3b82f6' },
    { name: 'Júnior',      value: 89,  color: '#60a5fa' },
    { name: 'Sênior',      value: 87,  color: '#1d4ed8' },
    { name: 'Especialista',value: 24,  color: '#93c5fd' },
  ],

  headcountEvolution: [
    { month: 'Jan', headcount: 318 },
    { month: 'Fev', headcount: 322 },
    { month: 'Mar', headcount: 328 },
    { month: 'Abr', headcount: 335 },
    { month: 'Mai', headcount: 342 },
  ],

  insights: [
    {
      id: '1',
      type: 'success',
      text: 'Parabéns! O turnover reduziu 1,5 p.p. em relação a Abril, atingindo o menor índice do ano.',
    },
    {
      id: '2',
      type: 'success',
      text: 'O headcount cresceu 7 colaboradores — maior incremento mensal de 2026 até agora.',
    },
    {
      id: '3',
      type: 'info',
      text: 'TI lidera as contratações em Maio com 8 novas admissões, impulsionado pelo projeto de transformação digital.',
    },
    {
      id: '4',
      type: 'warning',
      text: '18 vagas abertas aguardam preenchimento. Comercial e Operações concentram 61% das posições em aberto.',
    },
  ],
};
