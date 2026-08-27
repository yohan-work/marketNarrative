import { Handle, Position, type NodeProps } from '@xyflow/react';
import type { MarketNode } from '../../types/market';

export function CompanyNode({ data }: NodeProps<MarketNode>) {
  const relationship = data.connectionScore === undefined
    ? `${data.connectionCount ?? 0} narratives`
    : `Exposure ${data.connectionScore}`;

  return (
    <div
      className={`graph-node graph-node-company ${data.isSelected ? 'is-selected' : ''} ${data.isDimmed ? 'is-dimmed' : ''}`}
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
      aria-label={`${data.title}, ${data.subtitle}, ${relationship}`}
    >
      <Handle type="target" position={Position.Top} className="node-handle" />
      <div className="company-node-topline">
        <span className="company-ticker">{data.title}</span>
        <span className="company-cap">Company</span>
      </div>
      <span className="company-name">{data.subtitle}</span>
      <div className="company-connection">
        <span>{data.connectionScore === undefined ? 'Connected' : 'Exposure'}</span>
        <b>{data.connectionScore ?? data.connectionCount}</b>
      </div>
      <Handle type="source" position={Position.Bottom} className="node-handle" />
    </div>
  );
}
