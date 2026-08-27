import type { Narrative, NarrativeShift } from '../../types/market';

interface ChangesPanelProps {
  shifts: NarrativeShift[];
  narrativesById: Map<string, Narrative>;
  onSelect: (narrativeId: string) => void;
}

export function ChangesPanel({ shifts, narrativesById, onSelect }: ChangesPanelProps) {
  return (
    <aside className="changes-panel" aria-labelledby="changes-title">
      <div className="changes-heading">
        <div>
          <span className="eyebrow">Signal review</span>
          <h2 id="changes-title">Narrative Shifts</h2>
        </div>
        <span className="changes-window">7D</span>
      </div>
      <div className="shift-list">
        {shifts.map((shift) => {
          const narrative = narrativesById.get(shift.narrativeId);
          if (!narrative) return null;
          return (
            <button className="shift-item" type="button" key={shift.narrativeId} onClick={() => onSelect(shift.narrativeId)}>
              <span className={`shift-arrow shift-${shift.direction}`} aria-hidden="true">{shift.direction === 'up' ? '↑' : '↓'}</span>
              <span className="shift-copy">
                <span className="shift-name">{narrative.name}</span>
                <span className="shift-explanation">{shift.explanation}</span>
              </span>
              <strong className={`shift-value shift-${shift.direction}`}>{shift.delta > 0 ? '+' : ''}{shift.delta}</strong>
            </button>
          );
        })}
      </div>
      <p className="changes-footnote">Compared with the prior observation window · mock signal</p>
    </aside>
  );
}

