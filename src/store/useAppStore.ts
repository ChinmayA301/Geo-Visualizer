import { create } from 'zustand';
import {
  AppMode,
  Category,
  EmpireNode,
  EmpireRoute,
  HistoricalNode,
  HistoricalThread,
  OriginsNode,
  OriginsRoute,
} from '../types';

interface AppMapViewState {
  longitude: number;
  latitude: number;
  zoom: number;
  pitch: number;
  bearing: number;
  transitionDuration?: number;
}

interface AppState {
  // ─── Module ────────────────────────────────────────────────
  appMode: AppMode;
  setAppMode: (mode: AppMode) => void;

  // ─── Time ──────────────────────────────────────────────────
  currentYear: number;
  setCurrentYear: (year: number) => void;

  isPlaying: boolean;
  togglePlayback: () => void;
  setPlaying: (v: boolean) => void;

  playbackSpeed: number; // years per second
  setPlaybackSpeed: (s: number) => void;

  // ─── Filters ───────────────────────────────────────────────
  activeCategories: Set<Category>;
  toggleCategory: (cat: Category) => void;
  setAllCategories: (on: boolean) => void;

  // ─── Selection ─────────────────────────────────────────────
  selectedNode: HistoricalNode | null;
  selectNode: (n: HistoricalNode | null) => void;

  selectedThread: HistoricalThread | null;
  selectThread: (t: HistoricalThread | null) => void;

  // ─── Hover ─────────────────────────────────────────────────
  hoveredNodeId: string | null;
  setHoveredNodeId: (id: string | null) => void;

  hoveredThreadId: string | null;
  setHoveredThreadId: (id: string | null) => void;

  // ─── UI state ──────────────────────────────────────────────
  detailPanelOpen: boolean;
  setDetailPanelOpen: (v: boolean) => void;

  // ─── Map focus ───────────────────────────────────────────────
  mapViewState: AppMapViewState;
  setMapViewState: (viewState: AppMapViewState) => void;
  requestMapFocus: (longitude: number, latitude: number, zoom: number) => void;

  // ─── Origins module ────────────────────────────────────────
  originsChapterIndex: number;
  setOriginsChapterIndex: (index: number) => void;
  selectedOriginsNode: OriginsNode | null;
  selectedOriginsRoute: OriginsRoute | null;
  selectOriginsNode: (node: OriginsNode | null) => void;
  selectOriginsRoute: (route: OriginsRoute | null) => void;
  originsDetailOpen: boolean;
  setOriginsDetailOpen: (open: boolean) => void;
  originsViewState: AppMapViewState;
  setOriginsViewState: (viewState: AppMapViewState) => void;
  requestOriginsFocus: (longitude: number, latitude: number, zoom: number) => void;

  // ─── Empires module ────────────────────────────────────────
  empireChapterIndex: number;
  setEmpireChapterIndex: (index: number) => void;
  selectedEmpireNode: EmpireNode | null;
  selectedEmpireRoute: EmpireRoute | null;
  selectEmpireNode: (node: EmpireNode | null) => void;
  selectEmpireRoute: (route: EmpireRoute | null) => void;
  empireReturnFocusId: string | null;
  setEmpireReturnFocusId: (id: string | null) => void;
  empireDetailOpen: boolean;
  setEmpireDetailOpen: (open: boolean) => void;
  empireViewState: AppMapViewState;
  setEmpireViewState: (viewState: AppMapViewState) => void;
  requestEmpireFocus: (longitude: number, latitude: number, zoom: number) => void;
}

const ALL_CATEGORIES = new Set<Category>([
  'trade',
  'religion',
  'political',
  'migration',
  'language',
  'myth_literature',
  'art_architecture',
  'knowledge_science',
]);

export const useAppStore = create<AppState>((set) => ({
  // Module
  appMode: 'culture',
  setAppMode: (appMode) =>
    set({
      appMode,
      isPlaying: false,
      detailPanelOpen: false,
      originsDetailOpen: false,
      empireDetailOpen: false,
      selectedNode: null,
      selectedThread: null,
      selectedOriginsNode: null,
      selectedOriginsRoute: null,
      selectedEmpireNode: null,
      selectedEmpireRoute: null,
      empireReturnFocusId: null,
    }),

  // Time
  currentYear: -2500,
  setCurrentYear: (year) => set({ currentYear: year }),

  isPlaying: false,
  togglePlayback: () => set((s) => ({ isPlaying: !s.isPlaying })),
  setPlaying: (v) => set({ isPlaying: v }),

  playbackSpeed: 30,
  setPlaybackSpeed: (s) => set({ playbackSpeed: s }),

  // Filters
  activeCategories: new Set(ALL_CATEGORIES),
  toggleCategory: (cat) =>
    set((s) => {
      const next = new Set(s.activeCategories);
      if (next.has(cat)) {
        next.delete(cat);
      } else {
        next.add(cat);
      }
      return { activeCategories: next };
    }),
  setAllCategories: (on) =>
    set({ activeCategories: on ? new Set(ALL_CATEGORIES) : new Set() }),

  // Selection
  selectedNode: null,
  selectNode: (n) =>
    set({ selectedNode: n, selectedThread: null, detailPanelOpen: n !== null }),

  selectedThread: null,
  selectThread: (t) =>
    set({ selectedThread: t, selectedNode: null, detailPanelOpen: t !== null }),

  // Hover
  hoveredNodeId: null,
  setHoveredNodeId: (id) => set({ hoveredNodeId: id }),

  hoveredThreadId: null,
  setHoveredThreadId: (id) => set({ hoveredThreadId: id }),

  // UI
  detailPanelOpen: false,
  setDetailPanelOpen: (v) => set({ detailPanelOpen: v }),

  mapViewState: {
    longitude: 75.0,
    latitude: 23.0,
    zoom: 4.0,
    pitch: 0,
    bearing: 0,
  },
  setMapViewState: (mapViewState) => set({ mapViewState }),
  requestMapFocus: (longitude, latitude, zoom) =>
    set((s) => ({
      mapViewState: {
        ...s.mapViewState,
        longitude,
        latitude,
        zoom,
        transitionDuration: 700,
      },
    })),

  originsChapterIndex: 0,
  setOriginsChapterIndex: (originsChapterIndex) =>
    set({
      originsChapterIndex,
      selectedOriginsNode: null,
      selectedOriginsRoute: null,
      originsDetailOpen: false,
    }),
  selectedOriginsNode: null,
  selectedOriginsRoute: null,
  selectOriginsNode: (selectedOriginsNode) =>
    set({
      selectedOriginsNode,
      selectedOriginsRoute: null,
      originsDetailOpen: selectedOriginsNode !== null,
    }),
  selectOriginsRoute: (selectedOriginsRoute) =>
    set({
      selectedOriginsRoute,
      selectedOriginsNode: null,
      originsDetailOpen: selectedOriginsRoute !== null,
    }),
  originsDetailOpen: false,
  setOriginsDetailOpen: (originsDetailOpen) => set({ originsDetailOpen }),
  originsViewState: {
    longitude: 18,
    latitude: 8,
    zoom: 2.2,
    pitch: 0,
    bearing: 0,
  },
  setOriginsViewState: (originsViewState) => set({ originsViewState }),
  requestOriginsFocus: (longitude, latitude, zoom) =>
    set((state) => ({
      originsViewState: {
        ...state.originsViewState,
        longitude,
        latitude,
        zoom,
        transitionDuration: 800,
      },
    })),

  empireChapterIndex: 0,
  setEmpireChapterIndex: (empireChapterIndex) =>
    set({
      empireChapterIndex,
      selectedEmpireNode: null,
      selectedEmpireRoute: null,
      empireReturnFocusId: null,
      empireDetailOpen: false,
    }),
  selectedEmpireNode: null,
  selectedEmpireRoute: null,
  empireReturnFocusId: null,
  setEmpireReturnFocusId: (empireReturnFocusId) => set({ empireReturnFocusId }),
  selectEmpireNode: (selectedEmpireNode) =>
    set({
      selectedEmpireNode,
      selectedEmpireRoute: null,
      empireDetailOpen: selectedEmpireNode !== null,
    }),
  selectEmpireRoute: (selectedEmpireRoute) =>
    set({
      selectedEmpireRoute,
      selectedEmpireNode: null,
      empireDetailOpen: selectedEmpireRoute !== null,
    }),
  empireDetailOpen: false,
  setEmpireDetailOpen: (empireDetailOpen) => set({ empireDetailOpen }),
  empireViewState: {
    longitude: 43,
    latitude: 34,
    zoom: 4.2,
    pitch: 0,
    bearing: 0,
  },
  setEmpireViewState: (empireViewState) => set({ empireViewState }),
  requestEmpireFocus: (longitude, latitude, zoom) =>
    set((state) => ({
      empireViewState: {
        ...state.empireViewState,
        longitude,
        latitude,
        zoom,
        transitionDuration: 800,
      },
    })),
}));
