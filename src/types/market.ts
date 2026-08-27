import type { Node } from '@xyflow/react';

export const narrativeStages = ['Emerging', 'Growing', 'Consensus', 'Crowded', 'Fading'] as const;
export type NarrativeStage = (typeof narrativeStages)[number];

export const narrativeCategories = ['AI', 'Energy', 'Healthcare', 'Finance', 'Defense'] as const;
export type NarrativeCategory = (typeof narrativeCategories)[number];

export const timeframeOptions = ['1D', '1W', '1M', '3M'] as const;
export type Timeframe = (typeof timeframeOptions)[number];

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
  deltaByTimeframe?: Record<Timeframe, number>;
}

export interface NarrativeSnapshot {
  strength: number;
  momentum: number;
  stage: NarrativeStage;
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
  momentum?: number;
  stage?: NarrativeStage;
  marketCap?: string;
  sector?: string;
  connectionScore?: number;
  connectionCount?: number;
  isSelected?: boolean;
  isDimmed?: boolean;
  isFocus?: boolean;
  onActivate?: () => void;
  onHover?: (isHovered: boolean) => void;
}

export type MarketNode = Node<GraphNodeData>;

export const replayAssetIds = ['sp500', 'nasdaq', 'gold', 'oil', 'treasury', 'vix', 'usd'] as const;
export type ReplayAssetId = (typeof replayAssetIds)[number];

export type ReplayAssetTone = 'risk' | 'defensive' | 'volatility' | 'currency';

export interface ReplayAssetDefinition {
  id: ReplayAssetId;
  label: string;
  shortLabel: string;
  tone: ReplayAssetTone;
  position: { x: number; y: number };
  motionFactor: number;
  description: string;
}

export interface AssetSnapshot {
  id: ReplayAssetId;
  value: number;
  change: number;
  volatility: number;
}

export type AssetSnapshotValues = Partial<Record<ReplayAssetId, Omit<AssetSnapshot, 'id'>>>;

export interface MarketSnapshot {
  date: string;
  assets: Record<ReplayAssetId, AssetSnapshot>;
}

export type HistoricalEventType = 'market' | 'shock' | 'policy' | 'recovery';

export interface HistoricalEvent {
  id: string;
  date: string;
  title: string;
  description: string;
  type: HistoricalEventType;
  turningPoint?: boolean;
}

export type ReplayPhaseTone = 'calm' | 'shock' | 'panic' | 'intervention' | 'recovery';

export interface ReplayPhase {
  id: string;
  label: string;
  tone: ReplayPhaseTone;
  start: string;
  end: string;
  question: string;
  caption: string;
}

export interface HistoricalReplay {
  id: string;
  title: string;
  shortTitle: string;
  year: number;
  startDate: string;
  endDate: string;
  impact: string;
  summary: string;
  snapshots: MarketSnapshot[];
  events: HistoricalEvent[];
  phases: ReplayPhase[];
}

export interface ReplayAssetMotion {
  translateX: number;
  translateY: number;
  scale: number;
}
