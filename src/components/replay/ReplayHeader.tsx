import type { HistoricalReplay } from '../../types/market';

interface ReplayHeaderProps {
  view: 'selector' | 'replay';
  activeReplay: HistoricalReplay;
  replays: HistoricalReplay[];
  onBack: () => void;
  onSelectReplay: (id: string) => void;
}

export function ReplayHeader({ view, activeReplay, replays, onBack, onSelectReplay }: ReplayHeaderProps) {
  return (
    <header className="tm-masthead">
      <div className="tm-masthead-meta" aria-label="Edition information">
        <span>No. 01</span>
        <span>Historical market replay</span>
        <span>27 Aug 2026</span>
      </div>

      <div className="tm-masthead-main">
        {view === 'replay' ? (
          <button className="tm-wordmark-button" type="button" onClick={onBack} aria-label="Back to event selection">
            MARKET TIME MACHINE
          </button>
        ) : (
          <h1 className="tm-wordmark">MARKET TIME MACHINE</h1>
        )}

        {view === 'replay' ? (
          <div className="tm-masthead-current" aria-label={`Replaying ${activeReplay.title}`}>
            <span>Replaying</span>
            <strong>{activeReplay.shortTitle}</strong>
            <b>{activeReplay.year}</b>
          </div>
        ) : (
          <p className="tm-masthead-tagline">Replay the moments that changed the market.</p>
        )}
      </div>

      {view === 'replay' && (
        <nav className="tm-event-nav" aria-label="Historical events">
          <span className="tm-event-nav-label">Event</span>
          {replays.map((replay) => (
            <button
              className={replay.id === activeReplay.id ? 'is-active' : ''}
              key={replay.id}
              type="button"
              onClick={() => onSelectReplay(replay.id)}
              aria-current={replay.id === activeReplay.id ? 'page' : undefined}
            >
              <span>{replay.year}</span>
              <span>{replay.shortTitle}</span>
            </button>
          ))}
        </nav>
      )}

      <div className="tm-double-rule" aria-hidden="true" />
    </header>
  );
}
