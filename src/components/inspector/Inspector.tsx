import type { ReactNode } from 'react';
import { getNarrativeSnapshot } from '../../data/timeline';
import type { Company, EntitySelection, Narrative, Timeframe } from '../../types/market';

interface InspectorProps {
  selectedEntity: EntitySelection | null;
  activeNarrative: Narrative | null;
  narrativesById: Map<string, Narrative>;
  companiesByTicker: Map<string, Company>;
  isOpen: boolean;
  timeframe: Timeframe;
  onClose: () => void;
  onSelectNarrative: (id: string) => void;
  onSelectCompany: (ticker: string) => void;
}

function stageClass(stage: Narrative['stage']) {
  return `stage-${stage.toLowerCase()}`;
}

function InspectorSection({ title, children, className = '' }: { title: string; children: ReactNode; className?: string }) {
  return (
    <section className={`inspector-section ${className}`}>
      <div className="inspector-section-heading">
        <span>{title}</span>
        <span className="section-rule" aria-hidden="true" />
      </div>
      {children}
    </section>
  );
}

function BulletList({ items, tone }: { items: string[]; tone?: 'risk' | 'catalyst' }) {
  return (
    <ul className={`bullet-list ${tone === 'risk' ? 'bullet-list-risk' : ''}`}>
      {items.map((item) => <li key={item}>{item}</li>)}
    </ul>
  );
}

function NarrativeInspector({
  narrative,
  narrativesById,
  companiesByTicker,
  timeframe,
  onSelectNarrative,
  onSelectCompany,
}: {
  narrative: Narrative;
  narrativesById: Map<string, Narrative>;
  companiesByTicker: Map<string, Company>;
  timeframe: Timeframe;
  onSelectNarrative: (id: string) => void;
  onSelectCompany: (ticker: string) => void;
}) {
  const snapshot = getNarrativeSnapshot(narrative, timeframe);

  return (
    <>
      <div className="inspector-entity-kicker"><span className={`stage-dot ${stageClass(snapshot.stage)}`} />{narrative.category} narrative</div>
      <div className="inspector-title-row">
        <h2>{narrative.name}</h2>
        <span className={`stage-badge ${stageClass(snapshot.stage)}`}>{snapshot.stage}</span>
      </div>

      <div className="strength-readout">
        <div>
          <span className="readout-label">Narrative Strength</span>
          <strong>{snapshot.strength}<small>/ 100</small></strong>
        </div>
        <div className={`readout-momentum ${snapshot.momentum >= 0 ? 'is-positive' : 'is-negative'}`}>
          <span className="readout-label">Momentum</span>
          <strong>{snapshot.momentum >= 0 ? '+' : ''}{snapshot.momentum}</strong>
        </div>
      </div>
      <p className="inspector-snapshot-note">{timeframe} snapshot · {narrative.companies.length} connected companies</p>

      <InspectorSection title="Thesis" className="inspector-section--thesis">
        <p className="inspector-copy">{narrative.thesis}</p>
      </InspectorSection>

      <InspectorSection title="Key companies" className="inspector-section--companies">
        <div className="inspector-company-list">
          {narrative.companies.map((ticker) => {
            const company = companiesByTicker.get(ticker);
            const score = company?.narratives.find((connection) => connection.id === narrative.id)?.score;
            if (!company) return null;
            return (
              <button type="button" className="inspector-company-row" key={ticker} onClick={() => onSelectCompany(ticker)}>
                <span className="mini-ticker">{ticker}</span>
                <span className="mini-company-name">{company.name}</span>
                <span className="mini-score">{score}</span>
                <span className="row-arrow" aria-hidden="true">→</span>
              </button>
            );
          })}
        </div>
      </InspectorSection>

      <div className="inspector-two-column">
        <InspectorSection title="Catalysts">
          <BulletList items={narrative.catalysts} tone="catalyst" />
        </InspectorSection>
        <InspectorSection title="Risks">
          <BulletList items={narrative.risks} tone="risk" />
        </InspectorSection>
      </div>

      <InspectorSection title="Related narratives" className="inspector-section-related">
        <div className="related-narrative-list">
          {narrative.relatedNarratives.map((relatedId) => {
            const related = narrativesById.get(relatedId);
            if (!related) return null;
            return (
              <button type="button" key={related.id} onClick={() => onSelectNarrative(related.id)}>
                <span>{related.name}</span>
                <span className="related-score">{getNarrativeSnapshot(related, timeframe).strength}</span>
                <span className="row-arrow" aria-hidden="true">↗</span>
              </button>
            );
          })}
        </div>
      </InspectorSection>
    </>
  );
}

function CompanyInspector({
  company,
  narrativesById,
  companiesByTicker,
  onSelectNarrative,
  onSelectCompany,
  timeframe,
}: {
  company: Company;
  narrativesById: Map<string, Narrative>;
  companiesByTicker: Map<string, Company>;
  onSelectNarrative: (id: string) => void;
  onSelectCompany: (ticker: string) => void;
  timeframe: Timeframe;
}) {
  return (
    <>
      <div className="company-inspector-identity">
        <span className="inspector-ticker">{company.ticker}</span>
        <div>
          <h2>{company.name}</h2>
          <p>{company.sector}</p>
        </div>
        <span className="company-cap-large">{company.marketCap}</span>
      </div>
      <p className="inspector-copy company-description">{company.description}</p>

      <InspectorSection title="Connected narratives" className="inspector-section--companies">
        <div className="connected-narratives">
          {company.narratives.map((connection) => {
            const narrative = narrativesById.get(connection.id);
            if (!narrative) return null;
            return (
              <button type="button" className="connected-narrative-row" key={connection.id} onClick={() => onSelectNarrative(narrative.id)}>
                <span className={`stage-dot ${stageClass(getNarrativeSnapshot(narrative, timeframe).stage)}`} aria-hidden="true" />
                <span>{narrative.name}</span>
                <strong>{getNarrativeSnapshot(narrative, timeframe).strength}</strong>
                <span className="row-arrow" aria-hidden="true">→</span>
              </button>
            );
          })}
        </div>
      </InspectorSection>

      <InspectorSection title="Narrative exposure" className="inspector-section-exposure">
        <div className="exposure-list">
          {company.narratives.map((connection) => {
            const narrative = narrativesById.get(connection.id);
            if (!narrative) return null;
            return (
              <div className="exposure-row" key={connection.id}>
                <div className="exposure-label"><span>{narrative.name}</span><b>{connection.score}</b></div>
                <div className="exposure-track"><span style={{ width: `${connection.score}%` }} /></div>
              </div>
            );
          })}
        </div>
      </InspectorSection>

      <div className="inspector-two-column">
        <InspectorSection title="Catalysts">
          <BulletList items={company.catalysts} tone="catalyst" />
        </InspectorSection>
        <InspectorSection title="Risks">
          <BulletList items={company.risks} tone="risk" />
        </InspectorSection>
      </div>

      <InspectorSection title="Related companies" className="inspector-section-related">
        <div className="related-company-list">
          {company.relatedCompanies.map((ticker) => {
            const related = companiesByTicker.get(ticker);
            if (!related) return null;
            return (
              <button type="button" key={ticker} onClick={() => onSelectCompany(ticker)}>
                <span className="mini-ticker">{related.ticker}</span>
                <span>{related.name}</span>
                <span className="row-arrow" aria-hidden="true">↗</span>
              </button>
            );
          })}
        </div>
      </InspectorSection>
    </>
  );
}

export function Inspector({
  selectedEntity,
  activeNarrative,
  narrativesById,
  companiesByTicker,
  isOpen,
  timeframe,
  onClose,
  onSelectNarrative,
  onSelectCompany,
}: InspectorProps) {
  const selectedNarrative = selectedEntity?.type === 'narrative'
    ? narrativesById.get(selectedEntity.id) ?? activeNarrative
    : activeNarrative;
  const selectedCompany = selectedEntity?.type === 'company' ? companiesByTicker.get(selectedEntity.id) : undefined;

  return (
    <aside className={`inspector-panel ${isOpen ? 'is-open' : ''}`} aria-label="Detail Inspector" aria-live="polite">
      <div className="inspector-header">
        <div>
          <span className="eyebrow">Detail inspector</span>
          <span className="inspector-context">{selectedEntity?.type === 'company' ? 'Company view' : selectedEntity ? 'Narrative view' : 'Select a signal to inspect'}</span>
        </div>
        <button className="inspector-close" type="button" onClick={onClose} aria-label="Close detail inspector">×</button>
      </div>

      <div className="inspector-body">
        {selectedCompany ? (
          <CompanyInspector
            company={selectedCompany}
            narrativesById={narrativesById}
            companiesByTicker={companiesByTicker}
            onSelectNarrative={onSelectNarrative}
            onSelectCompany={onSelectCompany}
            timeframe={timeframe}
          />
        ) : selectedNarrative ? (
          <NarrativeInspector
            narrative={selectedNarrative}
            narrativesById={narrativesById}
            companiesByTicker={companiesByTicker}
            onSelectNarrative={onSelectNarrative}
            onSelectCompany={onSelectCompany}
            timeframe={timeframe}
          />
        ) : (
          <div className="inspector-empty">
            <span className="inspector-empty-mark" aria-hidden="true">◎</span>
            <h2>Inspect a signal</h2>
            <p>Select a Narrative or Company on the map to open its thesis, exposure, catalysts, and risks.</p>
          </div>
        )}
      </div>
    </aside>
  );
}
