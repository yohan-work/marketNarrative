import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import type { Company, Narrative } from '../../types/market';

type SearchResult =
  | { type: 'narrative'; id: string; title: string; subtitle: string; meta: string }
  | { type: 'company'; id: string; title: string; subtitle: string; meta: string };

interface CommandPaletteProps {
  open: boolean;
  narratives: Narrative[];
  companies: Company[];
  onClose: () => void;
  onSelectNarrative: (id: string) => void;
  onSelectCompany: (ticker: string) => void;
}

function matchesResult(result: SearchResult, query: string) {
  if (!query) return true;
  const normalized = query.toLowerCase();
  return `${result.title} ${result.subtitle} ${result.meta}`.toLowerCase().includes(normalized);
}

export function CommandPalette({
  open,
  narratives,
  companies,
  onClose,
  onSelectNarrative,
  onSelectCompany,
}: CommandPaletteProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);

  const groups = useMemo(() => {
    const narrativeResults: SearchResult[] = narratives
      .filter((narrative) => matchesResult({ type: 'narrative', id: narrative.id, title: narrative.name, subtitle: narrative.category, meta: narrative.stage }, query))
      .slice(0, query ? 8 : 6)
      .map((narrative) => ({ type: 'narrative', id: narrative.id, title: narrative.name, subtitle: narrative.category, meta: `${narrative.stage} · ${narrative.strength}` }));
    const companyResults: SearchResult[] = companies
      .filter((company) => matchesResult({ type: 'company', id: company.ticker, title: company.ticker, subtitle: company.name, meta: company.sector }, query))
      .slice(0, query ? 8 : 6)
      .map((company) => ({ type: 'company', id: company.ticker, title: company.ticker, subtitle: company.name, meta: company.sector }));
    return [
      { label: 'Narratives', items: narrativeResults },
      { label: 'Companies', items: companyResults },
    ].filter((group) => group.items.length > 0);
  }, [companies, narratives, query]);

  const flatResults = useMemo(() => groups.flatMap((group) => group.items), [groups]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      window.requestAnimationFrame(() => inputRef.current?.focus());
    } else if (!open && dialog.open) {
      dialog.close();
    }
    if (open) {
      document.body.classList.add('palette-is-open');
    } else {
      document.body.classList.remove('palette-is-open');
    }
    return () => document.body.classList.remove('palette-is-open');
  }, [open]);

  useEffect(() => {
    if (!open) return;
    setQuery('');
    setActiveIndex(0);
  }, [open]);

  useEffect(() => {
    if (activeIndex >= flatResults.length) setActiveIndex(Math.max(0, flatResults.length - 1));
  }, [activeIndex, flatResults.length]);

  function selectResult(result: SearchResult | undefined) {
    if (!result) return;
    if (result.type === 'narrative') onSelectNarrative(result.id);
    else onSelectCompany(result.id);
    onClose();
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((current) => flatResults.length ? (current + 1) % flatResults.length : 0);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((current) => flatResults.length ? (current - 1 + flatResults.length) % flatResults.length : 0);
    } else if (event.key === 'Enter') {
      event.preventDefault();
      selectResult(flatResults[activeIndex]);
    } else if (event.key === 'Escape') {
      event.preventDefault();
      onClose();
    }
  }

  let resultOffset = 0;

  return (
    <dialog
      ref={dialogRef}
      className="command-dialog"
      onCancel={(event) => { event.preventDefault(); onClose(); }}
      onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}
      onKeyDown={handleKeyDown}
      aria-labelledby="command-palette-title"
    >
      <div className="command-panel">
        <div className="command-title-row">
          <span className="command-mark" aria-hidden="true">⌘</span>
          <span id="command-palette-title">Search market map</span>
          <kbd className="command-close-hint">esc</kbd>
        </div>
        <div className="command-input-wrap">
          <span className="search-glyph" aria-hidden="true" />
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => { setQuery(event.target.value); setActiveIndex(0); }}
            placeholder="Search company or narrative"
            aria-label="Search company or narrative"
            autoComplete="off"
            spellCheck={false}
          />
          <span className="command-input-hint">{flatResults.length} results</span>
        </div>

        <div className="command-results" role="listbox" aria-label="Search results">
          {groups.length > 0 ? groups.map((group) => {
            const groupItems = group.items.map((result) => {
              const index = resultOffset;
              resultOffset += 1;
              return { result, index };
            });
            return (
              <div className="command-group" key={group.label}>
                <div className="command-group-label">{group.label}</div>
                {groupItems.map(({ result, index }) => (
                  <button
                    className={`command-result ${activeIndex === index ? 'is-active' : ''}`}
                    type="button"
                    role="option"
                    aria-selected={activeIndex === index}
                    key={`${result.type}-${result.id}`}
                    onMouseEnter={() => setActiveIndex(index)}
                    onClick={() => selectResult(result)}
                  >
                    <span className={`result-type result-type-${result.type}`}>{result.type === 'narrative' ? 'N' : result.title.slice(0, 2)}</span>
                    <span className="result-copy"><strong>{result.title}</strong><small>{result.subtitle}</small></span>
                    <span className="result-meta">{result.meta}</span>
                    <span className="result-arrow" aria-hidden="true">↵</span>
                  </button>
                ))}
              </div>
            );
          }) : (
            <div className="command-empty">
              <strong>No matching signal</strong>
              <span>Try a ticker, company name, or narrative.</span>
            </div>
          )}
        </div>
        <div className="command-footer"><span><kbd>↑</kbd><kbd>↓</kbd> navigate</span><span><kbd>↵</kbd> open</span><span><kbd>esc</kbd> close</span></div>
      </div>
    </dialog>
  );
}
