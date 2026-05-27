import { CheckCircle2, AlertTriangle, Info } from 'lucide-react';
import type { Insight } from '../../../../data/mock-data-2026-05';

const config = {
  success: {
    icon: <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />,
    bg: 'bg-emerald-50',
    border: 'border-emerald-200',
    text: 'text-emerald-800',
  },
  warning: {
    icon: <AlertTriangle className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />,
    bg: 'bg-amber-50',
    border: 'border-amber-200',
    text: 'text-amber-800',
  },
  info: {
    icon: <Info className="w-4 h-4 text-blue-500 flex-shrink-0 mt-0.5" />,
    bg: 'bg-blue-50',
    border: 'border-blue-200',
    text: 'text-blue-800',
  },
};

interface Props {
  insights: Insight[];
}

export default function InsightsSection({ insights }: Props) {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
      <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">
        Insights Rápidos
      </h2>
      <div className="grid sm:grid-cols-2 gap-3">
        {insights.map((insight) => {
          const c = config[insight.type];
          return (
            <div
              key={insight.id}
              className={`flex items-start gap-3 rounded-xl p-4 border ${c.bg} ${c.border}`}
            >
              {c.icon}
              <p className={`text-sm leading-relaxed font-medium ${c.text}`}>{insight.text}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
