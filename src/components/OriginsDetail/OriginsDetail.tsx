import { useEffect, useRef } from 'react';
import { ORIGINS_NODE_MAP } from '../../data/origins';
import { ORIGINS_SOURCE_MAP } from '../../data/originsSources';
import { useAppStore } from '../../store/useAppStore';
import type { AgricultureStatus, EvidenceLevel, OriginsNode, OriginsRoute } from '../../types';
import './OriginsDetail.css';

const EVIDENCE_LABELS: Record<EvidenceLevel, string> = {
  strong: 'Strong evidence',
  moderate: 'Moderate evidence',
  contested: 'Contested model',
};

const AGRICULTURE_LABELS: Record<AgricultureStatus, string> = {
  strong_independent_case: 'Strong independent case',
  regional_innovation: 'Regional innovation',
  mixed_local_and_introduced: 'Mixed local + introduced',
  connected_zone: 'Connected development zone',
  not_applicable: 'Not applicable',
};

export function OriginsDetail() {
  const node = useAppStore((state) => state.selectedOriginsNode);
  const route = useAppStore((state) => state.selectedOriginsRoute);
  const open = useAppStore((state) => state.originsDetailOpen);
  const selectNode = useAppStore((state) => state.selectOriginsNode);
  const selectRoute = useAppStore((state) => state.selectOriginsRoute);
  const setOpen = useAppStore((state) => state.setOriginsDetailOpen);
  const panelRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (open && (node || route)) panelRef.current?.focus();
  }, [node, open, route]);

  if (!open || (!node && !route)) return null;

  const close = () => {
    selectNode(null);
    selectRoute(null);
    setOpen(false);
  };

  return (
    <aside
      ref={panelRef}
      className="origins-detail"
      aria-label="Origins evidence detail"
      aria-live="polite"
      tabIndex={-1}
    >
      <button className="origins-detail__close" onClick={close} aria-label="Close origins evidence">
        <svg viewBox="0 0 20 20" aria-hidden="true"><path d="m5 5 10 10M15 5 5 15" /></svg>
      </button>
      {node ? <NodeEvidence node={node} /> : route ? <RouteEvidence route={route} /> : null}
    </aside>
  );
}

function NodeEvidence({ node }: { node: OriginsNode }) {
  return (
    <div className="origins-detail__content">
      <EvidenceHeader
        label={nodeKindLabel(node.kind)}
        title={node.name}
        period={`${formatDeepYear(node.startYear)} — ${formatDeepYear(node.endYear)}`}
        evidence={node.evidenceLevel}
      />
      {node.agricultureStatus && node.agricultureStatus !== 'not_applicable' && (
        <div className="origins-detail__agriculture">{AGRICULTURE_LABELS[node.agricultureStatus]}</div>
      )}
      <p className="origins-detail__lead">{node.summary}</p>
      <p className="origins-detail__body">{node.detail}</p>
      <Caution heading="What this point does not prove" text={node.caution} />
      <Sources refs={node.sourceRefs} />
    </div>
  );
}

function RouteEvidence({ route }: { route: OriginsRoute }) {
  const source = ORIGINS_NODE_MAP.get(route.source);
  const target = ORIGINS_NODE_MAP.get(route.target);
  return (
    <div className="origins-detail__content">
      <EvidenceHeader
        label={routeKindLabel(route.kind)}
        title={route.title}
        period={`${formatDeepYear(route.startYear)} — ${formatDeepYear(route.endYear)}`}
        evidence={route.evidenceLevel}
      />
      {source && target && (
        <div className="origins-detail__route">
          <span>{source.name}</span>
          <svg viewBox="0 0 28 12" aria-hidden="true">
            {route.bidirectional ? <path d="M2 3h22m0 0-4-2m4 2-4 2M26 9H4m0 0 4-2M4 9l4 2" /> : <path d="M2 6h23m0 0-5-4m5 4-5 4" />}
          </svg>
          <span>{target.name}</span>
        </div>
      )}
      <p className="origins-detail__lead">{route.summary}</p>
      <p className="origins-detail__body">{route.detail}</p>
      <Caution heading="What this line does not prove" text={route.caution} />
      <Sources refs={route.sourceRefs} />
    </div>
  );
}

function EvidenceHeader({ label, title, period, evidence }: { label: string; title: string; period: string; evidence: EvidenceLevel }) {
  return (
    <>
      <div className="origins-detail__label">{label}</div>
      <h2>{title}</h2>
      <p className="origins-detail__period">{period}</p>
      <span className={`origins-detail__evidence origins-detail__evidence--${evidence}`}>{EVIDENCE_LABELS[evidence]}</span>
    </>
  );
}

function Caution({ heading, text }: { heading: string; text: string }) {
  return (
    <section className="origins-detail__caution">
      <h3>{heading}</h3>
      <p>{text}</p>
    </section>
  );
}

function Sources({ refs }: { refs: string[] }) {
  return (
    <section className="origins-detail__sources">
      <h3>Research anchors</h3>
      {refs.map((ref) => {
        const source = ORIGINS_SOURCE_MAP.get(ref);
        if (!source) return null;
        return (
          <a key={ref} href={source.url} target="_blank" rel="noreferrer">
            <span>{source.author} ({source.year})</span>
            <span>{source.title}</span>
            <small>{source.publisher}</small>
          </a>
        );
      })}
    </section>
  );
}

function formatDeepYear(year: number) {
  const absolute = Math.abs(year);
  if (absolute >= 10000) return `${Math.round(absolute / 1000).toLocaleString()}k years ago`;
  return `${absolute.toLocaleString()} BCE`;
}

function nodeKindLabel(kind: OriginsNode['kind']) {
  return ({ fossil_site: 'Fossil evidence', contact_zone: 'Contact zone', population_hub: 'Population history', farming_center: 'Food production', urban_center: 'Urban formation', steppe_center: 'Steppe network' })[kind];
}

function routeKindLabel(kind: OriginsRoute['kind']) {
  return ({ sapiens_dispersal: 'Dispersal model', archaic_admixture: 'Archaic admixture', food_transition: 'Food-system exchange', population_interaction: 'Population interaction', language_model: 'Language dispersal model', urban_network: 'Urban exchange' })[kind];
}
