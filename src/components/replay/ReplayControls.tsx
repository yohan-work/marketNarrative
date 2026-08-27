import type { ReactNode } from 'react';

interface ReplayControlsProps {
  isPlaying: boolean;
  isComplete: boolean;
  speed: number;
  onRestart: () => void;
  onToggle: () => void;
  onSpeedChange: (speed: number) => void;
}

function ControlIcon({ kind }: { kind: 'play' | 'pause' | 'restart' }): ReactNode {
  if (kind === 'pause') return <span className="tm-control-icon tm-pause-icon" aria-hidden="true"><i /><i /></span>;
  if (kind === 'restart') return <span className="tm-control-icon tm-restart-icon" aria-hidden="true">↺</span>;
  return <span className="tm-control-icon tm-play-icon" aria-hidden="true" />;
}

export function ReplayControls({ isPlaying, isComplete, speed, onRestart, onToggle, onSpeedChange }: ReplayControlsProps) {
  const playLabel = isPlaying ? 'Pause' : isComplete ? 'Replay' : 'Play';

  return (
    <div className="tm-control-row" aria-label="Replay controls">
      <button className="tm-control-button tm-restart-button" type="button" onClick={onRestart}>
        <ControlIcon kind="restart" />
        <span>Restart</span>
      </button>

      <button className="tm-control-button tm-play-button" type="button" onClick={onToggle} aria-label={`${playLabel} replay`}>
        <ControlIcon kind={isPlaying ? 'pause' : 'play'} />
        <span>{playLabel}</span>
      </button>

      <div className="tm-speed-control" role="group" aria-label="Playback speed">
        <span className="tm-speed-label">Speed</span>
        {[0.5, 1, 2].map((option) => (
          <button
            className={speed === option ? 'is-active' : ''}
            key={option}
            type="button"
            onClick={() => onSpeedChange(option)}
            aria-pressed={speed === option}
          >
            {option}×
          </button>
        ))}
      </div>
    </div>
  );
}
