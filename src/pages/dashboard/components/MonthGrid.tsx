import { CheckCircle2, Lock, ChevronRight, Sparkles, LogOut } from 'lucide-react';
import { useAuth } from '../../../auth/AuthContext';

type MonthStatus = 'closed' | 'active' | 'locked';

interface MonthCard {
  month: string;
  shortMonth: string;
  number: number;
  status: MonthStatus;
}

const months: MonthCard[] = [
  { month: 'Janeiro',   shortMonth: 'Jan', number: 1,  status: 'closed' },
  { month: 'Fevereiro', shortMonth: 'Fev', number: 2,  status: 'closed' },
  { month: 'Março',     shortMonth: 'Mar', number: 3,  status: 'closed' },
  { month: 'Abril',     shortMonth: 'Abr', number: 4,  status: 'closed' },
  { month: 'Maio',      shortMonth: 'Mai', number: 5,  status: 'active' },
  { month: 'Junho',     shortMonth: 'Jun', number: 6,  status: 'locked' },
  { month: 'Julho',     shortMonth: 'Jul', number: 7,  status: 'locked' },
  { month: 'Agosto',    shortMonth: 'Ago', number: 8,  status: 'locked' },
  { month: 'Setembro',  shortMonth: 'Set', number: 9,  status: 'locked' },
  { month: 'Outubro',   shortMonth: 'Out', number: 10, status: 'locked' },
  { month: 'Novembro',  shortMonth: 'Nov', number: 11, status: 'locked' },
  { month: 'Dezembro',  shortMonth: 'Dez', number: 12, status: 'locked' },
];

interface Props {
  onSelectMay: () => void;
}

export default function MonthGrid({ onSelectMay }: Props) {
  const { logout, currentUser } = useAuth();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-5">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-1">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{ backgroundImage: 'linear-gradient(to right top, #0109dc, #0041f1, #0086ff)' }}
            >
              <img src="/logo/moderna-white.png" alt="Moderna" className="w-5 h-5 object-contain" />
            </div>
            <span className="text-gray-500 text-sm font-medium">Moderna RH</span>
          </div>
          <div className="flex items-start justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Resultados do RH — 2026</h1>
              <p className="text-gray-500 text-sm mt-0.5">Selecione um mês para visualizar os indicadores</p>
            </div>
            <div className="flex items-center gap-3 flex-shrink-0">
              {currentUser?.fullName && (
                <span className="hidden sm:block text-sm text-gray-500">
                  Olá, <span className="font-medium text-gray-700">{currentUser.fullName}</span>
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
      </div>

      {/* Grid */}
      <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {months.map((m) => {
            if (m.status === 'active') {
              return (
                <button
                  key={m.number}
                  onClick={onSelectMay}
                  className="relative group col-span-2 sm:col-span-1 rounded-2xl p-5 text-left transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] cursor-pointer overflow-hidden shadow-lg hover:shadow-xl"
                  style={{ background: 'linear-gradient(135deg, #0109dc 0%, #0060fd 60%, #0086ff 100%)' }}
                >
                  {/* Brilho de fundo */}
                  <div className="absolute -top-6 -right-6 w-28 h-28 rounded-full bg-white/10 blur-xl pointer-events-none" />
                  <div className="absolute -bottom-4 -left-4 w-20 h-20 rounded-full bg-blue-300/20 blur-lg pointer-events-none" />

                  <div className="relative z-10">
                    <div className="flex items-start justify-between mb-3">
                      <span className="text-blue-200 text-xs font-semibold uppercase tracking-widest">
                        Mês atual
                      </span>
                      <Sparkles className="w-4 h-4 text-yellow-300 animate-pulse" />
                    </div>
                    <p className="text-white text-2xl font-bold leading-none">{m.month}</p>
                    <p className="text-blue-200 text-sm mt-0.5">2026</p>

                    <div className="mt-4 flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 bg-white/20 text-white text-xs font-semibold px-2.5 py-1 rounded-full">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-300 animate-pulse" />
                        Disponível
                      </span>
                      <ChevronRight className="w-5 h-5 text-white/70 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </button>
              );
            }

            if (m.status === 'closed') {
              return (
                <button
                  key={m.number}
                  onClick={m.number === 5 ? onSelectMay : undefined}
                  className="rounded-2xl p-5 text-left bg-white border border-gray-200 shadow-sm hover:shadow-md hover:border-blue-200 transition-all duration-200 cursor-default"
                >
                  <div className="flex items-start justify-between mb-3">
                    <span className="text-gray-400 text-xs font-medium uppercase tracking-wider">Fechado</span>
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  </div>
                  <p className="text-gray-700 text-xl font-bold leading-none">{m.month}</p>
                  <p className="text-gray-400 text-sm mt-0.5">2026</p>
                  <div className="mt-4">
                    <span className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-700 text-xs font-medium px-2.5 py-1 rounded-full border border-emerald-200">
                      <CheckCircle2 className="w-3 h-3" />
                      Concluído
                    </span>
                  </div>
                </button>
              );
            }

            // locked
            return (
              <div
                key={m.number}
                className="rounded-2xl p-5 text-left bg-gray-100 border border-gray-200 opacity-60 cursor-not-allowed select-none"
              >
                <div className="flex items-start justify-between mb-3">
                  <span className="text-gray-400 text-xs font-medium uppercase tracking-wider">Bloqueado</span>
                  <Lock className="w-4 h-4 text-gray-400" />
                </div>
                <p className="text-gray-400 text-xl font-bold leading-none">{m.month}</p>
                <p className="text-gray-400 text-sm mt-0.5">2026</p>
                <div className="mt-4">
                  <span className="inline-flex items-center gap-1.5 bg-gray-200 text-gray-500 text-xs font-medium px-2.5 py-1 rounded-full">
                    <Lock className="w-3 h-3" />
                    Indisponível
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Legenda */}
        <div className="mt-8 flex flex-wrap items-center gap-6 text-xs text-gray-500">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
            <span>Fechado — dados consolidados</span>
          </div>
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-blue-500" />
            <span>Ativo — mês em andamento</span>
          </div>
          <div className="flex items-center gap-2">
            <Lock className="w-4 h-4 text-gray-400" />
            <span>Bloqueado — dados ainda não disponíveis</span>
          </div>
        </div>
      </div>
    </div>
  );
}
