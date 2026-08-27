interface AppHeaderProps {
  onOpenSearch: () => void;
  onOpenInspector: () => void;
}

export function AppHeader({ onOpenSearch, onOpenInspector }: AppHeaderProps) {
  return (
    <header className="topbar">
      <div className="brand-lockup" aria-label="Market Narrative Research Workspace">
        <span className="brand-mark" aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
        <span className="brand-copy">
          <strong>MARKET NARRATIVE</strong>
          <small>Research Workspace</small>
        </span>
      </div>

      <button className="search-pill" type="button" onClick={onOpenSearch} aria-label="Search company or narrative">
        <span className="search-glyph" aria-hidden="true" />
        <span className="search-placeholder">Search company or narrative</span>
        <span className="search-shortcut"><kbd>⌘</kbd><kbd>K</kbd></span>
      </button>

      <div className="topbar-meta">
        <span className="updated-at">Updated Aug 27, 2026</span>
        <span className="dataset-status"><span className="status-dot" aria-hidden="true" />Sample Dataset</span>
        <button className="mobile-inspector-trigger" type="button" onClick={onOpenInspector} aria-label="Open detail inspector">
          <span className="inspector-glyph" aria-hidden="true" />
          <span>Details</span>
        </button>
      </div>
    </header>
  );
}

