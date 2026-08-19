import { ORIGINS_ROUTE_COLORS } from '../../data/originsVisuals';
import type { OriginsRouteKind } from '../../types';
import './OriginsLegend.css';

const ITEMS: Array<{ id: OriginsRouteKind; label: string }> = [
  { id: 'sapiens_dispersal', label: 'Human dispersal' },
  { id: 'archaic_admixture', label: 'Archaic admixture' },
  { id: 'food_transition', label: 'Food-system exchange' },
  { id: 'population_interaction', label: 'Population interaction' },
  { id: 'language_model', label: 'Language model' },
  { id: 'urban_network', label: 'Urban exchange' },
];

export function OriginsLegend() {
  return (
    <div className="origins-legend" aria-label="Origins route legend">
      <strong>Map grammar</strong>
      {ITEMS.map((item) => (
        <div key={item.id}>
          <span style={{ backgroundColor: `rgb(${ORIGINS_ROUTE_COLORS[item.id].join(',')})` }} />
          <small>{item.label}</small>
        </div>
      ))}
      <p>Dotted in meaning, not certainty: every route is a continental-scale model.</p>
    </div>
  );
}
