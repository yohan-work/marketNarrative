import { useCallback, useEffect, useMemo, useState } from 'react';
import { companyByTicker, companies, narrativeById, narratives, narrativeShifts } from '../data';
import { AppHeader } from '../components/layout/AppHeader';
import { StatusBar } from '../components/layout/StatusBar';
import { NarrativeExplorer } from '../components/narrative/NarrativeExplorer';
import { NarrativeGraph } from '../components/graph/NarrativeGraph';
import { Inspector } from '../components/inspector/Inspector';
import { CommandPalette } from '../components/search/CommandPalette';
import type { EntitySelection, NarrativeCategory, Timeframe } from '../types/market';

const initialTimeframe: Timeframe = '1W';

export default function MarketNarrativePulse() {
  const [activeNarrativeId, setActiveNarrativeId] = useState<string | null>(null);
  const [selectedEntity, setSelectedEntity] = useState<EntitySelection | null>(null);
  const [activeFilter, setActiveFilter] = useState<'All' | NarrativeCategory>('All');
  const [timeframe, setTimeframe] = useState<Timeframe>(initialTimeframe);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isChangesOpen, setIsChangesOpen] = useState(true);
  const [isInspectorOpen, setIsInspectorOpen] = useState(false);
  const [isExplorerOpen, setIsExplorerOpen] = useState(true);

  const activeNarrative = activeNarrativeId ? narrativeById.get(activeNarrativeId) ?? null : null;

  const selectNarrative = useCallback((id: string) => {
    if (!narrativeById.has(id)) return;
    setActiveNarrativeId(id);
    setSelectedEntity({ type: 'narrative', id });
    setIsInspectorOpen(true);
  }, []);

  const selectCompany = useCallback((ticker: string) => {
    const company = companyByTicker.get(ticker);
    if (!company) return;
    const firstConnection = company.narratives.find((connection) => narrativeById.has(connection.id));
    setActiveNarrativeId((currentId) => currentId && company.narratives.some((connection) => connection.id === currentId)
      ? currentId
      : firstConnection?.id ?? null);
    setSelectedEntity({ type: 'company', id: ticker });
    setIsInspectorOpen(true);
  }, []);

  const resetMap = useCallback(() => {
    setActiveNarrativeId(null);
    setSelectedEntity(null);
    setIsInspectorOpen(false);
  }, []);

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
      if (!isTyping && event.key.toLowerCase() === 'b') {
        setIsExplorerOpen((isOpen) => !isOpen);
      }
    }
    window.addEventListener('keydown', handleShortcut);
    return () => window.removeEventListener('keydown', handleShortcut);
  }, []);

  const selectedEntityNarrative = useMemo(() => (
    selectedEntity?.type === 'narrative' ? narrativeById.get(selectedEntity.id) ?? activeNarrative : activeNarrative
  ), [activeNarrative, selectedEntity]);

  return (
    <div className="legacy-pulse">
      <div className="app-shell">
        <AppHeader onOpenSearch={() => setIsSearchOpen(true)} onOpenInspector={() => setIsInspectorOpen(true)} />

        <div className="workspace">
          <NarrativeExplorer
            narratives={narratives}
            selectedNarrativeId={selectedEntity?.type === 'narrative' ? selectedEntity.id : null}
            activeFilter={activeFilter}
            timeframe={timeframe}
            isOpen={isExplorerOpen}
            onFilterChange={setActiveFilter}
            onSelect={selectNarrative}
            onToggle={() => setIsExplorerOpen((isOpen) => !isOpen)}
          />

          <main className="main-canvas">
            <NarrativeGraph
              narratives={narratives}
              activeNarrativeId={activeNarrativeId}
              narrativesById={narrativeById}
              companiesByTicker={companyByTicker}
              selectedEntity={selectedEntity}
              timeframe={timeframe}
              onTimeframeChange={setTimeframe}
              onSelectNarrative={selectNarrative}
              onSelectCompany={selectCompany}
              shifts={narrativeShifts}
              isChangesOpen={isChangesOpen}
              onToggleChanges={() => setIsChangesOpen((isOpen) => !isOpen)}
              onResetMap={resetMap}
            />
          </main>

          <Inspector
            selectedEntity={selectedEntity}
            activeNarrative={selectedEntityNarrative}
            narrativesById={narrativeById}
            companiesByTicker={companyByTicker}
            isOpen={isInspectorOpen}
            timeframe={timeframe}
            onClose={() => setIsInspectorOpen(false)}
            onSelectNarrative={selectNarrative}
            onSelectCompany={selectCompany}
          />
        </div>

        <StatusBar narrativeCount={narratives.length} companyCount={companies.length} timeframe={timeframe} />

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
    </div>
  );
}
