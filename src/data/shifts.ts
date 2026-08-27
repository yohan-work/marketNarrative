import type { NarrativeShift } from '../types/market';

export const narrativeShifts: NarrativeShift[] = [
  { narrativeId: 'data-center-power', direction: 'up', delta: 12, explanation: 'AI data center electricity demand is accelerating.' },
  { narrativeId: 'nuclear-energy', direction: 'up', delta: 9, explanation: 'Firm power is moving back into the infrastructure conversation.' },
  { narrativeId: 'defense-autonomy', direction: 'up', delta: 7, explanation: 'Autonomous systems are gaining procurement attention.' },
  { narrativeId: 'ai-compute', direction: 'up', delta: 6, explanation: 'Accelerator and HBM capacity remain the active bottleneck.' },
  { narrativeId: 'glp-1', direction: 'down', delta: -4, explanation: 'The theme is moving from discovery toward consensus.' },
  { narrativeId: 'digital-assets', direction: 'down', delta: -8, explanation: 'Liquidity-sensitive exposure is cooling after a crowded run.' },
];
