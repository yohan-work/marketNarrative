import { Handle, Position, type NodeProps } from '@xyflow/react';
import type { MarketNode } from '../../types/market';

export function NarrativeNode({ data }: NodeProps<MarketNode>) {
  return (
    <div
      className={`graph-node graph-node-narrative ${data.isSelected ? 'is-selected' : ''} ${data.isDimmed ? 'is-dimmed' : ''}`}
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
      aria-label={`${data.title}, strength ${data.strength}, ${data.stage}`}
    >
      <Handle type="target" position={Position.Top} className="node-handle" />
      <div className="node-overline">
        <span className="node-kind">Narrative</span>
        <span className="node-stage">{data.stage}</span>
      </div>
      <strong className="node-title">{data.title}</strong>
      <div className="node-stat-row">
        <span>Strength</span>
        <b>{data.strength}<small>/100</small></b>
      </div>
      <Handle type="source" position={Position.Bottom} className="node-handle" />
    </div>
  );
}
