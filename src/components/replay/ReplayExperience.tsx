import type { HistoricalEvent, HistoricalReplay, MarketSnapshot, ReplayAssetId, ReplayPhase } from '../../types/market';
import { MarketStage } from './MarketStage';
import { ReplayControls } from './ReplayControls';
import { ReplayTimeline } from './ReplayTimeline';

interface ReplayExperienceProps {
  replay: HistoricalReplay;
  snapshot: MarketSnapshot;
  phase: ReplayPhase;
  activeEvent: HistoricalEvent | null;
  visibleEventId: string | null;
  progress: number;
  isPlaying: boolean;
  speed: number;
  selectedAssetId: ReplayAssetId | null;
  onSelectAsset: (id: ReplayAssetId) => void;
  onCloseAsset: () => void;
  onSeek: (progress: number) => void;
  onRestart: () => void;
  onToggle: () => void;
  onSpeedChange: (speed: number) => void;
}

export function ReplayExperience({
  replay,
  snapshot,
  phase,
  activeEvent,
  visibleEventId,
  progress,
  isPlaying,
  speed,
  selectedAssetId,
  onSelectAsset,
  onCloseAsset,
  onSeek,
  onRestart,
  onToggle,
  onSpeedChange,
}: ReplayExperienceProps) {
  return (
    <main className="tm-replay" aria-labelledby="replay-title">
      <div className="tm-replay-intro">
        <div className="tm-replay-title-block">
          <span className="tm-section-label">{replay.year} · replay sequence</span>
          <h1 id="replay-title">{replay.shortTitle}</h1>
          <p>{replay.summary}</p>
        </div>
        <div className="tm-replay-note">
          <span>Snapshot sequence</span>
          <strong>{replay.snapshots.length} moments</strong>
          <span>Use Space to play / pause</span>
        </div>
      </div>

      <MarketStage
        replay={replay}
        snapshot={snapshot}
        phase={phase}
        activeEvent={activeEvent}
        visibleEventId={visibleEventId}
        selectedAssetId={selectedAssetId}
        progress={progress}
        onSelectAsset={onSelectAsset}
        onCloseAsset={onCloseAsset}
      />

      <ReplayTimeline replay={replay} phase={phase} activeEvent={activeEvent} progress={progress} onSeek={onSeek} />
      <ReplayControls
        isPlaying={isPlaying}
        isComplete={progress >= 1}
        speed={speed}
        onRestart={onRestart}
        onToggle={onToggle}
        onSpeedChange={onSpeedChange}
      />
    </main>
  );
}
