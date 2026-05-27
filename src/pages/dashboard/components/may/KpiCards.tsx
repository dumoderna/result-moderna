import { Users, TrendingDown, Briefcase, DollarSign, Star } from 'lucide-react';
import type { KpiData } from '../../../../data/mock-data-2026-05';

interface Props {
  kpis: KpiData;
}

function formatCurrency(value: number) {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    notation: 'compact',
    maximumFractionDigits: 1,
  }).format(value);
}

function DeltaBadge({ value, inverse = false, suffix = '' }: { value: number; inverse?: boolean; suffix?: string }) {
  const isPositive = inverse ? value <= 0 : value >= 0;
  const color = isPositive ? 'text-emerald-600 bg-emerald-50' : 'text-red-500 bg-red-50';
  const sign = value > 0 ? '+' : '';
  return (
    <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${color}`}>
      {sign}{value}{suffix}
    </span>
  );
}

export default function KpiCards({ kpis }: Props) {
  const cards = [
    {
      label: 'Headcount',
      value: kpis.headcount.toLocaleString('pt-BR'),
      delta: <DeltaBadge value={kpis.headcountDelta} suffix=" vs abr" />,
      icon: <Users className="w-5 h-5 text-blue-600" />,
      iconBg: 'bg-blue-50',
      border: 'border-blue-100',
    },
    {
      label: 'Turnover',
      value: `${kpis.turnover}%`,
      delta: <DeltaBadge value={kpis.turnoverDelta} inverse suffix=" p.p." />,
      icon: <TrendingDown className="w-5 h-5 text-emerald-600" />,
      iconBg: 'bg-emerald-50',
      border: 'border-emerald-100',
    },
    {
      label: 'Vagas Abertas',
      value: kpis.openPositions.toString(),
      delta: <DeltaBadge value={kpis.openPositionsDelta} inverse suffix=" vs abr" />,
      icon: <Briefcase className="w-5 h-5 text-violet-600" />,
      iconBg: 'bg-violet-50',
      border: 'border-violet-100',
    },
    {
      label: 'Custo de Folha',
      value: formatCurrency(kpis.payrollCost),
      delta: <DeltaBadge value={kpis.payrollCostDelta} inverse suffix="%" />,
      icon: <DollarSign className="w-5 h-5 text-amber-600" />,
      iconBg: 'bg-amber-50',
      border: 'border-amber-100',
    },
    {
      label: 'NPS Interno',
      value: kpis.internalNps.toString(),
      delta: <DeltaBadge value={kpis.internalNpsDelta} suffix=" vs abr" />,
      icon: <Star className="w-5 h-5 text-rose-500" />,
      iconBg: 'bg-rose-50',
      border: 'border-rose-100',
    },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
      {cards.map((c) => (
        <div
          key={c.label}
          className={`bg-white rounded-2xl p-5 border ${c.border} shadow-sm flex flex-col gap-3`}
        >
          <div className="flex items-center justify-between">
            <span className="text-gray-500 text-xs font-medium">{c.label}</span>
            <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${c.iconBg}`}>
              {c.icon}
            </div>
          </div>
          <p className="text-2xl font-bold text-gray-900 leading-none">{c.value}</p>
          <div>{c.delta}</div>
        </div>
      ))}
    </div>
  );
}
