import { useEffect, useMemo, useState } from 'react';
import { ReactFlow, ReactFlowProvider, useReactFlow, type NodeMouseHandler } from '@xyflow/react';
import type { Company, EntitySelection, Narrative, NarrativeStage, NarrativeShift, Timeframe } from '../../types/market';
import { buildGraph } from '../../utils/graphLayout';
import { ChangesPanel } from '../changes/ChangesPanel';
import { TimelineControls } from '../timeline/TimelineControls';
import { CompanyNode } from './CompanyNode';
import { NarrativeNode } from './NarrativeNode';
import { SecondaryNarrativeNode } from './SecondaryNarrativeNode';

const nodeTypes = {
  narrative: NarrativeNode,
  company: CompanyNode,
  secondaryNarrative: SecondaryNarrativeNode,
};

const stageOrder: NarrativeStage[] = ['Emerging', 'Growing', 'Consensus', 'Crowded', 'Fading'];

interface NarrativeGraphProps {
  narratives: Narrative[];
  activeNarrativeId: string | null;
  narrativesById: Map<string, Narrative>;
  companiesByTicker: Map<string, Company>;
  selectedEntity: EntitySelection | null;
  timeframe: Timeframe;
  onTimeframeChange: (timeframe: Timeframe) => void;
  onSelectNarrative: (id: string) => void;
  onSelectCompany: (ticker: string) => void;
  shifts: NarrativeShift[];
  isChangesOpen: boolean;
  onToggleChanges: () => void;
  onResetMap: () => void;
}

interface GraphCanvasProps extends NarrativeGraphProps {}

function GraphCanvas({
  narratives,
  activeNarrativeId,
  narrativesById,
  companiesByTicker,
  selectedEntity,
  timeframe,
  onTimeframeChange,
  onSelectNarrative,
  onSelectCompany,
  shifts,
  isChangesOpen,
  onToggleChanges,
  onResetMap,
}: GraphCanvasProps) {
  const { fitView, zoomIn, zoomOut } = useReactFlow();
  const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null);

  const graph = useMemo(() => buildGraph({
    narratives,
    activeNarrativeId,
    narrativesById,
    companiesByTicker,
    selectedEntity,
    timeframe,
    hoveredNodeId,
    onSelectNarrative,
    onSelectCompany,
    onHoverNode: setHoveredNodeId,
    onClearHover: () => setHoveredNodeId(null),
  }), [narratives, activeNarrativeId, narrativesById, companiesByTicker, selectedEntity, timeframe, hoveredNodeId, onSelectNarrative, onSelectCompany]);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      fitView({ padding: 0.16, duration: 360, maxZoom: 1.05 });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [activeNarrativeId, selectedEntity?.type, selectedEntity?.id, timeframe, fitView]);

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
          <span className="eyebrow">The market map</span>
          <h1>Market Narrative Pulse</h1>
          <p>{selectedEntity ? 'Focused signal · connected relationships are emphasized' : 'Narrative intelligence across public markets'}</p>
        </div>
        <div className="canvas-actions">
          <button className="overview-trigger" type="button" onClick={onResetMap} disabled={!selectedEntity}>
            <span aria-hidden="true">↺</span> Overview
          </button>
          <button className={`changes-trigger ${isChangesOpen ? 'is-active' : ''}`} type="button" onClick={onToggleChanges} aria-expanded={isChangesOpen} aria-controls="changes-title">
            <span className="changes-icon" aria-hidden="true">↕</span>
            <span>What is moving the market?</span>
            <kbd>W</kbd>
          </button>
          <div className="graph-zoom-tools" role="group" aria-label="Graph controls">
            <button type="button" className="canvas-tool" onClick={() => zoomOut()} aria-label="Zoom out">−</button>
            <button type="button" className="canvas-tool canvas-tool-fit" onClick={() => fitView({ padding: 0.16, duration: 360, maxZoom: 1.05 })} aria-label="Fit graph to view">Fit</button>
            <button type="button" className="canvas-tool" onClick={() => zoomIn()} aria-label="Zoom in">+</button>
          </div>
        </div>
      </div>

      <div className="map-meta-row">
        <div className="map-status"><span className="live-marker" aria-hidden="true" /> <span>Live research surface</span><span className="map-status-detail">{narratives.length} narratives · {timeframe} snapshot</span></div>
        <div className="graph-legend" aria-label="Graph legend">
          <span><i className="legend-swatch legend-narrative" />Narrative signal</span>
          <span><i className="legend-swatch legend-company" />Connected company</span>
          <span><i className="legend-swatch legend-related" />Relationship</span>
        </div>
      </div>

      <div className="graph-stage">
        <div className="stage-axis" aria-label="Narrative lifecycle stages">
          {stageOrder.map((stage) => <span key={stage}>{stage}</span>)}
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
          minZoom={0.16}
          maxZoom={1.35}
          fitView
          defaultEdgeOptions={{ type: 'default' }}
          onPaneClick={() => setHoveredNodeId(null)}
          aria-label="Interactive narrative relationship graph"
        />
        <div className="graph-hint"><span className="pan-hint-icon" aria-hidden="true">✣</span> Stage position · drag to explore · scroll to zoom</div>
      </div>

      <TimelineControls timeframe={timeframe} onChange={onTimeframeChange} />
      {isChangesOpen && <ChangesPanel shifts={shifts} narrativesById={narrativesById} timeframe={timeframe} onSelect={onSelectNarrative} />}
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
