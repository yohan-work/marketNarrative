import type { NarrativeShift } from '../types/market';

export const narrativeShifts: NarrativeShift[] = [
  {
    narrativeId: 'data-center-power',
    direction: 'up',
    delta: 12,
    explanation: 'AI data center electricity demand is accelerating.',
    deltaByTimeframe: { '1D': 6, '1W': 12, '1M': 18, '3M': 26 },
  },
  {
    narrativeId: 'nuclear-energy',
    direction: 'up',
    delta: 9,
    explanation: 'Firm power is moving back into the infrastructure conversation.',
    deltaByTimeframe: { '1D': 4, '1W': 9, '1M': 14, '3M': 20 },
  },
  {
    narrativeId: 'defense-autonomy',
    direction: 'up',
    delta: 7,
    explanation: 'Autonomous systems are gaining procurement attention.',
    deltaByTimeframe: { '1D': 3, '1W': 7, '1M': 11, '3M': 16 },
  },
  {
    narrativeId: 'ai-compute',
    direction: 'up',
    delta: 6,
    explanation: 'Accelerator and HBM capacity remain the active bottleneck.',
    deltaByTimeframe: { '1D': 6, '1W': 10, '1M': 18, '3M': 30 },
  },
  {
    narrativeId: 'glp-1',
    direction: 'down',
    delta: -4,
    explanation: 'The theme is moving from discovery toward consensus.',
    deltaByTimeframe: { '1D': -1, '1W': -4, '1M': -7, '3M': -2 },
  },
  {
    narrativeId: 'digital-assets',
    direction: 'down',
    delta: -8,
    explanation: 'Liquidity-sensitive exposure is cooling after a crowded run.',
    deltaByTimeframe: { '1D': -3, '1W': -8, '1M': -11, '3M': -18 },
  },
];
