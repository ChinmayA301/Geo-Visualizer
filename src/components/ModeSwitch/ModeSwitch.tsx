import { useAppStore } from '../../store/useAppStore';
import type { AppMode } from '../../types';
import './ModeSwitch.css';

const OPTIONS: Array<{ id: AppMode; label: string }> = [
  { id: 'culture', label: 'Culture atlas' },
  { id: 'origins', label: 'Human origins' },
  { id: 'empires', label: 'Empires & legacies' },
];

export function ModeSwitch() {
  const appMode = useAppStore((state) => state.appMode);
  const setAppMode = useAppStore((state) => state.setAppMode);

  return (
    <div className="mode-switch" role="group" aria-label="Choose map module">
      {OPTIONS.map((option) => (
        <button
          key={option.id}
          className={appMode === option.id ? 'mode-switch__button is-active' : 'mode-switch__button'}
          onClick={() => setAppMode(option.id)}
          aria-pressed={appMode === option.id}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
