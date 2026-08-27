import { timeframeOptions, type Timeframe } from '../../types/market';

interface TimelineControlsProps {
  timeframe: Timeframe;
  onChange: (timeframe: Timeframe) => void;
}

const timeframePosition: Record<Timeframe, number> = {
  '1D': 18,
  '1W': 42,
  '1M': 68,
  '3M': 92,
};

export function TimelineControls({ timeframe, onChange }: TimelineControlsProps) {
  return (
    <div className="timeline-controls" aria-label="Market timeframe">
      <div className="timeline-label">
        <span className="eyebrow">Time window</span>
        <strong>Market motion</strong>
      </div>
      <div className="timeline-track-wrap">
        <div className="timeline-dates"><span>Jun 27</span><span>Aug 27, 2026</span></div>
        <div className="timeline-track" aria-hidden="true">
          <span className="timeline-track-line" />
          <span className="timeline-track-point" style={{ left: `${timeframePosition[timeframe]}%` }} />
        </div>
      </div>
      <div className="timeframe-options" role="group" aria-label="Select timeframe">
        {timeframeOptions.map((option) => (
          <button
            className={`timeframe-option ${timeframe === option ? 'is-active' : ''}`}
            type="button"
            key={option}
            onClick={() => onChange(option)}
            aria-pressed={timeframe === option}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
}
