import type { EvidenceLevel } from './threads';

export type AppMode = 'culture' | 'origins' | 'empires';

export type OriginsPhase =
  | 'african_origins'
  | 'global_dispersal'
  | 'food_production'
  | 'early_states'
  | 'steppe_languages';

export type OriginsNodeKind =
  | 'fossil_site'
  | 'contact_zone'
  | 'population_hub'
  | 'farming_center'
  | 'urban_center'
  | 'steppe_center';

export type OriginsRouteKind =
  | 'sapiens_dispersal'
  | 'archaic_admixture'
  | 'food_transition'
  | 'population_interaction'
  | 'language_model'
  | 'urban_network';

export type AgricultureStatus =
  | 'strong_independent_case'
  | 'regional_innovation'
  | 'mixed_local_and_introduced'
  | 'connected_zone'
  | 'not_applicable';

export interface OriginsNode {
  id: string;
  name: string;
  coordinates: [number, number];
  kind: OriginsNodeKind;
  phase: OriginsPhase;
  startYear: number;
  endYear: number;
  summary: string;
  detail: string;
  evidenceLevel: EvidenceLevel;
  caution: string;
  sourceRefs: string[];
  agricultureStatus?: AgricultureStatus;
}

export interface OriginsRoute {
  id: string;
  title: string;
  source: string;
  target: string;
  waypoints?: [number, number][];
  kind: OriginsRouteKind;
  phase: OriginsPhase;
  startYear: number;
  endYear: number;
  summary: string;
  detail: string;
  evidenceLevel: EvidenceLevel;
  caution: string;
  sourceRefs: string[];
  bidirectional?: boolean;
}

export interface OriginsChapter {
  id: string;
  title: string;
  period: string;
  phase: OriginsPhase;
  thesis: string;
  question: string;
  nodeIds: string[];
  routeIds: string[];
  sourceRefs: string[];
  view: {
    longitude: number;
    latitude: number;
    zoom: number;
  };
}
