import type { Edge, Node } from '@xyflow/react';
import type { Company, EntitySelection, GraphNodeData, MarketNode, Narrative } from '../types/market';

interface GraphLayoutInput {
  activeNarrative: Narrative;
  narrativesById: Map<string, Narrative>;
  companiesByTicker: Map<string, Company>;
  selectedEntity: EntitySelection;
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

const companyPositions = [
  { x: 40, y: 230 },
  { x: 260, y: 92 },
  { x: 790, y: 92 },
  { x: 1010, y: 230 },
  { x: 790, y: 410 },
  { x: 260, y: 410 },
];

const relatedPositions = [
  { x: 130, y: 6 },
  { x: 420, y: 6 },
  { x: 710, y: 6 },
  { x: 970, y: 6 },
];

function isRelatedToHover(nodeId: string, hoveredNodeId: string | null, activeNarrative: Narrative, companyMap: Map<string, Company>): boolean {
  if (!hoveredNodeId) return true;
  if (hoveredNodeId === `narrative:${activeNarrative.id}`) return true;
  if (hoveredNodeId.startsWith('company:')) {
    const ticker = hoveredNodeId.replace('company:', '');
    const company = companyMap.get(ticker);
    if (!company) return false;
    return nodeId === hoveredNodeId
      || nodeId === `narrative:${activeNarrative.id}`
      || company.narratives.some((narrative) => nodeId === `narrative:${narrative.id}`);
  }
  return nodeId === hoveredNodeId || nodeId === `narrative:${activeNarrative.id}`;
}

function withState(data: GraphNodeData, nodeId: string, input: GraphLayoutInput): GraphNodeData {
  const selectedId = input.selectedEntity.type === 'narrative'
    ? `narrative:${input.selectedEntity.id}`
    : `company:${input.selectedEntity.id}`;

  return {
    ...data,
    isSelected: selectedId === nodeId,
    isDimmed: !isRelatedToHover(nodeId, input.hoveredNodeId, input.activeNarrative, input.companiesByTicker),
    onHover: (isHovered) => (isHovered ? input.onHoverNode(nodeId) : input.onClearHover()),
  };
}

function edgeStroke(source: string, target: string, input: GraphLayoutInput, activeId: string): string {
  if (!input.hoveredNodeId) return 'var(--color-rule-2)';
  if (input.hoveredNodeId === activeId) return 'var(--color-accent)';
  if (input.hoveredNodeId.startsWith('company:')) {
    const company = input.companiesByTicker.get(input.hoveredNodeId.replace('company:', ''));
    const connectedNarrativeIds = company?.narratives.map((narrative) => `narrative:${narrative.id}`) ?? [];
    return source === activeId && (target === input.hoveredNodeId || connectedNarrativeIds.includes(target))
      ? 'var(--color-accent)'
      : 'var(--color-rule)';
  }
  return source === input.hoveredNodeId || target === input.hoveredNodeId ? 'var(--color-accent)' : 'var(--color-rule)';
}

export function buildGraph(input: GraphLayoutInput): GraphLayoutOutput {
  const { activeNarrative, narrativesById, companiesByTicker } = input;
  const activeId = `narrative:${activeNarrative.id}`;
  const nodes: MarketNode[] = [];
  const edges: Edge[] = [];

  const activeNode: MarketNode = {
    id: activeId,
    type: 'narrative',
    position: { x: 500, y: 220 },
    data: withState({
      kind: 'narrative',
      title: activeNarrative.name,
      strength: activeNarrative.strength,
      stage: activeNarrative.stage,
      onActivate: () => input.onSelectNarrative(activeNarrative.id),
    }, activeId, input),
  };
  nodes.push(activeNode);

  activeNarrative.relatedNarratives.slice(0, 4).forEach((relatedId, index) => {
    const narrative = narrativesById.get(relatedId);
    if (!narrative) return;
    const nodeId = `narrative:${narrative.id}`;
    const position = relatedPositions[index];
    nodes.push({
      id: nodeId,
      type: 'secondaryNarrative',
      position,
      data: withState({
        kind: 'secondary',
        title: narrative.name,
        strength: narrative.strength,
        stage: narrative.stage,
        onActivate: () => input.onSelectNarrative(narrative.id),
      }, nodeId, input),
    });
    edges.push({
      id: `edge:${activeNarrative.id}:${relatedId}`,
      source: activeId,
      target: nodeId,
      type: 'smoothstep',
      style: {
        stroke: edgeStroke(activeId, nodeId, input, activeId),
        strokeWidth: 1,
      },
    });
  });

  activeNarrative.companies.forEach((ticker, index) => {
    const company = companiesByTicker.get(ticker);
    if (!company) return;
    const nodeId = `company:${ticker}`;
    const position = companyPositions[index % companyPositions.length];
    const connection = company.narratives.find((narrative) => narrative.id === activeNarrative.id);
    nodes.push({
      id: nodeId,
      type: 'company',
      position,
      data: withState({
        kind: 'company',
        title: company.ticker,
        subtitle: company.name,
        marketCap: company.marketCap,
        sector: company.sector,
        connectionScore: connection?.score,
        onActivate: () => input.onSelectCompany(company.ticker),
      }, nodeId, input),
    });
    edges.push({
      id: `edge:${activeNarrative.id}:${ticker}`,
      source: activeId,
      target: nodeId,
      type: 'smoothstep',
      style: {
        stroke: edgeStroke(activeId, nodeId, input, activeId),
        strokeWidth: 1.25,
      },
    });
  });

  return { nodes, edges };
}

export function getGraphNode(nodeId: string, nodes: Node<GraphNodeData>[]): Node<GraphNodeData> | undefined {
  return nodes.find((node) => node.id === nodeId);
}
