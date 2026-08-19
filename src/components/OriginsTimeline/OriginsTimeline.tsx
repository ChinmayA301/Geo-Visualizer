import { ORIGINS_CHAPTERS, ORIGINS_PHASES } from '../../data/origins';
import { useAppStore } from '../../store/useAppStore';
import './OriginsTimeline.css';

export function OriginsTimeline() {
  const chapterIndex = useAppStore((state) => state.originsChapterIndex);
  const setChapterIndex = useAppStore((state) => state.setOriginsChapterIndex);
  const chapter = ORIGINS_CHAPTERS[chapterIndex];

  const move = (delta: number) => {
    setChapterIndex(Math.max(0, Math.min(ORIGINS_CHAPTERS.length - 1, chapterIndex + delta)));
  };

  return (
    <div className="origins-timeline" aria-label="Origins guided chronology">
      <div className="origins-timeline__current">
        <span>{chapter.period}</span>
        <strong>{chapter.title}</strong>
      </div>

      <div className="origins-timeline__sequence">
        {ORIGINS_CHAPTERS.map((item, index) => {
          const phase = ORIGINS_PHASES.find((phaseItem) => phaseItem.id === item.phase)!;
          return (
            <button
              key={item.id}
              className={index === chapterIndex ? 'is-active' : index < chapterIndex ? 'is-seen' : ''}
              onClick={() => setChapterIndex(index)}
              aria-label={`Chapter ${index + 1}: ${item.title}`}
              aria-current={index === chapterIndex ? 'step' : undefined}
              style={{ '--chapter-color': phase.color } as React.CSSProperties}
            >
              <span />
            </button>
          );
        })}
      </div>

      <div className="origins-timeline__controls">
        <button onClick={() => move(-1)} disabled={chapterIndex === 0} aria-label="Previous origins chapter">
          <svg viewBox="0 0 20 20" aria-hidden="true"><path d="m12.5 5-5 5 5 5" /></svg>
        </button>
        <span>{chapterIndex + 1} / {ORIGINS_CHAPTERS.length}</span>
        <button onClick={() => move(1)} disabled={chapterIndex === ORIGINS_CHAPTERS.length - 1} aria-label="Next origins chapter">
          <svg viewBox="0 0 20 20" aria-hidden="true"><path d="m7.5 5 5 5-5 5" /></svg>
        </button>
      </div>
    </div>
  );
}

