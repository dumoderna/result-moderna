import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  Legend, ResponsiveContainer,
} from 'recharts';
import type { DepartmentHiring } from '../../../../data/mock-data-2026-05';

interface Props {
  data: DepartmentHiring[];
}

export default function HiringBarChart({ data }: Props) {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
      <h2 className="text-gray-900 font-semibold mb-1">Contratações vs Desligamentos</h2>
      <p className="text-gray-400 text-xs mb-5">Por departamento — Maio 2026</p>
      <ResponsiveContainer width="100%" height={260}>
        <BarChart data={data} barCategoryGap="30%" barGap={4}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
          <XAxis
            dataKey="department"
            tick={{ fontSize: 12, fill: '#94a3b8' }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fontSize: 12, fill: '#94a3b8' }}
            axisLine={false}
            tickLine={false}
            width={28}
          />
          <Tooltip
            contentStyle={{
              borderRadius: '12px',
              border: '1px solid #e2e8f0',
              boxShadow: '0 4px 6px -1px rgba(0,0,0,.08)',
              fontSize: 13,
            }}
            cursor={{ fill: '#f8fafc' }}
          />
          <Legend
            iconType="circle"
            iconSize={8}
            wrapperStyle={{ fontSize: 12, paddingTop: 12 }}
          />
          <Bar dataKey="contratacoes" name="Contratações" fill="#3b82f6" radius={[6, 6, 0, 0]} />
          <Bar dataKey="desligamentos" name="Desligamentos" fill="#fca5a5" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
