import { useCallback, useEffect, useRef } from 'react';
import { EMPIRE_NODE_MAP } from '../../data/empires';
import { EMPIRE_SOURCE_MAP } from '../../data/empiresSources';
import { useAppStore } from '../../store/useAppStore';
import type { EmpireNode, EmpireRoute, EvidenceLevel } from '../../types';
import './EmpiresDetail.css';

const EVIDENCE_LABELS: Record<EvidenceLevel, string> = {
  strong: 'Strong evidence', moderate: 'Moderate evidence', contested: 'Contested model',
};

export function EmpiresDetail() {
  const node = useAppStore((state) => state.selectedEmpireNode);
  const route = useAppStore((state) => state.selectedEmpireRoute);
  const open = useAppStore((state) => state.empireDetailOpen);
  const selectNode = useAppStore((state) => state.selectEmpireNode);
  const selectRoute = useAppStore((state) => state.selectEmpireRoute);
  const setOpen = useAppStore((state) => state.setEmpireDetailOpen);
  const returnFocusId = useAppStore((state) => state.empireReturnFocusId);
  const setReturnFocusId = useAppStore((state) => state.setEmpireReturnFocusId);
  const panelRef = useRef<HTMLElement>(null);

  const closePanel = useCallback(() => {
    const focusId = returnFocusId;
    selectNode(null);
    selectRoute(null);
    setOpen(false);
    setReturnFocusId(null);
    if (focusId) requestAnimationFrame(() => document.getElementById(focusId)?.focus());
  }, [returnFocusId, selectNode, selectRoute, setOpen, setReturnFocusId]);

  useEffect(() => {
    if (open && (node || route)) panelRef.current?.focus();
  }, [node, open, route]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      event.preventDefault();
      closePanel();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [closePanel, open]);

  if (!open || (!node && !route)) return null;

  return (
    <aside ref={panelRef} className="origins-detail empires-detail" aria-label="Empire evidence detail" aria-live="polite" tabIndex={-1}>
      <button className="origins-detail__close" onClick={closePanel} aria-label="Close empire evidence">
        <svg viewBox="0 0 20 20" aria-hidden="true"><path d="m5 5 10 10M15 5 5 15" /></svg>
      </button>
      {node ? <NodeEvidence node={node} /> : route ? <RouteEvidence route={route} /> : null}
    </aside>
  );
}

function NodeEvidence({ node }: { node: EmpireNode }) {
  return (
    <div className="origins-detail__content">
      <EvidenceHeader label={nodeKindLabel(node.kind)} title={node.name} period={`${formatYear(node.startYear)} — ${formatYear(node.endYear)}`} evidence={node.evidenceLevel} />
      <p className="origins-detail__lead">{node.summary}</p>
      <p className="origins-detail__body">{node.detail}</p>
      <Caution heading="What this point does not prove" text={node.caution} />
      <Sources refs={node.sourceRefs} />
    </div>
  );
}

function RouteEvidence({ route }: { route: EmpireRoute }) {
  const source = EMPIRE_NODE_MAP.get(route.source);
  const target = EMPIRE_NODE_MAP.get(route.target);
  return (
    <div className="origins-detail__content">
      <EvidenceHeader label={routeKindLabel(route.kind)} title={route.title} period={`${formatYear(route.startYear)} — ${formatYear(route.endYear)}`} evidence={route.evidenceLevel} />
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
  return <><div className="origins-detail__label">{label}</div><h2>{title}</h2><p className="origins-detail__period">{period}</p><span className={`origins-detail__evidence origins-detail__evidence--${evidence}`}>{EVIDENCE_LABELS[evidence]}</span></>;
}

function Caution({ heading, text }: { heading: string; text: string }) {
  return <section className="origins-detail__caution"><h3>{heading}</h3><p>{text}</p></section>;
}

function Sources({ refs }: { refs: string[] }) {
  return (
    <section className="origins-detail__sources">
      <h3>Research anchors</h3>
      {refs.map((ref) => {
        const source = EMPIRE_SOURCE_MAP.get(ref);
        if (!source) return null;
        return <a key={ref} href={source.url} target="_blank" rel="noreferrer"><span>{source.author} ({source.year})</span><span>{source.title}</span><small>{source.publisher}</small></a>;
      })}
    </section>
  );
}

function formatYear(year: number) { return year < 0 ? `${Math.abs(year)} BCE` : `${year} CE`; }

function nodeKindLabel(kind: EmpireNode['kind']) {
  return ({ imperial_core: 'Imperial core', frontier_zone: 'Frontier zone', trade_hub: 'Exchange hub', successor_center: 'Successor center', colonial_port: 'Colonial port', legacy_system: 'Modern system' })[kind];
}

function routeKindLabel(kind: EmpireRoute['kind']) {
  return ({ conquest: 'Conquest', administration: 'Administration', trade_exchange: 'Trade & exchange', religion_language: 'Religion & language', coerced_movement: 'Coerced movement', extraction: 'Extraction', successor_legacy: 'Succession & afterlife' })[kind];
}
