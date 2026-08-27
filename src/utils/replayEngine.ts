import type {
  HistoricalEvent,
  HistoricalReplay,
  MarketSnapshot,
  ReplayAssetDefinition,
  ReplayAssetMotion,
  ReplayPhase,
} from '../types/market';

const DAY_MS = 24 * 60 * 60 * 1000;

function timestamp(date: string) {
  return Date.parse(`${date}T12:00:00Z`);
}

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

function lerp(from: number, to: number, amount: number) {
  return from + (to - from) * amount;
}

function toDateString(value: number) {
  return new Date(value).toISOString().slice(0, 10);
}

function timestampAtProgress(replay: HistoricalReplay, progress: number) {
  const start = timestamp(replay.startDate);
  const end = timestamp(replay.endDate);
  return lerp(start, end, clamp(progress, 0, 1));
}

export function getProgressForDate(replay: HistoricalReplay, date: string) {
  const start = timestamp(replay.startDate);
  const end = timestamp(replay.endDate);
  if (start === end) return 0;
  return clamp((timestamp(date) - start) / (end - start), 0, 1);
}

export function getDateAtProgress(replay: HistoricalReplay, progress: number) {
  return toDateString(timestampAtProgress(replay, progress));
}

export function getInterpolatedSnapshot(replay: HistoricalReplay, progress: number): MarketSnapshot {
  const snapshots = replay.snapshots;
  const target = timestampAtProgress(replay, progress);
  const nextIndex = snapshots.findIndex((item) => timestamp(item.date) >= target);

  if (nextIndex <= 0) return snapshots[0];
  if (nextIndex === -1) return snapshots[snapshots.length - 1];

  const previous = snapshots[nextIndex - 1];
  const next = snapshots[nextIndex];
  const range = timestamp(next.date) - timestamp(previous.date);
  const amount = range === 0 ? 1 : clamp((target - timestamp(previous.date)) / range, 0, 1);
  const assets = Object.fromEntries(
    Object.keys(previous.assets).map((id) => {
      const key = id as keyof MarketSnapshot['assets'];
      const from = previous.assets[key];
      const to = next.assets[key];
      return [key, {
        id: key,
        value: lerp(from.value, to.value, amount),
        change: lerp(from.change, to.change, amount),
        volatility: lerp(from.volatility, to.volatility, amount),
      }];
    }),
  ) as MarketSnapshot['assets'];

  return { date: toDateString(target), assets };
}

export function getCurrentPhase(replay: HistoricalReplay, progress: number): ReplayPhase {
  const date = timestamp(getDateAtProgress(replay, progress));
  const lastPhase = replay.phases[replay.phases.length - 1];
  return replay.phases.find((phase, index) => {
    const start = timestamp(phase.start);
    const end = timestamp(phase.end);
    return date >= start && (index === replay.phases.length - 1 || date < end || start === end);
  }) ?? lastPhase;
}

export function getActiveEvent(replay: HistoricalReplay, progress: number): HistoricalEvent | null {
  const currentDate = timestamp(getDateAtProgress(replay, progress));
  return replay.events.reduce<HistoricalEvent | null>((active, event) => (
    timestamp(event.date) <= currentDate ? event : active
  ), null);
}

export function getSnapshotIndex(replay: HistoricalReplay, progress: number) {
  const target = clamp(progress, 0, 1);
  let nearestIndex = 0;
  let nearestDistance = Number.POSITIVE_INFINITY;

  replay.snapshots.forEach((snapshot, index) => {
    const distance = Math.abs(getProgressForDate(replay, snapshot.date) - target);
    if (distance < nearestDistance) {
      nearestIndex = index;
      nearestDistance = distance;
    }
  });

  return nearestIndex;
}

export function getAssetMotion(asset: ReplayAssetDefinition, change: number, volatility: number): ReplayAssetMotion {
  const translateY = clamp(-change * asset.motionFactor, -58, 76);
  const directionalShift = asset.tone === 'risk'
    ? (change < 0 ? 1 : -1)
    : asset.tone === 'defensive'
      ? (change > 0 ? -1 : 1)
      : 0;
  const translateX = clamp(directionalShift * Math.min(Math.abs(change) * 0.42, 22), -22, 22);
  const scale = 1 + clamp(volatility / 100 * 0.24, 0, 0.38);

  return { translateX, translateY, scale };
}

export function formatReplayDate(date: string, includeYear = true) {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    ...(includeYear ? { year: 'numeric' } : {}),
    timeZone: 'UTC',
  }).format(timestamp(date));
}

export function formatEventDate(date: string) {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(timestamp(date)).toUpperCase().replace(',', ' ·');
}

export function formatSignedPercent(value: number) {
  const rounded = Math.abs(value) >= 100 ? Math.round(value) : Math.round(value * 10) / 10;
  return `${rounded > 0 ? '+' : ''}${rounded}%`;
}

export function formatPlainPercent(value: number) {
  const rounded = Math.abs(value) >= 100 ? Math.round(value) : Math.round(value * 10) / 10;
  return `${rounded}%`;
}

export function getReplayDuration(replay: HistoricalReplay) {
  const spanDays = Math.max((timestamp(replay.endDate) - timestamp(replay.startDate)) / DAY_MS, 1);
  return clamp(spanDays * 95, 15000, 24000);
}
