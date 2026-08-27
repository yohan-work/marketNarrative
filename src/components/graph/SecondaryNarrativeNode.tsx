import { Handle, Position, type NodeProps } from '@xyflow/react';
import type { MarketNode } from '../../types/market';

export function SecondaryNarrativeNode({ data }: NodeProps<MarketNode>) {
  return (
    <div
      className={`graph-node graph-node-secondary ${data.isSelected ? 'is-selected' : ''} ${data.isDimmed ? 'is-dimmed' : ''}`}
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
      aria-label={`${data.title}, related narrative, strength ${data.strength}`}
    >
      <Handle type="target" position={Position.Bottom} className="node-handle" />
      <span className="secondary-node-label">Related narrative</span>
      <strong>{data.title}</strong>
      <span className="secondary-node-meta"><span className="stage-dot" /> {data.stage} <b>{data.strength}</b></span>
      <Handle type="source" position={Position.Bottom} className="node-handle" />
    </div>
  );
}
