import type { Narrative, NarrativeShift, NarrativeSnapshot, Timeframe } from '../types/market';

export const narrativeHistory: Record<string, Record<Timeframe, NarrativeSnapshot>> = {
  'ai-infrastructure': {
    '1D': { strength: 90, momentum: 3, stage: 'Growing' },
    '1W': { strength: 92, momentum: 8, stage: 'Growing' },
    '1M': { strength: 86, momentum: 14, stage: 'Consensus' },
    '3M': { strength: 76, momentum: 22, stage: 'Emerging' },
  },
  'ai-software': {
    '1D': { strength: 83, momentum: 2, stage: 'Growing' },
    '1W': { strength: 84, momentum: 5, stage: 'Growing' },
    '1M': { strength: 79, momentum: 9, stage: 'Growing' },
    '3M': { strength: 70, momentum: 14, stage: 'Emerging' },
  },
  'data-center-power': {
    '1D': { strength: 75, momentum: 5, stage: 'Emerging' },
    '1W': { strength: 78, momentum: 12, stage: 'Emerging' },
    '1M': { strength: 85, momentum: 18, stage: 'Growing' },
    '3M': { strength: 62, momentum: 25, stage: 'Emerging' },
  },
  'nuclear-energy': {
    '1D': { strength: 70, momentum: 3, stage: 'Emerging' },
    '1W': { strength: 74, momentum: 9, stage: 'Growing' },
    '1M': { strength: 82, momentum: 14, stage: 'Growing' },
    '3M': { strength: 56, momentum: 20, stage: 'Emerging' },
  },
  robotics: {
    '1D': { strength: 68, momentum: 1, stage: 'Growing' },
    '1W': { strength: 70, momentum: 4, stage: 'Growing' },
    '1M': { strength: 74, momentum: 8, stage: 'Consensus' },
    '3M': { strength: 61, momentum: 16, stage: 'Emerging' },
  },
  'defense-autonomy': {
    '1D': { strength: 63, momentum: 3, stage: 'Emerging' },
    '1W': { strength: 66, momentum: 7, stage: 'Emerging' },
    '1M': { strength: 70, momentum: 11, stage: 'Growing' },
    '3M': { strength: 55, momentum: 15, stage: 'Emerging' },
  },
  'glp-1': {
    '1D': { strength: 70, momentum: -1, stage: 'Consensus' },
    '1W': { strength: 68, momentum: -4, stage: 'Consensus' },
    '1M': { strength: 62, momentum: -7, stage: 'Crowded' },
    '3M': { strength: 78, momentum: 8, stage: 'Growing' },
  },
  'stablecoin-infrastructure': {
    '1D': { strength: 59, momentum: 1, stage: 'Emerging' },
    '1W': { strength: 61, momentum: 3, stage: 'Emerging' },
    '1M': { strength: 66, momentum: 7, stage: 'Growing' },
    '3M': { strength: 52, momentum: 12, stage: 'Emerging' },
  },
  'ai-compute': {
    '1D': { strength: 87, momentum: 6, stage: 'Growing' },
    '1W': { strength: 89, momentum: 10, stage: 'Growing' },
    '1M': { strength: 94, momentum: 18, stage: 'Consensus' },
    '3M': { strength: 84, momentum: 30, stage: 'Emerging' },
  },
  'semiconductor-equipment': {
    '1D': { strength: 74, momentum: 4, stage: 'Growing' },
    '1W': { strength: 76, momentum: 6, stage: 'Growing' },
    '1M': { strength: 81, momentum: 12, stage: 'Consensus' },
    '3M': { strength: 70, momentum: 20, stage: 'Emerging' },
  },
  networking: {
    '1D': { strength: 71, momentum: 2, stage: 'Growing' },
    '1W': { strength: 73, momentum: 5, stage: 'Growing' },
    '1M': { strength: 79, momentum: 10, stage: 'Consensus' },
    '3M': { strength: 67, momentum: 18, stage: 'Emerging' },
  },
  'autonomous-systems': {
    '1D': { strength: 56, momentum: 1, stage: 'Emerging' },
    '1W': { strength: 57, momentum: 2, stage: 'Emerging' },
    '1M': { strength: 61, momentum: 6, stage: 'Growing' },
    '3M': { strength: 49, momentum: 11, stage: 'Emerging' },
  },
  'healthcare-innovation': {
    '1D': { strength: 57, momentum: 0, stage: 'Consensus' },
    '1W': { strength: 58, momentum: 1, stage: 'Consensus' },
    '1M': { strength: 60, momentum: 4, stage: 'Growing' },
    '3M': { strength: 53, momentum: 7, stage: 'Emerging' },
  },
  cybersecurity: {
    '1D': { strength: 63, momentum: 1, stage: 'Consensus' },
    '1W': { strength: 64, momentum: 2, stage: 'Consensus' },
    '1M': { strength: 69, momentum: 6, stage: 'Growing' },
    '3M': { strength: 60, momentum: 12, stage: 'Emerging' },
  },
  'digital-assets': {
    '1D': { strength: 58, momentum: 2, stage: 'Emerging' },
    '1W': { strength: 55, momentum: 6, stage: 'Emerging' },
    '1M': { strength: 64, momentum: 10, stage: 'Growing' },
    '3M': { strength: 48, momentum: 16, stage: 'Emerging' },
  },
};

export function getNarrativeSnapshot(narrative: Narrative, timeframe: Timeframe): NarrativeSnapshot {
  return narrativeHistory[narrative.id]?.[timeframe] ?? {
    strength: narrative.strength,
    momentum: narrative.momentum,
    stage: narrative.stage,
  };
}

export function getShiftDelta(shift: NarrativeShift, timeframe: Timeframe) {
  return shift.deltaByTimeframe?.[timeframe] ?? shift.delta;
}
