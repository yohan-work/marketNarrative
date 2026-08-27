import type { HistoricalReplay } from '../../types/market';
import { formatReplayDate } from '../../utils/replayEngine';

interface EventSelectorProps {
  replays: HistoricalReplay[];
  selectedId: string;
  onSelect: (id: string) => void;
}

export function EventSelector({ replays, selectedId, onSelect }: EventSelectorProps) {
  const selectedReplay = replays.find((replay) => replay.id === selectedId) ?? replays[0];

  return (
    <main className="tm-selector" aria-labelledby="event-selector-title">
      <div className="tm-selector-intro">
        <div>
          <span className="tm-section-label">Historical events</span>
          <h2 id="event-selector-title">Replay the moments<br className="tm-selector-break" /> that changed the market.</h2>
        </div>
        <p className="tm-selector-instruction">Choose an event to enter the stage.</p>
      </div>

      <div className="tm-selected-preview" aria-live="polite">
        <span className="tm-selected-preview-label">Selected replay</span>
        <div>
          <strong>{selectedReplay.year} · {selectedReplay.title}</strong>
          <p>{selectedReplay.summary}</p>
        </div>
        <span className="tm-selected-preview-arrow" aria-hidden="true">↘</span>
      </div>

      <ol className="tm-event-list">
        {replays.map((replay, index) => {
          const isSelected = replay.id === selectedId;
          return (
            <li key={replay.id}>
              <button
                className={`tm-event-row ${isSelected ? 'is-selected' : ''}`}
                type="button"
                onClick={() => onSelect(replay.id)}
                aria-pressed={isSelected}
              >
                <span className="tm-event-index">0{index + 1}</span>
                <span className="tm-event-year">{replay.year}</span>
                <span className="tm-event-name">{replay.title}</span>
                <span className="tm-event-range">{formatReplayDate(replay.startDate, false)} – {formatReplayDate(replay.endDate, false)}</span>
                <span className="tm-event-impact">{replay.impact}</span>
                <span className="tm-enter-replay">Open replay <span aria-hidden="true">→</span></span>
              </button>
            </li>
          );
        })}
      </ol>

      <div className="tm-selector-footnote">
        <span>Visual prototype · historical snapshots</span>
        <span>No live market feed</span>
      </div>
    </main>
  );
}
