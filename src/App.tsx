import { useEffect } from 'react';
import { MapCanvas } from './components/MapCanvas/MapCanvas';
import { Timeline } from './components/Timeline/Timeline';
import { FilterRail } from './components/FilterRail/FilterRail';
import { DetailPanel } from './components/DetailPanel/DetailPanel';
import { Legend } from './components/Legend/Legend';
import { ResearchTrail } from './components/ResearchTrail/ResearchTrail';
import { ModeSwitch } from './components/ModeSwitch/ModeSwitch';
import { OriginsExplorer } from './components/OriginsExplorer/OriginsExplorer';
import { OriginsTimeline } from './components/OriginsTimeline/OriginsTimeline';
import { OriginsDetail } from './components/OriginsDetail/OriginsDetail';
import { OriginsLegend } from './components/OriginsLegend/OriginsLegend';
import { ORIGINS_CHAPTERS } from './data/origins';
import { useAppStore } from './store/useAppStore';
import './App.css';

function App() {
  const setCurrentYear = useAppStore((s) => s.setCurrentYear);
  const togglePlayback = useAppStore((s) => s.togglePlayback);
  const currentYear = useAppStore((s) => s.currentYear);
  const appMode = useAppStore((s) => s.appMode);
  const originsChapterIndex = useAppStore((s) => s.originsChapterIndex);
  const setOriginsChapterIndex = useAppStore((s) => s.setOriginsChapterIndex);

  // Keyboard shortcuts
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;

      switch (e.key) {
        case ' ':
          if (appMode === 'culture') {
            e.preventDefault();
            togglePlayback();
          }
          break;
        case 'ArrowRight':
          e.preventDefault();
          if (appMode === 'origins') {
            setOriginsChapterIndex(Math.min(ORIGINS_CHAPTERS.length - 1, originsChapterIndex + 1));
          } else {
            setCurrentYear(currentYear + 50);
          }
          break;
        case 'ArrowLeft':
          e.preventDefault();
          if (appMode === 'origins') {
            setOriginsChapterIndex(Math.max(0, originsChapterIndex - 1));
          } else {
            setCurrentYear(currentYear - 50);
          }
          break;
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [appMode, currentYear, originsChapterIndex, setCurrentYear, setOriginsChapterIndex, togglePlayback]);

  return (
    <div className="app" id="app-root">
      <MapCanvas />

      {appMode === 'culture' ? (
        <>
          <FilterRail />
          <DetailPanel />
          <Legend />
          <Timeline />
          <ResearchTrail />
        </>
      ) : (
        <>
          <OriginsExplorer />
          <OriginsDetail />
          <OriginsLegend />
          <OriginsTimeline />
        </>
      )}

      {/* App title overlay */}
      <div className="app__title-bar">
        <h1 className="app__title">
          <span className="app__title-geo">Geo</span>Visualizer
        </h1>
        <p className="app__subtitle">
          {appMode === 'culture' ? 'Culture, movement & living stories' : 'Populations, food systems & first states'}
        </p>
        <ModeSwitch />
      </div>
    </div>
  );
}

export default App;
