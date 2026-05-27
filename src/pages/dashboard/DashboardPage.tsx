import { useState } from 'react';
import MonthGrid from './components/MonthGrid';
import MayDetail from './components/may/MayDetail';

type View = 'grid' | 'may';

export default function DashboardPage() {
  const [view, setView] = useState<View>('grid');

  if (view === 'may') {
    return <MayDetail onBack={() => setView('grid')} />;
  }

  return <MonthGrid onSelectMay={() => setView('may')} />;
}
