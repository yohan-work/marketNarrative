import { Handle, Position, type NodeProps } from '@xyflow/react';
import type { MarketNode } from '../../types/market';

export function NarrativeNode({ data }: NodeProps<MarketNode>) {
  const strength = data.strength ?? 0;
  const momentum = data.momentum ?? 0;
  const strengthClass = strength >= 85 ? 'is-large' : strength >= 70 ? 'is-medium' : 'is-small';
  const momentumClass = momentum >= 0 ? 'momentum-positive' : 'momentum-negative';
  const signedMomentum = `${momentum >= 0 ? '+' : ''}${momentum}`;

  return (
    <div
      className={`graph-node graph-node-narrative ${strengthClass} ${momentumClass} ${data.isFocus ? 'is-focus' : ''} ${data.isSelected ? 'is-selected' : ''} ${data.isDimmed ? 'is-dimmed' : ''}`}
      role="button"
      tabIndex={0}
      onClick={() => data.onActivate?.()}
      onMouseEnter={() => data.onHover?.(true)}
      onMouseLeave={() => data.onHover?.(false)}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          data.onActivate?.();
        }
      }}
      aria-label={`${data.title}, strength ${strength}, momentum ${signedMomentum}, ${data.stage}`}
    >
      <Handle type="target" position={Position.Top} className="node-handle" />
      <div className="node-overline">
        <span className="node-kind">{data.stage}</span>
        <span className="node-stage">{strength}</span>
      </div>
      <strong className="node-title">{data.title}</strong>
      <div className="node-stat-row">
        <span className="node-momentum"><b>{signedMomentum}</b> momentum</span>
        <span>{data.connectionCount ?? 0} links</span>
      </div>
      <Handle type="source" position={Position.Bottom} className="node-handle" />
    </div>
  );
}
