import type { EvidenceLevel } from './threads';

export type EmpirePhase =
  | 'first_empires'
  | 'continental_empires'
  | 'connected_worlds'
  | 'oceanic_industrial'
  | 'modern_systems';

export type ImperialCycleStage =
  | 'formation'
  | 'expansion'
  | 'consolidation'
  | 'fragmentation'
  | 'afterlife';

export type EmpireNodeKind =
  | 'imperial_core'
  | 'frontier_zone'
  | 'trade_hub'
  | 'successor_center'
  | 'colonial_port'
  | 'legacy_system';

export type EmpireRouteKind =
  | 'conquest'
  | 'administration'
  | 'trade_exchange'
  | 'religion_language'
  | 'coerced_movement'
  | 'extraction'
  | 'successor_legacy';

export interface EmpireNode {
  id: string;
  name: string;
  coordinates: [number, number];
  kind: EmpireNodeKind;
  phase: EmpirePhase;
  startYear: number;
  endYear: number;
  summary: string;
  detail: string;
  evidenceLevel: EvidenceLevel;
  caution: string;
  sourceRefs: string[];
}

export interface EmpireRoute {
  id: string;
  title: string;
  source: string;
  target: string;
  waypoints?: [number, number][];
  kind: EmpireRouteKind;
  phase: EmpirePhase;
  startYear: number;
  endYear: number;
  summary: string;
  detail: string;
  evidenceLevel: EvidenceLevel;
  caution: string;
  sourceRefs: string[];
  bidirectional?: boolean;
}

export interface EmpireChapter {
  id: string;
  title: string;
  period: string;
  phase: EmpirePhase;
  cycleStage: ImperialCycleStage;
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
