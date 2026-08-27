import type { ReactNode } from 'react';
import type { Company, EntitySelection, Narrative } from '../../types/market';

interface InspectorProps {
  selectedEntity: EntitySelection;
  activeNarrative: Narrative;
  narrativesById: Map<string, Narrative>;
  companiesByTicker: Map<string, Company>;
  isOpen: boolean;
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
  onSelectNarrative,
  onSelectCompany,
}: {
  narrative: Narrative;
  narrativesById: Map<string, Narrative>;
  companiesByTicker: Map<string, Company>;
  onSelectNarrative: (id: string) => void;
  onSelectCompany: (ticker: string) => void;
}) {
  return (
    <>
      <div className="inspector-entity-kicker"><span className={`stage-dot ${stageClass(narrative.stage)}`} />{narrative.category} narrative</div>
      <div className="inspector-title-row">
        <h2>{narrative.name}</h2>
        <span className={`stage-badge ${stageClass(narrative.stage)}`}>{narrative.stage}</span>
      </div>

      <div className="strength-readout">
        <div>
          <span className="readout-label">Narrative Strength</span>
          <strong>{narrative.strength}<small>/ 100</small></strong>
        </div>
        <div className={`readout-momentum ${narrative.momentum >= 0 ? 'is-positive' : 'is-negative'}`}>
          <span className="readout-label">Momentum</span>
          <strong>{narrative.momentum >= 0 ? '+' : ''}{narrative.momentum}</strong>
        </div>
      </div>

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
                <span className="related-score">{related.strength}</span>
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
}: {
  company: Company;
  narrativesById: Map<string, Narrative>;
  companiesByTicker: Map<string, Company>;
  onSelectNarrative: (id: string) => void;
  onSelectCompany: (ticker: string) => void;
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
                <span className={`stage-dot ${stageClass(narrative.stage)}`} aria-hidden="true" />
                <span>{narrative.name}</span>
                <strong>{connection.score}</strong>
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
  onClose,
  onSelectNarrative,
  onSelectCompany,
}: InspectorProps) {
  const selectedNarrative = selectedEntity.type === 'narrative'
    ? narrativesById.get(selectedEntity.id) ?? activeNarrative
    : activeNarrative;
  const selectedCompany = selectedEntity.type === 'company' ? companiesByTicker.get(selectedEntity.id) : undefined;

  return (
    <aside className={`inspector-panel ${isOpen ? 'is-open' : ''}`} aria-label="Detail Inspector" aria-live="polite">
      <div className="inspector-header">
        <div>
          <span className="eyebrow">Detail inspector</span>
          <span className="inspector-context">{selectedEntity.type === 'company' ? 'Company view' : 'Narrative view'}</span>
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
          />
        ) : (
          <NarrativeInspector
            narrative={selectedNarrative}
            narrativesById={narrativesById}
            companiesByTicker={companiesByTicker}
            onSelectNarrative={onSelectNarrative}
            onSelectCompany={onSelectCompany}
          />
        )}
      </div>
    </aside>
  );
}
