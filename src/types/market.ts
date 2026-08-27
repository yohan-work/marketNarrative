import type { Node } from '@xyflow/react';

export const narrativeStages = ['Emerging', 'Growing', 'Consensus', 'Crowded', 'Fading'] as const;
export type NarrativeStage = (typeof narrativeStages)[number];

export const narrativeCategories = ['AI', 'Energy', 'Healthcare', 'Finance', 'Defense'] as const;
export type NarrativeCategory = (typeof narrativeCategories)[number];

export interface NarrativeConnection {
  id: string;
  score: number;
}

export interface Narrative {
  id: string;
  name: string;
  category: NarrativeCategory;
  strength: number;
  momentum: number;
  stage: NarrativeStage;
  thesis: string;
  companies: string[];
  catalysts: string[];
  risks: string[];
  relatedNarratives: string[];
}

export interface Company {
  ticker: string;
  name: string;
  sector: string;
  marketCap: string;
  description: string;
  narratives: NarrativeConnection[];
  catalysts: string[];
  risks: string[];
  relatedCompanies: string[];
}

export interface NarrativeShift {
  narrativeId: string;
  direction: 'up' | 'down';
  delta: number;
  explanation: string;
}

export type EntitySelection =
  | { type: 'narrative'; id: string }
  | { type: 'company'; id: string };

export type GraphNodeKind = 'narrative' | 'company' | 'secondary';

export interface GraphNodeData extends Record<string, unknown> {
  kind: GraphNodeKind;
  title: string;
  subtitle?: string;
  strength?: number;
  stage?: NarrativeStage;
  marketCap?: string;
  sector?: string;
  connectionScore?: number;
  isSelected?: boolean;
  isDimmed?: boolean;
  onActivate?: () => void;
  onHover?: (isHovered: boolean) => void;
}

export type MarketNode = Node<GraphNodeData>;
