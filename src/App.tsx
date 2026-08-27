import { useState } from 'react';
import { AppMenu, type AppView } from './components/AppMenu';
import MarketTimeMachine from './components/replay/MarketTimeMachine';
import MarketNarrativePulse from './legacy/MarketNarrativePulse';

export default function App() {
  const [activeView, setActiveView] = useState<AppView>('pulse');
  const [menuOpen, setMenuOpen] = useState(false);

  const selectView = (view: AppView) => {
    setActiveView(view);
    setMenuOpen(false);
  };

  return (
    <div className={`app-router app-router-${activeView}`}>
      <AppMenu
        activeView={activeView}
        open={menuOpen}
        onToggle={() => setMenuOpen((isOpen) => !isOpen)}
        onSelect={selectView}
      />
      {activeView === 'pulse' ? <MarketNarrativePulse /> : <MarketTimeMachine />}
    </div>
  );
}
