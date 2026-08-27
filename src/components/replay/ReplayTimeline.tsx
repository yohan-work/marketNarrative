import type { HistoricalEvent, HistoricalReplay, ReplayPhase } from '../../types/market';
import { formatEventDate, formatReplayDate, getDateAtProgress, getProgressForDate } from '../../utils/replayEngine';

interface ReplayTimelineProps {
  replay: HistoricalReplay;
  phase: ReplayPhase;
  activeEvent: HistoricalEvent | null;
  progress: number;
  onSeek: (progress: number) => void;
}

export function ReplayTimeline({ replay, phase, activeEvent, progress, onSeek }: ReplayTimelineProps) {
  return (
    <section className="tm-timeline" aria-labelledby="replay-timeline-title">
      <div className="tm-timeline-heading">
        <div>
          <span className="tm-section-label" id="replay-timeline-title">Replay timeline</span>
          <strong>{formatReplayDate(replay.startDate, false)} <span aria-hidden="true">—</span> {formatReplayDate(replay.endDate, false)}</strong>
        </div>
        <div className="tm-timeline-now">
          <span>{phase.label}</span>
          <strong>{formatReplayDate(getDateAtProgress(replay, progress), false)}</strong>
        </div>
      </div>

      <div className="tm-timeline-track-wrap">
        <div className="tm-timeline-track">
          <span className="tm-timeline-base" aria-hidden="true" />
          <span className="tm-timeline-progress" style={{ transform: `scaleX(${progress})` }} aria-hidden="true" />
          {replay.events.map((event) => {
            const eventProgress = getProgressForDate(replay, event.date);
            const isActive = activeEvent?.id === event.id;
            return (
              <button
                className={`tm-event-marker tm-event-marker-${event.type} ${isActive ? 'is-active' : ''} ${event.turningPoint ? 'is-turning-point' : ''}`}
                key={event.id}
                type="button"
                style={{ left: `${eventProgress * 100}%` }}
                onClick={() => onSeek(eventProgress)}
                aria-label={`Jump to ${formatEventDate(event.date)}: ${event.title}`}
                title={`${formatEventDate(event.date)} · ${event.title}`}
              >
                <span className="tm-event-marker-dot" />
                <span className="tm-marker-tooltip">{event.title}</span>
              </button>
            );
          })}
        </div>
        <input
          className="tm-timeline-input"
          type="range"
          min="0"
          max="100"
          step="0.1"
          value={progress * 100}
          onChange={(event) => onSeek(Number(event.currentTarget.value) / 100)}
          aria-label="Scrub through replay timeline"
          aria-valuetext={formatReplayDate(getDateAtProgress(replay, progress), true)}
        />
      </div>

      <div className="tm-timeline-footer">
        <span>{formatReplayDate(replay.startDate, true)}</span>
        <div className="tm-timeline-active-event" aria-live="polite">
          {activeEvent ? (
            <>
              <span>{formatEventDate(activeEvent.date)}</span>
              <strong>{activeEvent.title}</strong>
            </>
          ) : <span>Replay begins at the opening close</span>}
        </div>
        <span>{formatReplayDate(replay.endDate, true)}</span>
      </div>
    </section>
  );
}
