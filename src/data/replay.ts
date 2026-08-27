import type {
  AssetSnapshotValues,
  HistoricalEvent,
  HistoricalReplay,
  MarketSnapshot,
  ReplayAssetDefinition,
  ReplayAssetId,
  ReplayPhase,
} from '../types/market';

export const replayAssets: ReplayAssetDefinition[] = [
  {
    id: 'sp500',
    label: 'S&P 500',
    shortLabel: 'S&P',
    tone: 'risk',
    position: { x: 23, y: 37 },
    motionFactor: 1.18,
    description: 'Broad US equities, used here as the market’s main risk gauge.',
  },
  {
    id: 'nasdaq',
    label: 'NASDAQ',
    shortLabel: 'NASDAQ',
    tone: 'risk',
    position: { x: 39, y: 21 },
    motionFactor: 1.32,
    description: 'Growth-heavy equities that tend to react first when risk appetite breaks.',
  },
  {
    id: 'gold',
    label: 'GOLD',
    shortLabel: 'GOLD',
    tone: 'defensive',
    position: { x: 72, y: 31 },
    motionFactor: 0.9,
    description: 'A traditional store of value that can still fall during a liquidity scramble.',
  },
  {
    id: 'oil',
    label: 'OIL',
    shortLabel: 'OIL',
    tone: 'risk',
    position: { x: 36, y: 70 },
    motionFactor: 1.02,
    description: 'A demand-sensitive commodity and a fast read on the shock’s breadth.',
  },
  {
    id: 'treasury',
    label: 'US TREASURY',
    shortLabel: 'TREASURY',
    tone: 'defensive',
    position: { x: 71, y: 65 },
    motionFactor: 0.72,
    description: 'A defensive destination for capital, except when forced selling takes over.',
  },
  {
    id: 'vix',
    label: 'VIX',
    shortLabel: 'VIX',
    tone: 'volatility',
    position: { x: 55, y: 11 },
    motionFactor: 0.16,
    description: 'Implied volatility — the market’s visible measure of fear.',
  },
  {
    id: 'usd',
    label: 'USD',
    shortLabel: 'USD',
    tone: 'currency',
    position: { x: 87, y: 50 },
    motionFactor: 0.62,
    description: 'The dollar’s relative strength as global capital looks for liquidity.',
  },
];

const assetDefaults: Record<ReplayAssetId, { value: number; change: number; volatility: number }> = {
  sp500: { value: 100, change: 0, volatility: 8 },
  nasdaq: { value: 100, change: 0, volatility: 9 },
  gold: { value: 100, change: 0, volatility: 8 },
  oil: { value: 100, change: 0, volatility: 11 },
  treasury: { value: 100, change: 0, volatility: 7 },
  vix: { value: 100, change: 0, volatility: 10 },
  usd: { value: 100, change: 0, volatility: 6 },
};

function point(change: number, volatility: number, value = 100 + change) {
  return { value, change, volatility };
}

function snapshot(date: string, values: AssetSnapshotValues): MarketSnapshot {
  const assets = replayAssets.reduce((result, asset) => {
    const value = values[asset.id] ?? assetDefaults[asset.id];
    result[asset.id] = { id: asset.id, ...value };
    return result;
  }, {} as MarketSnapshot['assets']);

  return { date, assets };
}

const covidSnapshots: MarketSnapshot[] = [
  snapshot('2020-02-19', {
    sp500: point(0, 10), nasdaq: point(0, 11), gold: point(0, 8), oil: point(0, 12),
    treasury: point(0, 7), vix: point(0, 10, 100), usd: point(0, 6),
  }),
  snapshot('2020-02-24', {
    sp500: point(-3.4, 18), nasdaq: point(-3.7, 20), gold: point(2.1, 14), oil: point(-10.5, 25),
    treasury: point(1.6, 12), vix: point(46, 34, 146), usd: point(0.7, 9),
  }),
  snapshot('2020-03-03', {
    sp500: point(-8.1, 29), nasdaq: point(-7.3, 31), gold: point(3.4, 19), oil: point(-16.2, 34),
    treasury: point(4.5, 18), vix: point(88, 49, 188), usd: point(1.4, 13),
  }),
  snapshot('2020-03-11', {
    sp500: point(-19.8, 47), nasdaq: point(-18.1, 49), gold: point(-2.2, 28), oil: point(-32.2, 58),
    treasury: point(7.5, 29), vix: point(175, 70, 275), usd: point(2.5, 19),
  }),
  snapshot('2020-03-16', {
    sp500: point(-29.5, 73), nasdaq: point(-30.1, 76), gold: point(-6.0, 45), oil: point(-52.0, 91),
    treasury: point(9.4, 55), vix: point(250, 98, 350), usd: point(4.0, 31),
  }),
  snapshot('2020-03-23', {
    sp500: point(-34.1, 68), nasdaq: point(-30.1, 70), gold: point(-4.0, 42), oil: point(-55.0, 89),
    treasury: point(6.3, 51), vix: point(268, 92, 368), usd: point(3.8, 28),
  }),
  snapshot('2020-04-06', {
    sp500: point(-21.3, 45), nasdaq: point(-17.6, 47), gold: point(5.0, 30), oil: point(-39.0, 62),
    treasury: point(4.5, 33), vix: point(170, 63, 270), usd: point(1.5, 19),
  }),
  snapshot('2020-04-30', {
    sp500: point(-13.5, 29), nasdaq: point(-10.1, 31), gold: point(12.0, 24), oil: point(-33.0, 44),
    treasury: point(2.0, 20), vix: point(90, 38, 190), usd: point(-0.6, 12),
  }),
];

const covidEvents: HistoricalEvent[] = [
  { id: 'covid-high', date: '2020-02-19', title: 'US equities reach a record high', description: 'The replay starts at the last calm close before the sell-off.', type: 'market' },
  { id: 'covid-selloff', date: '2020-02-24', title: 'Global sell-off accelerates', description: 'Risk appetite breaks across regions and asset classes.', type: 'shock' },
  { id: 'covid-cut', date: '2020-03-03', title: 'Fed announces an emergency rate cut', description: 'Policy responds, but liquidity is still moving toward the exit.', type: 'policy' },
  { id: 'covid-pandemic', date: '2020-03-11', title: 'WHO declares COVID-19 a pandemic', description: 'Global risk assets accelerate their decline.', type: 'shock' },
  { id: 'covid-monday', date: '2020-03-16', title: 'One of the largest single-day market declines', description: 'VIX expands as forced selling reaches its most visible point.', type: 'shock' },
  { id: 'covid-qe', date: '2020-03-23', title: 'Fed announces expanded asset purchases', description: 'The market finds a credible backstop. The direction begins to change.', type: 'policy', turningPoint: true },
  { id: 'covid-recovery', date: '2020-04-06', title: 'Risk assets begin recovering', description: 'The rebound starts before the headlines feel calm.', type: 'recovery' },
];

const covidPhases: ReplayPhase[] = [
  { id: 'calm', label: 'CALM', tone: 'calm', start: '2020-02-19', end: '2020-02-24', question: 'What broke first?', caption: 'Record highs still looked ordinary. The first fracture arrived in risk appetite.' },
  { id: 'shock', label: 'SHOCK', tone: 'shock', start: '2020-02-24', end: '2020-03-03', question: 'How fast did risk leave?', caption: 'Equities and oil move lower together. The market is no longer pricing a local disruption.' },
  { id: 'panic', label: 'PANIC', tone: 'panic', start: '2020-03-03', end: '2020-03-23', question: 'Where did capital hide?', caption: 'Volatility takes the high ground. Even defensive assets are tested by the scramble for cash.' },
  { id: 'intervention', label: 'INTERVENTION', tone: 'intervention', start: '2020-03-23', end: '2020-04-06', question: 'When did the recovery begin?', caption: 'A policy backstop changes the path. The shock is still visible, but the slope has turned.' },
  { id: 'recovery', label: 'RECOVERY', tone: 'recovery', start: '2020-04-06', end: '2020-04-30', question: 'Which assets recovered first?', caption: 'Gold and growth recover ahead of the headlines. VIX gives back its extreme reading.' },
];

const financialCrisisSnapshots: MarketSnapshot[] = [
  snapshot('2008-01-02', { sp500: point(0, 10), nasdaq: point(0, 11), gold: point(0, 9), oil: point(0, 12), treasury: point(0, 8), vix: point(0, 10, 100), usd: point(0, 7) }),
  snapshot('2008-03-17', { sp500: point(-12, 28), nasdaq: point(-15, 31), gold: point(7, 22), oil: point(5, 20), treasury: point(5, 18), vix: point(62, 43, 162), usd: point(2, 13) }),
  snapshot('2008-09-15', { sp500: point(-24, 54), nasdaq: point(-27, 58), gold: point(2, 37), oil: point(-18, 44), treasury: point(12, 32), vix: point(142, 76, 242), usd: point(9, 26) }),
  snapshot('2008-10-10', { sp500: point(-39, 77), nasdaq: point(-43, 82), gold: point(-1, 48), oil: point(-42, 73), treasury: point(18, 55), vix: point(225, 92, 325), usd: point(13, 36) }),
  snapshot('2008-12-16', { sp500: point(-45, 58), nasdaq: point(-49, 62), gold: point(8, 35), oil: point(-48, 59), treasury: point(20, 43), vix: point(180, 70, 280), usd: point(10, 28) }),
  snapshot('2009-03-09', { sp500: point(-51, 35), nasdaq: point(-54, 38), gold: point(14, 26), oil: point(-43, 36), treasury: point(16, 25), vix: point(120, 44, 220), usd: point(7, 18) }),
];

const financialCrisisEvents: HistoricalEvent[] = [
  { id: 'crisis-bear-stearns', date: '2008-03-17', title: 'Bear Stearns is rescued', description: 'The first major failure turns credit stress into a market-wide concern.', type: 'shock' },
  { id: 'crisis-lehman', date: '2008-09-15', title: 'Lehman Brothers files for bankruptcy', description: 'Counterparty fear spreads through every risk market.', type: 'shock' },
  { id: 'crisis-tarp', date: '2008-10-03', title: 'TARP is signed into law', description: 'The policy response arrives, but confidence remains fractured.', type: 'policy' },
  { id: 'crisis-fed', date: '2008-12-16', title: 'Fed cuts rates to near zero', description: 'A new policy regime begins to form.', type: 'policy', turningPoint: true },
  { id: 'crisis-bottom', date: '2009-03-09', title: 'Equities reach the cycle low', description: 'The long recovery starts from a market still carrying deep losses.', type: 'recovery' },
];

const financialCrisisPhases: ReplayPhase[] = [
  { id: 'calm', label: 'CALM', tone: 'calm', start: '2008-01-02', end: '2008-03-17', question: 'What broke first?', caption: 'Credit stress is still mostly invisible in the broad market.' },
  { id: 'shock', label: 'SHOCK', tone: 'shock', start: '2008-03-17', end: '2008-09-15', question: 'How did credit spread?', caption: 'A single rescue is read as evidence of a deeper system problem.' },
  { id: 'panic', label: 'PANIC', tone: 'panic', start: '2008-09-15', end: '2008-10-03', question: 'Where did capital hide?', caption: 'Leverage unwinds. Treasury demand rises while equities and oil fall.' },
  { id: 'intervention', label: 'INTERVENTION', tone: 'intervention', start: '2008-10-03', end: '2008-12-16', question: 'Can policy stop the slide?', caption: 'The response is large, but the market needs time to trust it.' },
  { id: 'recovery', label: 'RECOVERY', tone: 'recovery', start: '2008-12-16', end: '2009-03-09', question: 'What takes longest to heal?', caption: 'This is a slow recovery — the opposite shape of 2020.' },
];

const rateShockSnapshots: MarketSnapshot[] = [
  snapshot('2022-01-03', { sp500: point(0, 9), nasdaq: point(0, 10), gold: point(0, 8), oil: point(0, 12), treasury: point(0, 9), vix: point(0, 10, 100), usd: point(0, 7) }),
  snapshot('2022-03-16', { sp500: point(-10, 25), nasdaq: point(-16, 32), gold: point(9, 22), oil: point(27, 34), treasury: point(-6, 24), vix: point(31, 31, 131), usd: point(4, 14) }),
  snapshot('2022-06-15', { sp500: point(-22, 45), nasdaq: point(-32, 55), gold: point(1, 30), oil: point(35, 43), treasury: point(-13, 42), vix: point(58, 52, 158), usd: point(8, 22) }),
  snapshot('2022-09-21', { sp500: point(-24, 42), nasdaq: point(-34, 50), gold: point(-8, 31), oil: point(4, 36), treasury: point(-18, 49), vix: point(65, 55, 165), usd: point(14, 29) }),
  snapshot('2022-11-02', { sp500: point(-19, 34), nasdaq: point(-30, 40), gold: point(-3, 25), oil: point(9, 28), treasury: point(-16, 41), vix: point(48, 43, 148), usd: point(16, 22) }),
];

const rateShockEvents: HistoricalEvent[] = [
  { id: 'rates-inflation', date: '2022-01-03', title: 'Inflation becomes the market’s first variable', description: 'Growth expectations meet a rapidly changing rate path.', type: 'market' },
  { id: 'rates-first-hike', date: '2022-03-16', title: 'Fed begins the hiking cycle', description: 'Policy moves from support to restraint.', type: 'policy' },
  { id: 'rates-half-point', date: '2022-06-15', title: 'A 75 basis-point hike resets the path', description: 'The cost of capital reaches growth assets first.', type: 'policy' },
  { id: 'rates-dollar', date: '2022-09-21', title: 'Dollar strength compounds the pressure', description: 'USD rises as the rest of the map absorbs tighter conditions.', type: 'shock', turningPoint: true },
  { id: 'rates-stabilize', date: '2022-11-02', title: 'Growth stocks begin to stabilize', description: 'The drawdown slows, even as rates stay restrictive.', type: 'recovery' },
];

const rateShockPhases: ReplayPhase[] = [
  { id: 'calm', label: 'CALM', tone: 'calm', start: '2022-01-03', end: '2022-03-16', question: 'What changed?', caption: 'The market starts with a valuation problem before it becomes a price problem.' },
  { id: 'shock', label: 'SHOCK', tone: 'shock', start: '2022-03-16', end: '2022-06-15', question: 'Where did duration hurt?', caption: 'NASDAQ and Treasury move lower together as rates reprice.' },
  { id: 'panic', label: 'PANIC', tone: 'panic', start: '2022-06-15', end: '2022-09-21', question: 'Who found a bid?', caption: 'Energy holds its ground while growth and duration carry the stress.' },
  { id: 'intervention', label: 'INTERVENTION', tone: 'intervention', start: '2022-09-21', end: '2022-11-02', question: 'When did the pressure ease?', caption: 'The dollar’s run begins to lose momentum.' },
  { id: 'recovery', label: 'RECOVERY', tone: 'recovery', start: '2022-11-02', end: '2022-11-02', question: 'Which assets recover first?', caption: 'The first recovery is a change in slope, not a return to the old regime.' },
];

const aiBoomSnapshots: MarketSnapshot[] = [
  snapshot('2023-01-03', { sp500: point(0, 9), nasdaq: point(0, 10), gold: point(0, 8), oil: point(0, 10), treasury: point(0, 8), vix: point(0, 9, 100), usd: point(0, 7) }),
  snapshot('2023-02-15', { sp500: point(7, 16), nasdaq: point(10, 20), gold: point(2, 12), oil: point(-4, 17), treasury: point(-2, 15), vix: point(-12, 17, 88), usd: point(1, 10) }),
  snapshot('2023-05-25', { sp500: point(9, 18), nasdaq: point(25, 34), gold: point(7, 18), oil: point(-12, 21), treasury: point(-6, 23), vix: point(-24, 24, 76), usd: point(-2, 11) }),
  snapshot('2023-08-24', { sp500: point(16, 22), nasdaq: point(39, 41), gold: point(8, 21), oil: point(4, 27), treasury: point(-11, 29), vix: point(-17, 31, 83), usd: point(1, 14) }),
  snapshot('2023-12-29', { sp500: point(22, 15), nasdaq: point(44, 27), gold: point(12, 16), oil: point(-2, 18), treasury: point(-4, 20), vix: point(-28, 19, 72), usd: point(-1, 10) }),
];

const aiBoomEvents: HistoricalEvent[] = [
  { id: 'ai-chatgpt', date: '2023-01-03', title: 'ChatGPT adoption changes the conversation', description: 'A new software interface makes AI demand legible to the market.', type: 'market' },
  { id: 'ai-earnings', date: '2023-02-15', title: 'NVIDIA earnings reset the demand curve', description: 'The semiconductor complex becomes the first visible market leader.', type: 'market' },
  { id: 'ai-infrastructure', date: '2023-05-25', title: 'AI infrastructure demand accelerates', description: 'NASDAQ pulls away as the theme becomes investable at scale.', type: 'market', turningPoint: true },
  { id: 'ai-leadership', date: '2023-08-24', title: 'Semiconductor leadership broadens', description: 'The narrative moves from one company to an infrastructure chain.', type: 'recovery' },
  { id: 'ai-year-end', date: '2023-12-29', title: 'Growth closes the year in front', description: 'A positive regime replay ends with volatility compressed.', type: 'recovery' },
];

const aiBoomPhases: ReplayPhase[] = [
  { id: 'calm', label: 'CALM', tone: 'calm', start: '2023-01-03', end: '2023-02-15', question: 'What was the first signal?', caption: 'The market is quiet before the narrative has a public price.' },
  { id: 'shock', label: 'SHOCK', tone: 'shock', start: '2023-02-15', end: '2023-05-25', question: 'Where did capital move?', caption: 'The move is positive, but concentrated. Leadership becomes visible.' },
  { id: 'panic', label: 'PANIC', tone: 'panic', start: '2023-05-25', end: '2023-08-24', question: 'Can one theme carry the tape?', caption: 'Volatility falls while the growth complex climbs — a different kind of imbalance.' },
  { id: 'intervention', label: 'INTERVENTION', tone: 'intervention', start: '2023-08-24', end: '2023-12-29', question: 'When did the story broaden?', caption: 'The market begins to price an ecosystem instead of a single headline.' },
  { id: 'recovery', label: 'RECOVERY', tone: 'recovery', start: '2023-12-29', end: '2023-12-29', question: 'Which assets led?', caption: 'NASDAQ leads the map; the regime closes with risk appetite intact.' },
];

export const historicalReplays: HistoricalReplay[] = [
  {
    id: 'covid-2020', title: 'COVID Crash', shortTitle: 'COVID', year: 2020,
    startDate: '2020-02-19', endDate: '2020-04-30', impact: 'Fast global liquidity shock',
    summary: 'A global liquidity shock triggered one of the fastest market drawdowns in history.',
    snapshots: covidSnapshots, events: covidEvents, phases: covidPhases,
  },
  {
    id: 'financial-crisis-2008', title: 'Financial Crisis', shortTitle: 'FINANCIAL CRISIS', year: 2008,
    startDate: '2008-01-02', endDate: '2009-03-09', impact: 'Systemic credit unwind',
    summary: 'Credit stress moved slowly at first, then pulled every risk asset into the same story.',
    snapshots: financialCrisisSnapshots, events: financialCrisisEvents, phases: financialCrisisPhases,
  },
  {
    id: 'rate-shock-2022', title: 'Rate Shock', shortTitle: 'RATE SHOCK', year: 2022,
    startDate: '2022-01-03', endDate: '2022-11-02', impact: 'Growth compression',
    summary: 'A tightening cycle repriced duration, pushed the dollar higher, and split growth from energy.',
    snapshots: rateShockSnapshots, events: rateShockEvents, phases: rateShockPhases,
  },
  {
    id: 'ai-boom-2023', title: 'AI Boom', shortTitle: 'AI BOOM', year: 2023,
    startDate: '2023-01-03', endDate: '2023-12-29', impact: 'Positive growth regime',
    summary: 'A new demand narrative pulled growth and semiconductors into a concentrated advance.',
    snapshots: aiBoomSnapshots, events: aiBoomEvents, phases: aiBoomPhases,
  },
];

export const replayById = new Map(historicalReplays.map((replay) => [replay.id, replay]));
