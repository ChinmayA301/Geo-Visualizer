import { EMPIRE_CHAPTERS, EMPIRE_PHASES } from '../../data/empires';
import { useAppStore } from '../../store/useAppStore';
import './EmpiresTimeline.css';

export function EmpiresTimeline() {
  const chapterIndex = useAppStore((state) => state.empireChapterIndex);
  const setChapterIndex = useAppStore((state) => state.setEmpireChapterIndex);
  const chapter = EMPIRE_CHAPTERS[chapterIndex];
  const move = (delta: number) => setChapterIndex(Math.max(0, Math.min(EMPIRE_CHAPTERS.length - 1, chapterIndex + delta)));

  return (
    <div className="origins-timeline empires-timeline" aria-label="Empires guided chronology">
      <div className="origins-timeline__current"><span>{chapter.period}</span><strong>{chapter.title}</strong></div>
      <div className="origins-timeline__sequence">
        {EMPIRE_CHAPTERS.map((item, index) => {
          const phase = EMPIRE_PHASES.find((phaseItem) => phaseItem.id === item.phase)!;
          return (
            <button key={item.id} className={index === chapterIndex ? 'is-active' : index < chapterIndex ? 'is-seen' : ''} onClick={() => setChapterIndex(index)} aria-label={`Chapter ${index + 1}: ${item.title}`} aria-current={index === chapterIndex ? 'step' : undefined} style={{ '--chapter-color': phase.color } as React.CSSProperties}>
              <span />
            </button>
          );
        })}
      </div>
      <div className="origins-timeline__controls">
        <button onClick={() => move(-1)} disabled={chapterIndex === 0} aria-label="Previous empire chapter"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="m12.5 5-5 5 5 5" /></svg></button>
        <span>{chapterIndex + 1} / {EMPIRE_CHAPTERS.length}</span>
        <button onClick={() => move(1)} disabled={chapterIndex === EMPIRE_CHAPTERS.length - 1} aria-label="Next empire chapter"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="m7.5 5 5 5-5 5" /></svg></button>
      </div>
    </div>
  );
}
