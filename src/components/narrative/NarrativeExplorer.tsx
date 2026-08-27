import { narrativeCategories } from '../../types/market';
import type { Narrative, NarrativeCategory } from '../../types/market';

type FilterValue = 'All' | NarrativeCategory;

interface NarrativeExplorerProps {
  narratives: Narrative[];
  selectedNarrativeId: string;
  activeFilter: FilterValue;
  onFilterChange: (filter: FilterValue) => void;
  onSelect: (id: string) => void;
}

function stageClass(stage: Narrative['stage']) {
  return `stage-${stage.toLowerCase()}`;
}

export function NarrativeExplorer({
  narratives,
  selectedNarrativeId,
  activeFilter,
  onFilterChange,
  onSelect,
}: NarrativeExplorerProps) {
  const visibleNarratives = activeFilter === 'All'
    ? narratives
    : narratives.filter((narrative) => narrative.category === activeFilter);

  return (
    <aside className="explorer-panel" aria-label="Narrative Explorer">
      <div className="panel-heading">
        <div>
          <span className="eyebrow">Market map</span>
          <h1>Narratives</h1>
        </div>
        <span className="panel-count">{narratives.length.toString().padStart(2, '0')}</span>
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
        {visibleNarratives.map((narrative) => (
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
                <span className={`stage-dot ${stageClass(narrative.stage)}`} aria-hidden="true" />
                <span>{narrative.stage}</span>
              </span>
            </span>
            <span className="narrative-score">{narrative.strength}</span>
          </button>
        ))}
      </div>

      <div className="explorer-note">
        <span className="note-rule" aria-hidden="true" />
        <p>Strength scores blend narrative visibility, capital intensity, and current market attention.</p>
      </div>
    </aside>
  );
}

