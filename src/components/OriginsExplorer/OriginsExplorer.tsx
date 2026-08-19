import { useEffect } from 'react';
import { ORIGINS_CHAPTERS, ORIGINS_NODE_MAP, ORIGINS_PHASES, ORIGINS_ROUTE_MAP } from '../../data/origins';
import { ORIGINS_SOURCE_MAP } from '../../data/originsSources';
import { useAppStore } from '../../store/useAppStore';
import './OriginsExplorer.css';

const PHASE_ICONS = {
  african_origins: <path d="M12 3.5c-3.3 0-6 2.7-6 6 0 4.5 6 11 6 11s6-6.5 6-11c0-3.3-2.7-6-6-6Zm0 3a3 3 0 1 1 0 6 3 3 0 0 1 0-6Z" />,
  global_dispersal: <path d="M4 17c3.5-7 7.5-9 16-10M15.5 4.5 20 7l-2.5 4.5M5 13v4h4" />,
  food_production: <path d="M12 20V8m0 4c-4.5 0-7-2.2-7-6 4.5 0 7 2.2 7 6Zm0 4c4.5 0 7-2.2 7-6-4.5 0-7 2.2-7 6Z" />,
  early_states: <path d="M4 20h16M6 20V9h12v11M9 9V5h6v4m-6 4h2m2 0h2m-6 3h2m2 0h2" />,
  steppe_languages: <path d="M3 18h18M5 18c2-5 5-8 9-9 2.5-.6 4-2.2 5-5M13 5l6-1-1 6" />,
};

export function OriginsExplorer() {
  const chapterIndex = useAppStore((state) => state.originsChapterIndex);
  const setChapterIndex = useAppStore((state) => state.setOriginsChapterIndex);
  const requestFocus = useAppStore((state) => state.requestOriginsFocus);
  const selectNode = useAppStore((state) => state.selectOriginsNode);
  const selectRoute = useAppStore((state) => state.selectOriginsRoute);
  const chapter = ORIGINS_CHAPTERS[chapterIndex];
  const phase = ORIGINS_PHASES.find((item) => item.id === chapter.phase)!;
  const sources = chapter.sourceRefs.map((id) => ORIGINS_SOURCE_MAP.get(id)).filter(Boolean);
  const evidenceItems = [
    ...chapter.nodeIds.map((id) => ({ type: 'node' as const, item: ORIGINS_NODE_MAP.get(id) })).filter((entry) => entry.item),
    ...chapter.routeIds.map((id) => ({ type: 'route' as const, item: ORIGINS_ROUTE_MAP.get(id) })).filter((entry) => entry.item),
  ];

  useEffect(() => {
    requestFocus(chapter.view.longitude, chapter.view.latitude, chapter.view.zoom);
  }, [chapter, requestFocus]);

  const selectPhase = (phaseId: typeof chapter.phase) => {
    const index = ORIGINS_CHAPTERS.findIndex((item) => item.phase === phaseId);
    if (index >= 0) setChapterIndex(index);
  };

  return (
    <aside className="origins-explorer" aria-label="Human origins guided analysis">
      <div className="origins-explorer__heading">
        <h2>Origins: a branching human history</h2>
        <p>Follow populations, food systems, cities, and languages without collapsing them into one story.</p>
      </div>

      <nav className="origins-explorer__phases" aria-label="Origins phases">
        {ORIGINS_PHASES.map((item) => (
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
          <span>{chapterIndex + 1} of {ORIGINS_CHAPTERS.length}</span>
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
        {sources.length > 3 && <p>+{sources.length - 3} additional source{sources.length - 3 === 1 ? '' : 's'} on map evidence cards</p>}
      </div>

      <section className="origins-explorer__evidence-index" aria-labelledby="origins-evidence-heading">
        <h4 id="origins-evidence-heading">Evidence in this view</h4>
        <div className="origins-explorer__evidence-list">
          {evidenceItems.map(({ type, item }) => item && (
            <button
              key={`${type}-${item.id}`}
              onClick={() => type === 'node' ? selectNode(item) : selectRoute(item)}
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
        <p>Lines are models at continental scale. Select a map mark or use the evidence list to inspect its basis, caution, and sources.</p>
      </div>
    </aside>
  );
}
