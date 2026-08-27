import { useEffect, useMemo, useState } from 'react';
import { ReactFlow, ReactFlowProvider, useReactFlow, type NodeMouseHandler } from '@xyflow/react';
import type { Company, EntitySelection, Narrative } from '../../types/market';
import { buildGraph } from '../../utils/graphLayout';
import { ChangesPanel } from '../changes/ChangesPanel';
import { CompanyNode } from './CompanyNode';
import { NarrativeNode } from './NarrativeNode';
import { SecondaryNarrativeNode } from './SecondaryNarrativeNode';

const nodeTypes = {
  narrative: NarrativeNode,
  company: CompanyNode,
  secondaryNarrative: SecondaryNarrativeNode,
};

const stageOrder: Narrative['stage'][] = ['Emerging', 'Growing', 'Consensus', 'Crowded', 'Fading'];

interface NarrativeGraphProps {
  activeNarrative: Narrative;
  narrativesById: Map<string, Narrative>;
  companiesByTicker: Map<string, Company>;
  selectedEntity: EntitySelection;
  onSelectNarrative: (id: string) => void;
  onSelectCompany: (ticker: string) => void;
  shifts: import('../../types/market').NarrativeShift[];
  isChangesOpen: boolean;
  onToggleChanges: () => void;
}

function MomentumStrip({ narrative }: { narrative: Narrative }) {
  const currentIndex = stageOrder.indexOf(narrative.stage);
  return (
    <div className="momentum-strip" aria-label={`Narrative momentum stage: ${narrative.stage}`}>
      <div className="momentum-title">
        <span className="eyebrow">Narrative momentum</span>
        <strong>{narrative.name}</strong>
      </div>
      <div className="momentum-stages">
        {stageOrder.map((stage, index) => (
          <span className={`momentum-stage ${index === currentIndex ? 'is-current' : ''} ${index < currentIndex ? 'is-past' : ''}`} key={stage}>
            <span className="momentum-dot" aria-hidden="true" />
            <span>{stage}</span>
          </span>
        ))}
      </div>
      <span className={`momentum-delta ${narrative.momentum >= 0 ? 'is-positive' : 'is-negative'}`}>
        {narrative.momentum >= 0 ? '+' : ''}{narrative.momentum} <small>momentum</small>
      </span>
    </div>
  );
}

interface GraphCanvasProps extends NarrativeGraphProps {}

function GraphCanvas({
  activeNarrative,
  narrativesById,
  companiesByTicker,
  selectedEntity,
  onSelectNarrative,
  onSelectCompany,
  shifts,
  isChangesOpen,
  onToggleChanges,
}: GraphCanvasProps) {
  const { fitView, zoomIn, zoomOut } = useReactFlow();
  const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null);

  const graph = useMemo(() => buildGraph({
    activeNarrative,
    narrativesById,
    companiesByTicker,
    selectedEntity,
    hoveredNodeId,
    onSelectNarrative,
    onSelectCompany,
    onHoverNode: setHoveredNodeId,
    onClearHover: () => setHoveredNodeId(null),
  }), [activeNarrative, narrativesById, companiesByTicker, selectedEntity, hoveredNodeId, onSelectNarrative, onSelectCompany]);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      fitView({ padding: 0.2, duration: 240, maxZoom: 1.12 });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [activeNarrative.id, fitView]);

  const handleNodeClick: NodeMouseHandler = (_, node) => {
    if (node.id.startsWith('company:')) {
      onSelectCompany(node.id.replace('company:', ''));
    } else {
      onSelectNarrative(node.id.replace('narrative:', ''));
    }
  };

  return (
    <section className="canvas-panel" aria-label="Narrative graph">
      <div className="canvas-heading-row">
        <div className="canvas-heading">
          <span className="eyebrow">Spatial view / 01</span>
          <h2>Market graph</h2>
          <p>{activeNarrative.name} at the center · {activeNarrative.companies.length} connected companies</p>
        </div>
        <div className="canvas-actions">
          <button className={`changes-trigger ${isChangesOpen ? 'is-active' : ''}`} type="button" onClick={onToggleChanges} aria-expanded={isChangesOpen} aria-controls="changes-title">
            <span className="changes-icon" aria-hidden="true">↕</span>
            <span>What Changed</span>
            <kbd>W</kbd>
          </button>
          <div className="graph-zoom-tools" role="group" aria-label="Graph controls">
            <button type="button" className="canvas-tool" onClick={() => zoomOut()} aria-label="Zoom out">−</button>
            <button type="button" className="canvas-tool canvas-tool-fit" onClick={() => fitView({ padding: 0.2, duration: 240, maxZoom: 1.12 })} aria-label="Fit graph to view">Fit</button>
            <button type="button" className="canvas-tool" onClick={() => zoomIn()} aria-label="Zoom in">+</button>
          </div>
        </div>
        {isChangesOpen && <ChangesPanel shifts={shifts} narrativesById={narrativesById} onSelect={onSelectNarrative} />}
      </div>

      <MomentumStrip narrative={activeNarrative} />

      <div className="graph-stage">
        <div className="graph-legend" aria-label="Graph legend">
          <span><i className="legend-swatch legend-narrative" />Active narrative</span>
          <span><i className="legend-swatch legend-company" />Company</span>
          <span><i className="legend-swatch legend-related" />Related narrative</span>
        </div>
        <ReactFlow
          nodes={graph.nodes}
          edges={graph.edges}
          nodeTypes={nodeTypes}
          onNodeClick={handleNodeClick}
          nodesConnectable={false}
          nodesDraggable={false}
          elementsSelectable
          panOnDrag
          panOnScroll
          zoomOnScroll
          zoomOnPinch
          minZoom={0.45}
          maxZoom={1.55}
          fitView
          defaultEdgeOptions={{ type: 'smoothstep' }}
          aria-label="Interactive narrative relationship graph"
        />
        <div className="graph-hint"><span className="pan-hint-icon" aria-hidden="true">✣</span> Drag canvas to explore · scroll to zoom</div>
      </div>
    </section>
  );
}

export function NarrativeGraph(props: NarrativeGraphProps) {
  return (
    <ReactFlowProvider>
      <GraphCanvas {...props} />
    </ReactFlowProvider>
  );
}
