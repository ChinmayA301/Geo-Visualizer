import { useEffect, useState } from 'react';
import { EMPIRE_CHAPTERS, EMPIRE_NODE_MAP, EMPIRE_PHASES, EMPIRE_ROUTE_MAP } from '../../data/empires';
import { EMPIRE_SOURCE_MAP } from '../../data/empiresSources';
import { useAppStore } from '../../store/useAppStore';
import type { EmpirePhase, ImperialCycleStage } from '../../types';
import './EmpiresExplorer.css';

const PHASE_ICONS: Record<EmpirePhase, React.ReactNode> = {
  first_empires: <><path d="M5 20h14M7 20V9l5-5 5 5v11M10 12h4m-4 4h4" /><path d="M4 9h16" /></>,
  continental_empires: <><circle cx="12" cy="12" r="8" /><path d="M4 12h16M12 4c2 2.3 3 5 3 8s-1 5.7-3 8c-2-2.3-3-5-3-8s1-5.7 3-8Z" /></>,
  connected_worlds: <><circle cx="6" cy="13" r="2.5" /><circle cx="18" cy="7" r="2.5" /><path d="m8 12 7.5-4M7.5 15l8.8 3M18 9.5v6" /></>,
  oceanic_industrial: <><path d="M3 16c3-2 5-2 8 0s5 2 10 0M4 11h16l-3 5H7l-3-5Z" /><path d="M12 11V4m0 1 5 4h-5" /></>,
  modern_systems: <><circle cx="12" cy="12" r="8" /><path d="M7 12h10M12 7v10M6.5 6.5l11 11M17.5 6.5l-11 11" /></>,
};

const STAGE_LABELS: Record<ImperialCycleStage, string> = {
  formation: 'Formation', expansion: 'Expansion', consolidation: 'Consolidation', fragmentation: 'Fragmentation', afterlife: 'Afterlife',
};

export function EmpiresExplorer() {
  const [collapsed, setCollapsed] = useState(() => typeof window !== 'undefined' && window.matchMedia('(max-width: 760px)').matches);
  const chapterIndex = useAppStore((state) => state.empireChapterIndex);
  const setChapterIndex = useAppStore((state) => state.setEmpireChapterIndex);
  const requestFocus = useAppStore((state) => state.requestEmpireFocus);
  const selectNode = useAppStore((state) => state.selectEmpireNode);
  const selectRoute = useAppStore((state) => state.selectEmpireRoute);
  const setReturnFocusId = useAppStore((state) => state.setEmpireReturnFocusId);
  const chapter = EMPIRE_CHAPTERS[chapterIndex];
  const phase = EMPIRE_PHASES.find((item) => item.id === chapter.phase)!;
  const sources = chapter.sourceRefs.map((id) => EMPIRE_SOURCE_MAP.get(id)).filter(Boolean);
  const evidenceItems = [
    ...chapter.nodeIds.map((id) => ({ type: 'node' as const, item: EMPIRE_NODE_MAP.get(id) })).filter((entry) => entry.item),
    ...chapter.routeIds.map((id) => ({ type: 'route' as const, item: EMPIRE_ROUTE_MAP.get(id) })).filter((entry) => entry.item),
  ];

  useEffect(() => {
    requestFocus(chapter.view.longitude, chapter.view.latitude, chapter.view.zoom);
  }, [chapter, requestFocus]);

  const selectPhase = (phaseId: EmpirePhase) => {
    const index = EMPIRE_CHAPTERS.findIndex((item) => item.phase === phaseId);
    if (index >= 0) setChapterIndex(index);
  };

  if (collapsed) {
    return (
      <aside className="origins-explorer empires-explorer empires-explorer--collapsed" aria-label="Empires and legacies guided analysis">
        <button className="empires-explorer__reopen" onClick={() => setCollapsed(false)} aria-expanded="false">
          <span><strong>Empires & legacies</strong><small>{chapter.period} · {chapter.title}</small></span>
          <svg viewBox="0 0 20 20" aria-hidden="true"><path d="m6 12 4-4 4 4" /></svg>
        </button>
      </aside>
    );
  }

  return (
    <aside className="origins-explorer empires-explorer" aria-label="Empires and legacies guided analysis">
      <div className="origins-explorer__heading">
        <h2>Empires: power, fracture & afterlife</h2>
        <p>From Akkad to today’s state and continental systems—through mechanisms, not destiny.</p>
        <button className="empires-explorer__collapse" onClick={() => setCollapsed(true)} aria-label="Collapse empire guide" aria-expanded="true">
          <svg viewBox="0 0 20 20" aria-hidden="true"><path d="m6 8 4 4 4-4" /></svg>
        </button>
      </div>

      <nav className="origins-explorer__phases" aria-label="Empire phases">
        {EMPIRE_PHASES.map((item) => (
          <button
            key={item.id}
            className={item.id === chapter.phase ? 'is-active' : ''}
            onClick={() => selectPhase(item.id)}
            aria-current={item.id === chapter.phase ? 'step' : undefined}
            title={`${item.label}: ${item.span}`}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">{PHASE_ICONS[item.id]}</svg>
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="origins-explorer__chapter">
        <div className="origins-explorer__meta">
          <span style={{ color: phase.color }}>{phase.label}</span>
          <span>{chapter.period}</span>
          <span>{chapterIndex + 1} of {EMPIRE_CHAPTERS.length}</span>
        </div>
        <div className={`empires-explorer__stage empires-explorer__stage--${chapter.cycleStage}`}>
          {STAGE_LABELS[chapter.cycleStage]}
        </div>
        <h3>{chapter.title}</h3>
        <p className="origins-explorer__thesis">{chapter.thesis}</p>
        <p className="origins-explorer__question">{chapter.question}</p>
      </div>

      <div className="origins-explorer__source-block">
        <h4>Research anchors</h4>
        <div className="origins-explorer__source-list">
          {sources.slice(0, 3).map((source) => source && (
            <a key={source.id} href={source.url} target="_blank" rel="noreferrer">
              <span>{source.author} ({source.year})</span>
              <span>{source.publisher}</span>
            </a>
          ))}
        </div>
        {sources.length > 3 && <p>+{sources.length - 3} additional source{sources.length - 3 === 1 ? '' : 's'} on evidence cards</p>}
      </div>

      <section className="origins-explorer__evidence-index" aria-labelledby="empire-evidence-heading">
        <h4 id="empire-evidence-heading">Evidence in this view</h4>
        <div className="origins-explorer__evidence-list">
          {evidenceItems.map(({ type, item }) => item && (
            <button
              id={`empire-evidence-${type}-${item.id}`}
              key={`${type}-${item.id}`}
              onClick={() => {
                setReturnFocusId(`empire-evidence-${type}-${item.id}`);
                if (type === 'node') selectNode(item);
                else selectRoute(item);
              }}
            >
              <span className={`origins-explorer__evidence-mark origins-explorer__evidence-mark--${type}`} aria-hidden="true" />
              <span>{type === 'node' ? item.name : item.title}</span>
              <small>{item.evidenceLevel === 'strong' ? 'Strong' : item.evidenceLevel === 'moderate' ? 'Moderate' : 'Contested'}</small>
            </button>
          ))}
        </div>
      </section>

      <div className="origins-explorer__method">
        <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 2.5 17 6v5c0 3.7-2.4 5.7-7 7-4.6-1.3-7-3.3-7-7V6l7-3.5Zm0 4v4m0 3h.01" /></svg>
        <p>Lines encode mechanisms, not borders. Select a mark to inspect its claim, limits, and sources; maximum territorial extent is deliberately omitted.</p>
      </div>
    </aside>
  );
}
