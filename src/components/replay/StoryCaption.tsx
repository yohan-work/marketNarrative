import type { HistoricalEvent, ReplayPhase } from '../../types/market';
import { formatEventDate } from '../../utils/replayEngine';

interface StoryCaptionProps {
  phase: ReplayPhase;
  activeEvent: HistoricalEvent | null;
  phaseNumber: number;
}

export function StoryCaption({ phase, activeEvent, phaseNumber }: StoryCaptionProps) {
  return (
    <aside className="tm-story-caption" aria-live="polite" aria-label="Replay story">
      <div className="tm-story-content" key={`${phase.id}-${activeEvent?.id ?? 'opening'}`}>
        <span className="tm-story-question">{phase.question}</span>
        <div className="tm-story-heading-row">
          <span className="tm-story-phase">Phase 0{phaseNumber}</span>
          <h3>{phase.label}</h3>
        </div>
        <p>{phase.caption}</p>
        {activeEvent && (
          <div className="tm-story-marker">
            <span>{formatEventDate(activeEvent.date)}</span>
            <strong>{activeEvent.title}</strong>
          </div>
        )}
      </div>
    </aside>
  );
}
