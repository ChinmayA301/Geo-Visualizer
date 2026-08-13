import { useEffect, useState } from 'react';
import { RESEARCH_TRAIL } from '../../data/researchTrail';
import { THREAD_MAP } from '../../data/threads';
import { RESEARCH_SOURCE_MAP } from '../../data/researchSources';
import { useAppStore } from '../../store/useAppStore';
import './ResearchTrail.css';

const EVIDENCE_LABELS = {
  strong: 'Strong evidence',
  moderate: 'Moderate evidence',
  contested: 'Contested model',
} as const;

const MECHANISM_LABELS = {
  shared_inheritance: 'Shared inheritance',
  documented_contact: 'Documented contact',
  translation: 'Translation chain',
  local_adaptation: 'Local adaptation',
  convergent_pattern: 'Mixed / convergent pattern',
  modern_reception: 'Modern reception',
} as const;

export function ResearchTrail() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const setCurrentYear = useAppStore((s) => s.setCurrentYear);
  const setAllCategories = useAppStore((s) => s.setAllCategories);
  const selectThread = useAppStore((s) => s.selectThread);
  const requestMapFocus = useAppStore((s) => s.requestMapFocus);

  const step = RESEARCH_TRAIL[activeIndex];
  const thread = THREAD_MAP.get(step.threadId);
  const sources = (thread?.sourceRefs ?? [])
    .map((id) => RESEARCH_SOURCE_MAP.get(id))
    .filter(Boolean);

  useEffect(() => {
    if (!isOpen) return;
    setAllCategories(true);
    setCurrentYear(step.year);
    requestMapFocus(step.view.longitude, step.view.latitude, step.view.zoom);
  }, [activeIndex, isOpen, requestMapFocus, setAllCategories, setCurrentYear, step]);

  const changeStep = (nextIndex: number) => {
    setActiveIndex(Math.max(0, Math.min(RESEARCH_TRAIL.length - 1, nextIndex)));
  };

  if (!isOpen) {
    return (
      <button
        className="research-trail__launcher"
        onClick={() => setIsOpen(true)}
        aria-label="Open the comparative mythology research trail"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="5" cy="17" r="2.25" />
          <circle cx="12" cy="7" r="2.25" />
          <circle cx="19" cy="14" r="2.25" />
          <path d="M6.4 15.2 10.6 8.8M13.8 8.4l3.5 4" />
        </svg>
        <span>Open research trail</span>
        <span className="research-trail__launcher-count">11 claims</span>
      </button>
    );
  }

  return (
    <aside className="research-trail" aria-label="Comparative mythology research trail">
      <div className="research-trail__topline">
        <h2>How stories move</h2>
        <button
          className="research-trail__close"
          onClick={() => setIsOpen(false)}
          aria-label="Close research trail"
        >
          <svg viewBox="0 0 20 20" aria-hidden="true">
            <path d="m5 5 10 10M15 5 5 15" />
          </svg>
        </button>
      </div>

      <div className="research-trail__progress" aria-label={`Step ${activeIndex + 1} of ${RESEARCH_TRAIL.length}`}>
        {RESEARCH_TRAIL.map((item, index) => (
          <button
            key={item.threadId}
            className={index === activeIndex ? 'is-active' : index < activeIndex ? 'is-seen' : ''}
            onClick={() => changeStep(index)}
            aria-label={`Go to step ${index + 1}: ${item.title}`}
            aria-current={index === activeIndex ? 'step' : undefined}
          />
        ))}
      </div>

      <div className="research-trail__step-meta">
        <span>{activeIndex + 1} / {RESEARCH_TRAIL.length}</span>
        {thread?.evidenceLevel && (
          <span className={`research-trail__evidence research-trail__evidence--${thread.evidenceLevel}`}>
            {EVIDENCE_LABELS[thread.evidenceLevel]}
          </span>
        )}
        {thread?.mechanism && <span>{MECHANISM_LABELS[thread.mechanism]}</span>}
      </div>

      <h3>{step.title}</h3>
      <p className="research-trail__thesis">{step.thesis}</p>
      <p className="research-trail__prompt">{step.prompt}</p>

      <div className="research-trail__sources">
        <span>Research anchors</span>
        {sources.slice(0, 2).map((source) => source && (
          <a key={source.id} href={source.url} target="_blank" rel="noreferrer">
            {source.author} ({source.year})
          </a>
        ))}
        {sources.length > 2 && <span>+{sources.length - 2} in evidence card</span>}
      </div>

      <div className="research-trail__actions">
        <div className="research-trail__nav">
          <button
            onClick={() => changeStep(activeIndex - 1)}
            disabled={activeIndex === 0}
            aria-label="Previous research claim"
          >
            <svg viewBox="0 0 20 20" aria-hidden="true"><path d="m12.5 5-5 5 5 5" /></svg>
          </button>
          <button
            onClick={() => changeStep(activeIndex + 1)}
            disabled={activeIndex === RESEARCH_TRAIL.length - 1}
            aria-label="Next research claim"
          >
            <svg viewBox="0 0 20 20" aria-hidden="true"><path d="m7.5 5 5 5-5 5" /></svg>
          </button>
        </div>
        <button
          className="research-trail__inspect"
          onClick={() => thread && selectThread(thread)}
          disabled={!thread}
        >
          Inspect evidence
        </button>
      </div>
    </aside>
  );
}
