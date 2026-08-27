import type { Edge, Node } from '@xyflow/react';
import { getNarrativeSnapshot } from '../data/timeline';
import type { Company, EntitySelection, GraphNodeData, MarketNode, Narrative, NarrativeCategory, NarrativeStage, Timeframe } from '../types/market';

interface GraphLayoutInput {
  narratives: Narrative[];
  activeNarrativeId: string | null;
  narrativesById: Map<string, Narrative>;
  companiesByTicker: Map<string, Company>;
  selectedEntity: EntitySelection | null;
  timeframe: Timeframe;
  hoveredNodeId: string | null;
  onSelectNarrative: (id: string) => void;
  onSelectCompany: (ticker: string) => void;
  onHoverNode: (id: string) => void;
  onClearHover: () => void;
}

interface GraphLayoutOutput {
  nodes: MarketNode[];
  edges: Edge[];
}

const stageX: Record<NarrativeStage, number> = {
  Emerging: 80,
  Growing: 460,
  Consensus: 840,
  Crowded: 1220,
  Fading: 1600,
};

const categoryY: Record<NarrativeCategory, number> = {
  AI: 130,
  Energy: 360,
  Healthcare: 590,
  Finance: 820,
  Defense: 1050,
};

const clusterOffsets: Record<number, Array<{ x: number; y: number }>> = {
  1: [{ x: 0, y: 0 }],
  2: [{ x: -96, y: 0 }, { x: 96, y: 0 }],
  3: [{ x: -96, y: -110 }, { x: 96, y: 0 }, { x: 0, y: 110 }],
  4: [{ x: -96, y: -110 }, { x: 96, y: -110 }, { x: -96, y: 110 }, { x: 96, y: 110 }],
  5: [{ x: -96, y: -110 }, { x: 96, y: -110 }, { x: 0, y: 0 }, { x: -96, y: 110 }, { x: 96, y: 110 }],
  6: [{ x: -96, y: -110 }, { x: 96, y: -110 }, { x: -96, y: 0 }, { x: 96, y: 0 }, { x: -96, y: 110 }, { x: 96, y: 110 }],
};
const companyOrbit = [
  { x: -145, y: -94 },
  { x: 145, y: -94 },
  { x: -160, y: 96 },
  { x: 160, y: 96 },
  { x: 0, y: 184 },
  { x: 0, y: -184 },
];
const canvasBounds = { width: 1760, height: 1240 };

function narrativeNodeId(id: string) {
  return `narrative:${id}`;
}

function companyNodeId(ticker: string) {
  return `company:${ticker}`;
}

function clamp(value: number, minimum: number, maximum: number) {
  return Math.min(Math.max(value, minimum), maximum);
}

function buildNarrativePositions(narratives: Narrative[], timeframe: Timeframe) {
  const groups = new Map<string, Narrative[]>();
  narratives.forEach((narrative) => {
    const snapshot = getNarrativeSnapshot(narrative, timeframe);
    const key = `${snapshot.stage}:${narrative.category}`;
    const group = groups.get(key) ?? [];
    group.push(narrative);
    groups.set(key, group);
  });

  const positions = new Map<string, { x: number; y: number }>();
  groups.forEach((group) => {
    group.sort((left, right) => getNarrativeSnapshot(right, timeframe).strength - getNarrativeSnapshot(left, timeframe).strength);
    group.forEach((narrative, index) => {
      const snapshot = getNarrativeSnapshot(narrative, timeframe);
      const offsets = clusterOffsets[group.length] ?? group.map((_, itemIndex) => ({
        x: itemIndex % 2 === 0 ? -96 : 96,
        y: (itemIndex - (group.length - 1) / 2) * 110,
      }));
      const offset = offsets[index] ?? { x: 0, y: 0 };
      positions.set(narrative.id, {
        x: stageX[snapshot.stage] + offset.x,
        y: categoryY[narrative.category] + offset.y,
      });
    });
  });
  return positions;
}

function connectedNarrativeIds(narrative: Narrative, narratives: Narrative[]) {
  const ids = new Set([narrative.id, ...narrative.relatedNarratives]);
  narratives.forEach((candidate) => {
    if (candidate.relatedNarratives.includes(narrative.id)) ids.add(candidate.id);
  });
  return ids;
}

function selectionFocusIds(input: GraphLayoutInput) {
  const focus = new Set<string>();
  if (!input.selectedEntity) {
    input.narratives.forEach((narrative) => focus.add(narrativeNodeId(narrative.id)));
    return focus;
  }

  if (input.selectedEntity.type === 'narrative') {
    const narrative = input.narrativesById.get(input.selectedEntity.id);
    if (!narrative) return focus;
    connectedNarrativeIds(narrative, input.narratives).forEach((id) => focus.add(narrativeNodeId(id)));
    narrative.companies.forEach((ticker) => focus.add(companyNodeId(ticker)));
    return focus;
  }

  const company = input.companiesByTicker.get(input.selectedEntity.id);
  if (!company) return focus;
  focus.add(companyNodeId(company.ticker));
  company.narratives.forEach((connection) => focus.add(narrativeNodeId(connection.id)));
  return focus;
}

function hoverFocusIds(input: GraphLayoutInput) {
  if (!input.hoveredNodeId) return selectionFocusIds(input);
  const focus = new Set([input.hoveredNodeId]);

  if (input.hoveredNodeId.startsWith('company:')) {
    const company = input.companiesByTicker.get(input.hoveredNodeId.replace('company:', ''));
    company?.narratives.forEach((connection) => focus.add(narrativeNodeId(connection.id)));
    company?.relatedCompanies.forEach((ticker) => focus.add(companyNodeId(ticker)));
    return focus;
  }

  const narrative = input.narrativesById.get(input.hoveredNodeId.replace('narrative:', ''));
  if (!narrative) return focus;
  connectedNarrativeIds(narrative, input.narratives).forEach((id) => focus.add(narrativeNodeId(id)));
  input.narratives.forEach((candidate) => {
    if (candidate.companies.some((ticker) => input.companiesByTicker.get(ticker)?.narratives.some((connection) => connection.id === narrative.id))) {
      candidate.companies.forEach((ticker) => focus.add(companyNodeId(ticker)));
    }
  });
  return focus;
}

function withState(data: GraphNodeData, nodeId: string, input: GraphLayoutInput, baseFocusIds: Set<string>, hoverIds: Set<string>): GraphNodeData {
  const selectedId = input.selectedEntity
    ? input.selectedEntity.type === 'narrative'
      ? narrativeNodeId(input.selectedEntity.id)
      : companyNodeId(input.selectedEntity.id)
    : null;
  const visibleIds = input.hoveredNodeId ? hoverIds : baseFocusIds;

  return {
    ...data,
    isSelected: selectedId === nodeId,
    isFocus: selectedId === nodeId || (!input.selectedEntity && data.kind === 'narrative' && (data.strength ?? 0) >= 84),
    isDimmed: !visibleIds.has(nodeId),
    onHover: (isHovered) => (isHovered ? input.onHoverNode(nodeId) : input.onClearHover()),
  };
}

function edgeState(source: string, target: string, input: GraphLayoutInput, baseFocusIds: Set<string>, hoverIds: Set<string>) {
  const visibleIds = input.hoveredNodeId ? hoverIds : baseFocusIds;
  const isHighlighted = input.hoveredNodeId
    ? hoverIds.has(source) && hoverIds.has(target)
    : input.selectedEntity
      ? visibleIds.has(source) && visibleIds.has(target)
      : false;
  return {
    stroke: isHighlighted ? 'var(--color-accent)' : 'var(--color-rule-2)',
    strokeWidth: isHighlighted ? 1.6 : 1,
    opacity: input.selectedEntity && !isHighlighted ? 0.18 : isHighlighted ? 0.86 : 0.48,
  };
}

export function buildGraph(input: GraphLayoutInput): GraphLayoutOutput {
  const { narratives, narrativesById, companiesByTicker, timeframe } = input;
  const nodes: MarketNode[] = [];
  const edges: Edge[] = [];
  const positions = buildNarrativePositions(narratives, timeframe);
  const baseFocusIds = selectionFocusIds(input);
  const hoverIds = hoverFocusIds(input);

  narratives.forEach((narrative) => {
    const snapshot = getNarrativeSnapshot(narrative, timeframe);
    const nodeId = narrativeNodeId(narrative.id);
    nodes.push({
      id: nodeId,
      type: 'narrative',
      position: positions.get(narrative.id) ?? { x: stageX[snapshot.stage], y: categoryY[narrative.category] },
      data: withState({
        kind: 'narrative',
        title: narrative.name,
        strength: snapshot.strength,
        momentum: snapshot.momentum,
        stage: snapshot.stage,
        connectionCount: narrative.companies.length,
        onActivate: () => input.onSelectNarrative(narrative.id),
      }, nodeId, input, baseFocusIds, hoverIds),
    });
  });

  const narrativeEdges = new Set<string>();
  narratives.forEach((narrative) => {
    narrative.relatedNarratives.forEach((relatedId) => {
      if (!narrativesById.has(relatedId)) return;
      const edgeKey = [narrative.id, relatedId].sort().join(':');
      if (narrativeEdges.has(edgeKey)) return;
      narrativeEdges.add(edgeKey);
      const source = narrativeNodeId(narrative.id);
      const target = narrativeNodeId(relatedId);
      const visual = edgeState(source, target, input, baseFocusIds, hoverIds);
      edges.push({
        id: `edge:narrative:${edgeKey}`,
        source,
        target,
        type: 'default',
        style: visual,
      });
    });
  });

  if (input.selectedEntity?.type === 'narrative') {
    const narrative = narrativesById.get(input.selectedEntity.id);
    if (narrative) {
      const anchor = positions.get(narrative.id) ?? { x: 570, y: 390 };
      narrative.companies.forEach((ticker, index) => {
        const company = companiesByTicker.get(ticker);
        if (!company) return;
        const nodeId = companyNodeId(company.ticker);
        const orbit = companyOrbit[index % companyOrbit.length];
        const position = {
          x: clamp(anchor.x + orbit.x, 12, canvasBounds.width - 180),
          y: clamp(anchor.y + orbit.y, 42, canvasBounds.height - 80),
        };
        const connection = company.narratives.find((item) => item.id === narrative.id);
        nodes.push({
          id: nodeId,
          type: 'company',
          position,
          data: withState({
            kind: 'company',
            title: company.ticker,
            subtitle: company.name,
            connectionScore: connection?.score,
            onActivate: () => input.onSelectCompany(company.ticker),
          }, nodeId, input, baseFocusIds, hoverIds),
        });
        const source = narrativeNodeId(narrative.id);
        const visual = edgeState(source, nodeId, input, baseFocusIds, hoverIds);
        edges.push({
          id: `edge:${narrative.id}:${company.ticker}`,
          source,
          target: nodeId,
          type: 'default',
          style: visual,
        });
      });
    }
  }

  if (input.selectedEntity?.type === 'company') {
    const company = companiesByTicker.get(input.selectedEntity.id);
    if (company) {
      const activeAnchor = input.activeNarrativeId ? positions.get(input.activeNarrativeId) : undefined;
      const position = {
        x: clamp(activeAnchor?.x ?? 570, 300, canvasBounds.width - 300),
        y: clamp((activeAnchor?.y ?? 390) + 58, 170, canvasBounds.height - 120),
      };
      const nodeId = companyNodeId(company.ticker);
      nodes.push({
        id: nodeId,
        type: 'company',
        position,
        data: withState({
          kind: 'company',
          title: company.ticker,
          subtitle: company.name,
          connectionCount: company.narratives.length,
          onActivate: () => input.onSelectCompany(company.ticker),
        }, nodeId, input, baseFocusIds, hoverIds),
      });
      company.narratives.forEach((connection) => {
        if (!narrativesById.has(connection.id)) return;
        const target = narrativeNodeId(connection.id);
        const visual = edgeState(nodeId, target, input, baseFocusIds, hoverIds);
        edges.push({
          id: `edge:${company.ticker}:${connection.id}`,
          source: nodeId,
          target,
          type: 'default',
          style: visual,
        });
      });
    }
  }

  return { nodes, edges };
}

export function getGraphNode(nodeId: string, nodes: Node<GraphNodeData>[]): Node<GraphNodeData> | undefined {
  return nodes.find((node) => node.id === nodeId);
}
