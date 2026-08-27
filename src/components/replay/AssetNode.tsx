import type { CSSProperties } from 'react';
import type { AssetSnapshot, ReplayAssetDefinition, ReplayAssetMotion } from '../../types/market';
import { formatSignedPercent } from '../../utils/replayEngine';

interface AssetNodeProps {
  asset: ReplayAssetDefinition;
  snapshot: AssetSnapshot;
  motion: ReplayAssetMotion;
  selected: boolean;
  onSelect: (id: AssetSnapshot['id']) => void;
}

function directionFor(change: number) {
  if (change > 0.4) return { className: 'is-up', symbol: '↑', label: 'rising' };
  if (change < -0.4) return { className: 'is-down', symbol: '↓', label: 'falling' };
  return { className: 'is-flat', symbol: '→', label: 'flat' };
}

export function AssetNode({ asset, snapshot, motion, selected, onSelect }: AssetNodeProps) {
  const direction = directionFor(snapshot.change);
  const style = {
    '--node-left': `${asset.position.x}%`,
    '--node-top': `${asset.position.y}%`,
    '--node-dx': `${motion.translateX}px`,
    '--node-dy': `${motion.translateY}px`,
    '--node-scale': motion.scale,
  } as CSSProperties;

  return (
    <button
      className={`tm-asset-node tm-asset-${asset.id} tm-tone-${asset.tone} ${direction.className} ${selected ? 'is-selected' : ''}`}
      type="button"
      style={style}
      onClick={() => onSelect(asset.id)}
      aria-pressed={selected}
      aria-label={`${asset.label}, ${formatSignedPercent(snapshot.change)}, ${direction.label}. Open asset detail.`}
      title={`${asset.label} · ${formatSignedPercent(snapshot.change)}`}
    >
      <span className="tm-asset-heading">
        <span>{asset.shortLabel}</span>
        <i aria-hidden="true">{direction.symbol}</i>
      </span>
      <strong>{formatSignedPercent(snapshot.change)}</strong>
      <span className="tm-asset-orb" aria-hidden="true" />
      <span className="tm-asset-volatility">vol {Math.round(snapshot.volatility)}</span>
    </button>
  );
}
