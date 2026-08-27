import { getShiftDelta } from '../../data/timeline';
import type { Narrative, NarrativeShift, Timeframe } from '../../types/market';

interface ChangesPanelProps {
  shifts: NarrativeShift[];
  narrativesById: Map<string, Narrative>;
  timeframe: Timeframe;
  onSelect: (narrativeId: string) => void;
}

export function ChangesPanel({ shifts, narrativesById, timeframe, onSelect }: ChangesPanelProps) {
  return (
    <section className="changes-panel" aria-labelledby="changes-title">
      <div className="changes-heading">
        <div>
          <span className="eyebrow">Market shifts</span>
          <h2 id="changes-title">What is moving the market?</h2>
          <p>Signals changing the map · {timeframe}</p>
        </div>
        <span className="changes-window">{shifts.length.toString().padStart(2, '0')} signals</span>
      </div>
      <div className="shift-list">
        {shifts.map((shift) => {
          const narrative = narrativesById.get(shift.narrativeId);
          if (!narrative) return null;
          const delta = getShiftDelta(shift, timeframe);
          return (
            <button className="shift-item" type="button" key={shift.narrativeId} onClick={() => onSelect(shift.narrativeId)}>
              <span className={`shift-arrow shift-${shift.direction}`} aria-hidden="true">{shift.direction === 'up' ? '↑' : '↓'}</span>
              <span className="shift-copy">
                <span className="shift-name">{narrative.name}</span>
                <span className="shift-explanation">{shift.explanation}</span>
              </span>
              <strong className={`shift-value shift-${shift.direction}`}>{delta > 0 ? '+' : ''}{delta}</strong>
            </button>
          );
        })}
      </div>
      <p className="changes-footnote">Compared with the prior observation window · mock signal · click a shift to focus the map</p>
    </section>
  );
}
