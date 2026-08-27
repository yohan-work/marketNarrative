import { narrativeCategories } from '../../types/market';
import { getNarrativeSnapshot } from '../../data/timeline';
import type { Narrative, NarrativeCategory, Timeframe } from '../../types/market';

type FilterValue = 'All' | NarrativeCategory;

interface NarrativeExplorerProps {
  narratives: Narrative[];
  selectedNarrativeId: string | null;
  activeFilter: FilterValue;
  timeframe: Timeframe;
  isOpen: boolean;
  onFilterChange: (filter: FilterValue) => void;
  onSelect: (id: string) => void;
  onToggle: () => void;
}

function stageClass(stage: Narrative['stage']) {
  return `stage-${stage.toLowerCase()}`;
}

export function NarrativeExplorer({
  narratives,
  selectedNarrativeId,
  activeFilter,
  timeframe,
  isOpen,
  onFilterChange,
  onSelect,
  onToggle,
}: NarrativeExplorerProps) {
  const visibleNarratives = activeFilter === 'All'
    ? narratives
    : narratives.filter((narrative) => narrative.category === activeFilter);

  if (!isOpen) {
    return (
      <button className="explorer-reopen" type="button" onClick={onToggle} aria-expanded={false} aria-controls="narrative-browser">
        <span className="explorer-reopen-mark" aria-hidden="true">＋</span>
        <span>Browse narratives</span>
        <kbd>B</kbd>
      </button>
    );
  }

  return (
    <aside className="explorer-panel" id="narrative-browser" aria-label="Narrative browser">
      <div className="panel-heading">
        <div>
          <span className="eyebrow">Browse the map</span>
          <h1>Narratives</h1>
        </div>
        <div className="explorer-heading-actions">
          <span className="panel-count">{narratives.length.toString().padStart(2, '0')}</span>
          <button className="explorer-close" type="button" onClick={onToggle} aria-label="Close narrative browser">×</button>
        </div>
      </div>

      <div className="filter-row" role="group" aria-label="Filter narratives by category">
        <button
          className={`filter-button ${activeFilter === 'All' ? 'is-active' : ''}`}
          type="button"
          onClick={() => onFilterChange('All')}
          aria-pressed={activeFilter === 'All'}
        >
          All
        </button>
        {narrativeCategories.map((category) => (
          <button
            className={`filter-button ${activeFilter === category ? 'is-active' : ''}`}
            type="button"
            key={category}
            onClick={() => onFilterChange(category)}
            aria-pressed={activeFilter === category}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="narrative-list" role="list">
        {visibleNarratives.map((narrative) => {
          const snapshot = getNarrativeSnapshot(narrative, timeframe);
          return (
            <button
              className={`narrative-list-item ${selectedNarrativeId === narrative.id ? 'is-active' : ''}`}
              type="button"
              key={narrative.id}
              onClick={() => onSelect(narrative.id)}
              aria-current={selectedNarrativeId === narrative.id ? 'true' : undefined}
            >
              <span className="narrative-item-main">
                <span className="narrative-item-title">{narrative.name}</span>
                <span className="narrative-item-meta">
                  <span className={`stage-dot ${stageClass(snapshot.stage)}`} aria-hidden="true" />
                  <span>{snapshot.stage}</span>
                </span>
              </span>
              <span className="narrative-item-readout">
                <b className={snapshot.momentum >= 0 ? 'is-positive' : 'is-negative'}>{snapshot.momentum >= 0 ? '+' : ''}{snapshot.momentum}</b>
                <span>{snapshot.strength}</span>
              </span>
            </button>
          );
        })}
      </div>

      <div className="explorer-note">
        <span className="note-rule" aria-hidden="true" />
        <p>Strength scores blend narrative visibility, capital intensity, and current market attention.</p>
      </div>
    </aside>
  );
}
