import { Category } from './categories';

export type EvidenceLevel = 'strong' | 'moderate' | 'contested';

export type LinkMechanism =
  | 'shared_inheritance'
  | 'documented_contact'
  | 'translation'
  | 'local_adaptation'
  | 'convergent_pattern'
  | 'modern_reception';

export interface HistoricalThread {
  id: string;
  title: string;
  category: Category;
  source: string; // node ID
  target: string; // node ID
  waypoints?: [number, number][]; // intermediate [lng, lat] for curved routes
  startYear: number;
  endYear: number;
  summary: string;
  longSummary: string;
  modernLegacy?: string;
  importance: 1 | 2 | 3;
  bidirectional: boolean;
  /** Research metadata is optional so the original historical dataset remains compatible. */
  evidenceLevel?: EvidenceLevel;
  mechanism?: LinkMechanism;
  evidenceNote?: string;
  counterpoint?: string;
  sourceRefs?: string[];
}
