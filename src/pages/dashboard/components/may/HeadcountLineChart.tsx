import {
  XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, ReferenceLine, Area, AreaChart,
} from 'recharts';
import type { HeadcountPoint } from '../../../../data/mock-data-2026-05';

interface Props {
  data: HeadcountPoint[];
}

export default function HeadcountLineChart({ data }: Props) {
  const min = Math.min(...data.map((d) => d.headcount)) - 10;
  const max = Math.max(...data.map((d) => d.headcount)) + 10;

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
      <h2 className="text-gray-900 font-semibold mb-1">Evolução do Headcount</h2>
      <p className="text-gray-400 text-xs mb-5">Janeiro a Maio de 2026</p>
      <ResponsiveContainer width="100%" height={260}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="headcountGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.15} />
              <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
          <XAxis
            dataKey="month"
            tick={{ fontSize: 12, fill: '#94a3b8' }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            domain={[min, max]}
            tick={{ fontSize: 12, fill: '#94a3b8' }}
            axisLine={false}
            tickLine={false}
            width={36}
          />
          <Tooltip
            contentStyle={{
              borderRadius: '12px',
              border: '1px solid #e2e8f0',
              boxShadow: '0 4px 6px -1px rgba(0,0,0,.08)',
              fontSize: 13,
            }}
            formatter={(v) => [`${v} colaboradores`, 'Headcount']}
            cursor={{ stroke: '#e2e8f0', strokeWidth: 1 }}
          />
          <ReferenceLine
            x="Mai"
            stroke="#3b82f6"
            strokeDasharray="4 4"
            strokeWidth={1.5}
            label={{ value: 'Atual', fill: '#3b82f6', fontSize: 11, position: 'top' }}
          />
          <Area
            type="monotone"
            dataKey="headcount"
            stroke="#3b82f6"
            strokeWidth={2.5}
            fill="url(#headcountGrad)"
            dot={{ r: 5, fill: '#3b82f6', strokeWidth: 2, stroke: '#fff' }}
            activeDot={{ r: 7, fill: '#1d4ed8', stroke: '#fff', strokeWidth: 2 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
