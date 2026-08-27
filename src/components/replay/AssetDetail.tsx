import type { HistoricalReplay, ReplayAssetDefinition, AssetSnapshot } from '../../types/market';
import { formatPlainPercent, formatReplayDate, formatSignedPercent } from '../../utils/replayEngine';

interface AssetDetailProps {
  asset: ReplayAssetDefinition;
  replay: HistoricalReplay;
  currentSnapshot: AssetSnapshot;
  progress: number;
  onClose: () => void;
}

function Sparkline({ replay, asset, progress, currentSnapshot }: Pick<AssetDetailProps, 'replay' | 'asset' | 'progress' | 'currentSnapshot'>) {
  const points = replay.snapshots.map((snapshot, index) => {
    const x = replay.snapshots.length === 1 ? 0 : (index / (replay.snapshots.length - 1)) * 240;
    const change = snapshot.assets[asset.id].change;
    return { x, change };
  });
  const min = Math.min(...points.map((point) => point.change));
  const max = Math.max(...points.map((point) => point.change));
  const range = max - min || 1;
  const toY = (change: number) => 46 - ((change - min) / range) * 38;
  const line = points.map((point) => `${point.x},${toY(point.change)}`).join(' ');
  const currentChange = currentSnapshot.change;
  const currentX = progress * 240;
  const currentY = toY(currentChange);

  return (
    <svg className="tm-sparkline" viewBox="0 0 240 54" role="img" aria-label={`${asset.label} change over the replay`}>
      <line className="tm-sparkline-axis" x1="0" y1={toY(0)} x2="240" y2={toY(0)} />
      <polyline className="tm-sparkline-line" points={line} />
      <circle className="tm-sparkline-current" cx={currentX} cy={currentY} r="3" />
    </svg>
  );
}

export function AssetDetail({ asset, replay, currentSnapshot, progress, onClose }: AssetDetailProps) {
  const low = replay.snapshots.reduce((lowest, snapshot) => (
    snapshot.assets[asset.id].change < lowest.assets[asset.id].change ? snapshot : lowest
  ));
  const high = replay.snapshots.reduce((highest, snapshot) => (
    snapshot.assets[asset.id].change > highest.assets[asset.id].change ? snapshot : highest
  ));

  return (
    <aside className="tm-asset-detail" aria-label={`${asset.label} detail`}>
      <div className="tm-detail-header">
        <div>
          <span className="tm-detail-label">Asset detail</span>
          <h3>{asset.label}</h3>
        </div>
        <button className="tm-close-button" type="button" onClick={onClose} aria-label="Close asset detail">×</button>
      </div>
      <p className="tm-detail-description">{asset.description}</p>
      <div className="tm-detail-readout">
        <strong>{formatSignedPercent(currentSnapshot.change)}</strong>
        <span>current replay move</span>
      </div>
      <Sparkline replay={replay} asset={asset} progress={progress} currentSnapshot={currentSnapshot} />
      <dl className="tm-detail-stats">
        <div>
          <dt>Start</dt>
          <dd>{formatReplayDate(replay.startDate, false)}</dd>
        </div>
        <div>
          <dt>Low point</dt>
          <dd>{formatSignedPercent(low.assets[asset.id].change)} <small>{formatReplayDate(low.date, false)}</small></dd>
        </div>
        <div>
          <dt>High point</dt>
          <dd>{formatSignedPercent(high.assets[asset.id].change)} <small>{formatReplayDate(high.date, false)}</small></dd>
        </div>
        <div>
          <dt>Range</dt>
          <dd>{formatPlainPercent(high.assets[asset.id].change - low.assets[asset.id].change)}</dd>
        </div>
      </dl>
      <span className="tm-detail-footnote">Derived from the mock snapshots in this replay.</span>
    </aside>
  );
}
