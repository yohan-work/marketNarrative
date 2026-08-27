export type AppView = 'pulse' | 'time-machine';

interface AppMenuProps {
  activeView: AppView;
  open: boolean;
  onToggle: () => void;
  onSelect: (view: AppView) => void;
}

export function AppMenu({ activeView, open, onToggle, onSelect }: AppMenuProps) {
  return (
    <div className={`app-menu${open ? ' is-open' : ''}`}>
      <button
        className="app-menu-trigger"
        type="button"
        aria-expanded={open}
        aria-controls="app-menu-panel"
        onClick={onToggle}
      >
        <span className="app-menu-icon" aria-hidden="true"><i /><i /><i /></span>
        <span>Menu</span>
      </button>

      {open && (
        <div className="app-menu-panel" id="app-menu-panel" role="menu" aria-label="Market Narrative views">
          <span className="app-menu-label">Switch workspace</span>
          <button
            className={`app-menu-item${activeView === 'pulse' ? ' is-active' : ''}`}
            type="button"
            role="menuitemradio"
            aria-checked={activeView === 'pulse'}
            onClick={() => onSelect('pulse')}
          >
            <span>Market Narrative Pulse</span>
            <small>Spatial research map</small>
          </button>
          <button
            className={`app-menu-item${activeView === 'time-machine' ? ' is-active' : ''}`}
            type="button"
            role="menuitemradio"
            aria-checked={activeView === 'time-machine'}
            onClick={() => onSelect('time-machine')}
          >
            <span>Market Time Machine</span>
            <small>Historical market replay</small>
          </button>
        </div>
      )}
    </div>
  );
}
