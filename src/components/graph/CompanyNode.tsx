import { Handle, Position, type NodeProps } from '@xyflow/react';
import type { MarketNode } from '../../types/market';

export function CompanyNode({ data }: NodeProps<MarketNode>) {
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
      aria-label={`${data.title}, ${data.subtitle}, relationship score ${data.connectionScore}`}
    >
      <Handle type="target" position={Position.Top} className="node-handle" />
      <div className="company-node-topline">
        <span className="company-ticker">{data.title}</span>
        <span className="company-cap">{data.marketCap}</span>
      </div>
      <span className="company-name">{data.subtitle}</span>
      <span className="company-sector">{data.sector}</span>
      <div className="company-connection">
        <span>Relationship</span>
        <b>{data.connectionScore}</b>
      </div>
      <Handle type="source" position={Position.Bottom} className="node-handle" />
    </div>
  );
}
