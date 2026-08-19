import { EMPIRE_ROUTE_COLORS } from '../../data/empiresVisuals';
import type { EmpireRouteKind } from '../../types';
import './EmpiresLegend.css';

const ITEMS: Array<{ id: EmpireRouteKind; label: string }> = [
  { id: 'conquest', label: 'Conquest' }, { id: 'administration', label: 'Administration' },
  { id: 'trade_exchange', label: 'Trade & exchange' }, { id: 'religion_language', label: 'Religion & language' },
  { id: 'coerced_movement', label: 'Coerced movement' }, { id: 'extraction', label: 'Extraction' },
  { id: 'successor_legacy', label: 'Succession & afterlife' },
];

export function EmpiresLegend() {
  return (
    <div className="origins-legend empires-legend" aria-label="Empire route legend">
      <strong>Mechanisms—not borders</strong>
      {ITEMS.map((item) => <div key={item.id}><span style={{ backgroundColor: `rgb(${EMPIRE_ROUTE_COLORS[item.id].join(',')})` }} /><small>{item.label}</small></div>)}
      <p>Lines separate voluntary exchange from conquest, extraction, and forced movement.</p>
    </div>
  );
}
