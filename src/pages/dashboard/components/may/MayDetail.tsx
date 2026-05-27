import { ArrowLeft, CalendarDays, LogOut } from 'lucide-react';
import { useAuth } from '../../../../auth/AuthContext';
import { mayMockData } from '../../../../data/mock-data-2026-05';
import KpiCards from './KpiCards';
import InsightsSection from './InsightsSection';
import HiringBarChart from './HiringBarChart';
import SeniorityDonutChart from './SeniorityDonutChart';
import HeadcountLineChart from './HeadcountLineChart';

interface Props {
  onBack: () => void;
}

export default function MayDetail({ onBack }: Props) {
  const { logout, currentUser } = useAuth();
  const { kpis, hiringByDepartment, seniorityDistribution, headcountEvolution, insights } =
    mayMockData;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-5 sticky top-0 z-20">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <button
              onClick={onBack}
              className="flex items-center gap-2 text-gray-500 hover:text-gray-800 text-sm font-medium transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Voltar
            </button>
            <div className="w-px h-5 bg-gray-200" />
            <div className="flex items-center gap-2">
              <div
                className="w-7 h-7 rounded-lg flex items-center justify-center"
                style={{ backgroundImage: 'linear-gradient(to right top, #0109dc, #0041f1, #0086ff)' }}
              >
                <img src="/logo/moderna-white.png" alt="Moderna" className="w-4 h-4 object-contain" />
              </div>
              <span className="text-gray-400 text-sm">Moderna RH</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <CalendarDays className="w-4 h-4" />
              <span className="font-medium text-gray-700">Resultados de Maio — 2026</span>
            </div>
            {currentUser?.fullName && (
              <span className="hidden sm:block text-sm text-gray-500">
                · <span className="font-medium text-gray-700">{currentUser.fullName}</span>
              </span>
            )}
            <button
              onClick={logout}
              className="flex items-center gap-2 text-sm text-gray-500 hover:text-red-500 border border-gray-200 hover:border-red-200 hover:bg-red-50 px-3 py-1.5 rounded-lg transition-all duration-150 cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">Sair</span>
            </button>
          </div>
        </div>
      </div>

      {/* Conteúdo */}
      <div className="max-w-6xl mx-auto px-6 py-8 space-y-6">

        {/* Título da seção */}
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Resultados de Maio · 2026</h1>
          <p className="text-gray-500 text-sm mt-1">
            Indicadores consolidados do mês em andamento
          </p>
        </div>

        {/* KPIs */}
        <KpiCards kpis={kpis} />

        {/* Insights */}
        <InsightsSection insights={insights} />

        {/* Gráficos — linha 1 */}
        <div className="grid lg:grid-cols-2 gap-6">
          <HiringBarChart data={hiringByDepartment} />
          <SeniorityDonutChart data={seniorityDistribution} />
        </div>

        {/* Gráficos — linha 2 */}
        <HeadcountLineChart data={headcountEvolution} />
      </div>
    </div>
  );
}
