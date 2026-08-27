import type { HistoricalEvent, HistoricalReplay, MarketSnapshot, ReplayAssetId, ReplayPhase } from '../../types/market';
import { replayAssets } from '../../data/replay';
import { formatReplayDate, getAssetMotion } from '../../utils/replayEngine';
import { AssetDetail } from './AssetDetail';
import { AssetNode } from './AssetNode';
import { StoryCaption } from './StoryCaption';

interface MarketStageProps {
  replay: HistoricalReplay;
  snapshot: MarketSnapshot;
  phase: ReplayPhase;
  activeEvent: HistoricalEvent | null;
  visibleEventId: string | null;
  selectedAssetId: ReplayAssetId | null;
  progress: number;
  onSelectAsset: (id: ReplayAssetId) => void;
  onCloseAsset: () => void;
}

export function MarketStage({
  replay,
  snapshot,
  phase,
  activeEvent,
  visibleEventId,
  selectedAssetId,
  progress,
  onSelectAsset,
  onCloseAsset,
}: MarketStageProps) {
  const phaseNumber = Math.max(replay.phases.findIndex((candidate) => candidate.id === phase.id) + 1, 1);
  const selectedAsset = selectedAssetId ? replayAssets.find((asset) => asset.id === selectedAssetId) : undefined;

  return (
    <section className="tm-stage" aria-labelledby="market-stage-title">
      <div className="tm-stage-header">
        <div>
          <span className="tm-section-label">Market stage</span>
          <h2 id="market-stage-title">{replay.title}</h2>
        </div>
        <div className="tm-stage-readout">
          <span className="tm-phase-readout">Phase 0{phaseNumber} · {phase.label}</span>
          <strong>{formatReplayDate(snapshot.date, true)}</strong>
        </div>
      </div>

      <div className={`tm-stage-canvas tm-stage-${phase.tone} ${selectedAsset ? 'has-detail' : ''}`}>
        <div className="tm-stage-grid tm-grid-horizontal" aria-hidden="true" />
        <div className="tm-stage-grid tm-grid-vertical" aria-hidden="true" />
        <div className="tm-stage-axis" aria-hidden="true">
          <span>Risk-on</span>
          <span>Defensive</span>
        </div>
        <div className="tm-stage-center-label" aria-hidden="true">
          <span>Market stage</span>
          <i />
        </div>

        {replayAssets.map((asset) => (
          <AssetNode
            asset={asset}
            key={asset.id}
            snapshot={snapshot.assets[asset.id]}
            motion={getAssetMotion(asset, snapshot.assets[asset.id].change, snapshot.assets[asset.id].volatility)}
            selected={asset.id === selectedAssetId}
            onSelect={onSelectAsset}
          />
        ))}

        {visibleEventId === activeEvent?.id && activeEvent && (
          <div className="tm-event-bulletin" key={activeEvent.id} role="status">
            <span>{formatReplayDate(activeEvent.date, true)}</span>
            <strong>{activeEvent.title}</strong>
            <p>{activeEvent.description}</p>
          </div>
        )}

        <StoryCaption phase={phase} activeEvent={activeEvent} phaseNumber={phaseNumber} />

        {selectedAsset && (
          <AssetDetail
            asset={selectedAsset}
            replay={replay}
            currentSnapshot={snapshot.assets[selectedAsset.id]}
            progress={progress}
            onClose={onCloseAsset}
          />
        )}

        <div className="tm-stage-legend" aria-label="Stage legend">
          <span><i className="tm-legend-dot tm-legend-risk" /> Node height = market move</span>
          <span><i className="tm-legend-ring" /> Node size = volatility</span>
        </div>
      </div>
    </section>
  );
}
