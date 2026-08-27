import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { EventSelector } from './EventSelector';
import { ReplayExperience } from './ReplayExperience';
import { ReplayHeader } from './ReplayHeader';
import { historicalReplays, replayById } from '../../data/replay';
import {
  getActiveEvent,
  getCurrentPhase,
  getProgressForDate,
  getInterpolatedSnapshot,
  getReplayDuration,
  getSnapshotIndex,
} from '../../utils/replayEngine';
import type { ReplayAssetId } from '../../types/market';

type AppView = 'selector' | 'replay';
const initialReplayId = 'covid-2020';

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

export default function MarketTimeMachine() {
  const [view, setView] = useState<AppView>('selector');
  const [replayId, setReplayId] = useState(initialReplayId);
  const [progress, setProgress] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [selectedAssetId, setSelectedAssetId] = useState<ReplayAssetId | null>(null);
  const [visibleEventId, setVisibleEventId] = useState<string | null>(null);
  const progressRef = useRef(0);
  const animationFrameRef = useRef<number | null>(null);
  const previousFrameRef = useRef<number | null>(null);

  const activeReplay = replayById.get(replayId) ?? historicalReplays[0];
  const snapshot = useMemo(() => getInterpolatedSnapshot(activeReplay, progress), [activeReplay, progress]);
  const phase = useMemo(() => getCurrentPhase(activeReplay, progress), [activeReplay, progress]);
  const activeEvent = useMemo(() => getActiveEvent(activeReplay, progress), [activeReplay, progress]);

  useEffect(() => {
    progressRef.current = progress;
  }, [progress]);

  useEffect(() => {
    if (!isPlaying || view !== 'replay') {
      if (animationFrameRef.current !== null) cancelAnimationFrame(animationFrameRef.current);
      animationFrameRef.current = null;
      previousFrameRef.current = null;
      return undefined;
    }

    previousFrameRef.current = null;
    const duration = getReplayDuration(activeReplay);
    const tick = (now: number) => {
      const previous = previousFrameRef.current;
      previousFrameRef.current = now;
      const elapsed = previous === null ? 0 : now - previous;
      const nextProgress = progressRef.current + (elapsed * speed) / duration;

      if (nextProgress >= 1) {
        progressRef.current = 1;
        setProgress(1);
        setIsPlaying(false);
        animationFrameRef.current = null;
        return;
      }

      progressRef.current = nextProgress;
      setProgress(nextProgress);
      animationFrameRef.current = requestAnimationFrame(tick);
    };

    animationFrameRef.current = requestAnimationFrame(tick);
    return () => {
      if (animationFrameRef.current !== null) cancelAnimationFrame(animationFrameRef.current);
      animationFrameRef.current = null;
      previousFrameRef.current = null;
    };
  }, [activeReplay, isPlaying, speed, view]);

  useEffect(() => {
    if (view !== 'replay' || !activeEvent) {
      setVisibleEventId(null);
      return undefined;
    }

    setVisibleEventId(activeEvent.id);
    const timeout = window.setTimeout(() => setVisibleEventId(null), 3200);
    return () => window.clearTimeout(timeout);
  }, [activeEvent?.id, view]);

  const openReplay = useCallback((id: string) => {
    if (!replayById.has(id)) return;
    setReplayId(id);
    setView('replay');
    progressRef.current = 0;
    setProgress(0);
    setIsPlaying(false);
    setSelectedAssetId(null);
  }, []);

  const returnToSelector = useCallback(() => {
    setView('selector');
    setIsPlaying(false);
    progressRef.current = 0;
    setProgress(0);
    setSelectedAssetId(null);
  }, []);

  const toggleReplay = useCallback(() => {
    if (progressRef.current >= 1) {
      progressRef.current = 0;
      setProgress(0);
    }
    setIsPlaying((playing) => !playing);
  }, []);

  const restartReplay = useCallback(() => {
    progressRef.current = 0;
    setProgress(0);
    setIsPlaying(false);
    setSelectedAssetId(null);
  }, []);

  const seekReplay = useCallback((nextProgress: number) => {
    const clamped = clamp(nextProgress, 0, 1);
    progressRef.current = clamped;
    setProgress(clamped);
    setIsPlaying(false);
  }, []);

  const stepReplay = useCallback((direction: -1 | 1) => {
    const currentIndex = getSnapshotIndex(activeReplay, progressRef.current);
    const nextIndex = clamp(currentIndex + direction, 0, activeReplay.snapshots.length - 1);
    const nextProgress = getProgressForDate(activeReplay, activeReplay.snapshots[nextIndex].date);
    progressRef.current = nextProgress;
    setProgress(nextProgress);
    setIsPlaying(false);
  }, [activeReplay]);

  useEffect(() => {
    function handleKeyboard(event: KeyboardEvent) {
      const target = event.target as HTMLElement | null;
      const isTyping = target?.tagName === 'INPUT' || target?.tagName === 'TEXTAREA' || target?.tagName === 'SELECT' || target?.isContentEditable;
      const isInteractive = target?.tagName === 'BUTTON' || target?.tagName === 'A';

      if (event.key === 'Escape' && selectedAssetId) {
        setSelectedAssetId(null);
        return;
      }
      if (view !== 'replay' || isTyping || isInteractive) return;

      if (event.code === 'Space') {
        event.preventDefault();
        toggleReplay();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        stepReplay(-1);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        stepReplay(1);
      }
    }

    window.addEventListener('keydown', handleKeyboard);
    return () => window.removeEventListener('keydown', handleKeyboard);
  }, [selectedAssetId, stepReplay, toggleReplay, view]);

  return (
    <div className="tm-app" data-view={view} data-phase={view === 'replay' ? phase.tone : 'selector'}>
      <ReplayHeader
        view={view}
        activeReplay={activeReplay}
        replays={historicalReplays}
        onBack={returnToSelector}
        onSelectReplay={openReplay}
      />

      {view === 'selector' ? (
        <EventSelector replays={historicalReplays} selectedId={replayId} onSelect={openReplay} />
      ) : (
        <ReplayExperience
          replay={activeReplay}
          snapshot={snapshot}
          phase={phase}
          activeEvent={activeEvent}
          visibleEventId={visibleEventId}
          progress={progress}
          isPlaying={isPlaying}
          speed={speed}
          selectedAssetId={selectedAssetId}
          onSelectAsset={setSelectedAssetId}
          onCloseAsset={() => setSelectedAssetId(null)}
          onSeek={seekReplay}
          onRestart={restartReplay}
          onToggle={toggleReplay}
          onSpeedChange={setSpeed}
        />
      )}

      <footer className="tm-footer">
        <span>Mock historical snapshots · no live market feed</span>
        <span>{view === 'replay' ? 'Click an asset for detail' : 'Select a year to begin'}</span>
      </footer>
    </div>
  );
}
