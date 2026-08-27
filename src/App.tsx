import { useCallback, useEffect, useMemo, useState } from 'react';
import { companyByTicker, companies, narrativeById, narratives, narrativeShifts } from './data';
import { AppHeader } from './components/layout/AppHeader';
import { StatusBar } from './components/layout/StatusBar';
import { NarrativeExplorer } from './components/narrative/NarrativeExplorer';
import { NarrativeGraph } from './components/graph/NarrativeGraph';
import { Inspector } from './components/inspector/Inspector';
import { CommandPalette } from './components/search/CommandPalette';
import type { EntitySelection, NarrativeCategory } from './types/market';

const initialNarrativeId = 'ai-infrastructure';

export default function App() {
  const [activeNarrativeId, setActiveNarrativeId] = useState(initialNarrativeId);
  const [selectedEntity, setSelectedEntity] = useState<EntitySelection>({ type: 'narrative', id: initialNarrativeId });
  const [activeFilter, setActiveFilter] = useState<'All' | NarrativeCategory>('All');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isChangesOpen, setIsChangesOpen] = useState(false);
  const [isInspectorOpen, setIsInspectorOpen] = useState(false);

  const activeNarrative = narrativeById.get(activeNarrativeId) ?? narratives[0];

  const selectNarrative = useCallback((id: string) => {
    if (!narrativeById.has(id)) return;
    setActiveNarrativeId(id);
    setSelectedEntity({ type: 'narrative', id });
    setIsChangesOpen(false);
    setIsInspectorOpen(true);
  }, []);

  const selectCompany = useCallback((ticker: string) => {
    const company = companyByTicker.get(ticker);
    if (!company) return;
    if (!activeNarrative.companies.includes(ticker)) {
      const firstConnection = company.narratives[0];
      if (firstConnection && narrativeById.has(firstConnection.id)) setActiveNarrativeId(firstConnection.id);
    }
    setSelectedEntity({ type: 'company', id: ticker });
    setIsChangesOpen(false);
    setIsInspectorOpen(true);
  }, [activeNarrative.companies]);

  useEffect(() => {
    function handleShortcut(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setIsSearchOpen(true);
        return;
      }
      const target = event.target as HTMLElement | null;
      const isTyping = target?.tagName === 'INPUT' || target?.tagName === 'TEXTAREA' || target?.isContentEditable;
      if (!isTyping && event.key.toLowerCase() === 'w') {
        setIsChangesOpen((isOpen) => !isOpen);
      }
    }
    window.addEventListener('keydown', handleShortcut);
    return () => window.removeEventListener('keydown', handleShortcut);
  }, []);

  const selectedEntityNarrative = useMemo(() => (
    selectedEntity.type === 'narrative' ? narrativeById.get(selectedEntity.id) ?? activeNarrative : activeNarrative
  ), [activeNarrative, selectedEntity]);

  return (
    <div className="app-shell">
      <AppHeader onOpenSearch={() => setIsSearchOpen(true)} onOpenInspector={() => setIsInspectorOpen(true)} />

      <div className="workspace">
        <NarrativeExplorer
          narratives={narratives}
          selectedNarrativeId={activeNarrativeId}
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
          onSelect={selectNarrative}
        />

        <main className="main-canvas">
          <NarrativeGraph
            activeNarrative={activeNarrative}
            narrativesById={narrativeById}
            companiesByTicker={companyByTicker}
            selectedEntity={selectedEntity}
            onSelectNarrative={selectNarrative}
            onSelectCompany={selectCompany}
            shifts={narrativeShifts}
            isChangesOpen={isChangesOpen}
            onToggleChanges={() => setIsChangesOpen((isOpen) => !isOpen)}
          />
        </main>

        <Inspector
          selectedEntity={selectedEntity}
          activeNarrative={selectedEntityNarrative}
          narrativesById={narrativeById}
          companiesByTicker={companyByTicker}
          isOpen={isInspectorOpen}
          onClose={() => setIsInspectorOpen(false)}
          onSelectNarrative={selectNarrative}
          onSelectCompany={selectCompany}
        />
      </div>

      <StatusBar narrativeCount={narratives.length} companyCount={companies.length} />

      {isInspectorOpen && <button className="inspector-scrim" type="button" aria-label="Close detail inspector" onClick={() => setIsInspectorOpen(false)} />}

      <CommandPalette
        open={isSearchOpen}
        narratives={narratives}
        companies={companies}
        onClose={() => setIsSearchOpen(false)}
        onSelectNarrative={selectNarrative}
        onSelectCompany={selectCompany}
      />
    </div>
  );
}
